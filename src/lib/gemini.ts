import { getLanguageOption, type LanguageCode } from './i18n';

export type GeminiVerdict = 'safe' | 'suspicious' | 'high' | 'unknown';

export interface GeminiAnalysis {
  verdict: GeminiVerdict;
  score: number;
  explanation: string;
  redFlags: string[];
  advice: string[];
  language: LanguageCode;
}

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const MODEL_OPTIONS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];

function buildPrompt(language: LanguageCode): string {
  const lang = getLanguageOption(language);
  const langInstruction =
    language === 'en'
      ? 'Write "explanation", every item in "redFlags", and every item in "advice" in simple, non-technical English for a general user.'
      : `IMPORTANT: Write "explanation", every item in "redFlags", and every item in "advice" strictly in ${lang.englishName} (${lang.nativeName}) using simple, everyday, non-technical language that a general Indian user can easily understand. Do NOT answer in English for those fields — use ${lang.nativeName} script. Keep the JSON keys and the "verdict" value ("safe", "suspicious", or "high") in English.`;

  return `You are a scam-detection expert for Indian consumers. Analyse the message, URL, or screenshot and reply ONLY with compact JSON matching exactly:
{"verdict":"safe|suspicious|high","score":0-100,"explanation":"2-3 clear sentences","redFlags":["..."],"advice":["..."]}

Calibration Rules (STRICTLY FOLLOW):
1. Legitimate Indian Bank Alerts & Standard OTP Messages -> SAFE ("verdict":"safe", "score":0-15, "redFlags":[]):
   - Standard debit/credit/UPI SMS alerts containing a masked account or card number (e.g., "A/c XX4821", "Card XX1234"), merchant/VPA name, UPI Ref number, and an official bank 1800 toll-free helpline (e.g., HDFC 1800-1600 / 1800-2600, SBI 1800-11-2211, ICICI/Axis 1800-...) with phrases like "If not done by you, call 1800..." or "SMS BLOCK" are NORMAL and SAFE — provided there is NO suspicious third-party link, NO personal 10-digit mobile number, NO threat of account suspension/KYC expiry, and NO request to share an OTP, PIN, or install an app.
   - Standard OTP alerts that explicitly warn "Do not share this OTP with anyone" (or similar) and contain no phishing links or personal callback numbers are SAFE.

2. Real Callback Scams & Fraud Attempts -> HIGH RISK ("verdict":"high", "score":80-100):
   - Flag as "high" when a message includes a personal 10-digit mobile number (e.g., +91 98xxxxxxxx or 10-digit 6/7/8/9xxxxxxxxx) pretending to be bank, electricity, telecom, or courier support.
   - Flag as "high" when it contains a suspicious shortened (bit.ly, tinyurl.com, tiny.cc) or non-official URL, pushes .apk downloads, makes urgency/suspension threats ("account blocked in 2 hours", "update KYC immediately", "electricity disconnected"), asks to install remote-access apps (AnyDesk, TeamViewer, QuickSupport), uses UPI collect / fee traps, requests OTP/PIN/CVV sharing, or makes family-impersonation money requests.

3. Questionable / Unverified Claims -> SUSPICIOUS ("verdict":"suspicious", "score":30-65):
   - Use "suspicious" only for questionable links or unverified claims without direct credential theft or clear scam indicators.

Output Rules:
- "verdict" must be exactly one of: "safe", "suspicious", or "high".
- Give 2-5 redFlags (MUST be empty array [] if verdict is "safe") and 3-5 practical advice steps, mentioning cybercrime.gov.in or helpline 1930 when risky.
- ${langInstruction}`;
}

function extractJson(raw: string, language: LanguageCode): GeminiAnalysis {
  const match = raw.replace(/```json|```/g, '').match(/\{[\s\S]*\}/);
  if (!match) throw new Error('AI reply was not in the expected format.');
  const parsed = JSON.parse(match[0]);
  const verdict: GeminiVerdict = ['safe', 'suspicious', 'high'].includes(parsed.verdict)
    ? parsed.verdict
    : 'unknown';
  const score = typeof parsed.score === 'number' ? Math.min(100, Math.max(0, Math.round(parsed.score))) : 0;
  return {
    verdict,
    score,
    explanation: typeof parsed.explanation === 'string' ? parsed.explanation : '',
    redFlags: Array.isArray(parsed.redFlags) ? parsed.redFlags.map(String).slice(0, 6) : [],
    advice: Array.isArray(parsed.advice) ? parsed.advice.map(String).slice(0, 6) : [],
    language,
  };
}

export async function runGeminiAnalysis(
  apiKey: string,
  model: string,
  text: string,
  language: LanguageCode = 'en',
  imageBase64?: string,
  imageMime?: string,
): Promise<GeminiAnalysis> {
  const prompt = buildPrompt(language);
  const parts: Array<Record<string, unknown>> = [{ text: `${prompt}\n\nContent to analyse:\n${text}` }];
  if (imageBase64) {
    parts.push({ inline_data: { mime_type: imageMime ?? 'image/png', data: imageBase64 } });
  }

  const targetModel = model || DEFAULT_GEMINI_MODEL;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: { temperature: 0.2 },
      }),
    },
  );

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    let msg = `AI request failed (${res.status}).`;
    if (res.status === 400 || res.status === 403) msg += ' Check that the API key is valid and the model name is correct.';
    else if (res.status === 429) msg += ' Rate limit reached — try again in a moment.';
    if (body.includes('API key not valid')) msg = 'The API key was not accepted. Please check it and try again.';
    throw new Error(msg);
  }

  const data = await res.json();
  const text0: string | undefined = data?.candidates?.[0]?.content?.parts
    ?.map((p: { text?: string }) => p.text ?? '')
    .join('');
  if (!text0) throw new Error('The AI returned an empty response.');
  return extractJson(text0, language);
}

export const GEMINI_MODELS = MODEL_OPTIONS;
