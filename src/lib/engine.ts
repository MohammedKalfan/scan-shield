import {
  FLAG_TRANSLATIONS,
  SAFETY_STEPS_TRANSLATIONS,
  type LanguageCode,
  type RuleFlagId,
} from './i18n';

export type RiskLevel = 'safe' | 'suspicious' | 'high';

export interface RedFlag {
  id?: RuleFlagId;
  title: string;
  detail: string;
  points: number;
  matchedText?: string;
}

export interface RuleResult {
  score: number;
  level: RiskLevel;
  redFlags: RedFlag[];
  safetySteps: string[];
}

type Level = 'safe' | 'suspicious' | 'high';

const URGENT_WORDS = [
  'immediately', 'urgent', 'urgently', 'will be blocked', 'account blocked',
  'card blocked', 'sim blocked', 'suspend', 'suspended',
  'disconnected', 'disconnect', 'deactivated', 'deactivate', 'frozen', 'freeze',
  '24 hours', '24hrs', 'within hours', '2 hours', 'expire', 'expires', 'expiring',
  'final warning', 'last warning', 'account will be', 'action required',
  'verify now', 'act now', 'asap', 'right away', 'today only',
];

const PRIZE_WORDS = [
  'prize', 'prize money', 'you have won', 'winner', 'won', 'lottery',
  'lucky draw', 'gift', 'cashback', 'reward', 'free gift', 'jackpot',
  'refund due', 'cash prize',
];

// Only match explicit OTP/PIN/credential harvesting requests — NOT defensive "Do not share this OTP" warnings
const OTP_REQUEST_PATTERNS = [
  /\b(share|send|provide|enter|tell|confirm|submit|forward|reply).{0,25}(otp|pin|password|cvv|mpin|tpin)\b/i,
  /\b(otp|pin|password|cvv|mpin|tpin).{0,25}(share|send|provide|enter|tell|required|needed|verify)\b/i,
  /\bverify your (otp|pin|cvv|password|mpin)\b/i,
];

const DEFENSIVE_OTP_WARNING =
  /\b(?:do not|don't|never|not)\s+(?:to\s+)?share\s+(?:this\s+|your\s+|the\s+)?(?:otp|pin|cvv|mpin|password)/i;

const LEGIT_BANK_ALERT_HINTS = [
  /\b(?:a\/c|acct|account|card)\s*(?:no\.?\s*)?(?:xx+|\*+)\d{3,4}\b/i,
  /\b(?:debited|credited|spent|withdrawn)\b.{0,80}\b(?:a\/c|acct|card|vpa|upi)\b/i,
  /\b(?:upi ref|utr|rrn|avl bal|available balance)\b/i,
  /\b1800[-\s]?\d{3,4}[-\s]?\d{3,4}\b/i,
  /\bsms\s+block\b/i,
  /\bif not done by you\b/i,
];

const KYC_PATTERNS = [
  /\bkyc\b/i, /know your customer/i, /re.?kyc/i, /\bekyc\b/i,
  /update your (kyc|details|account)/i, /document.{0,20}(expire|invalid|pending)/i,
  /account (will be )?(blocked|frozen|closed|suspended|disconnected|deactivated)/i,
  /pan card.{0,30}(update|expire|link)/i, /aadhaar.{0,30}(update|expire|link|re.?verify)/i,
  /sim.{0,25}(blocked|disconnected|suspended|kyc)/i,
  /electricity.{0,25}(disconnected|power cut|bill)/i,
];

const UPI_COLLECT = [
  /upi collect/i, /collect (request|payment)/i, /\bp2p collect\b/i,
  /(send|pay).{0,20}(to receive|to claim)/i, /(receive|claim).{0,20}(money|prize).{0,30}upi/i,
  /enter.{0,15}upi pin.{0,30}(receive|get|claim)/i, /scan qr.{0,30}(receive|get money|refund)/i,
  /\b1?3?\s*rupees? (processing|verification) fee/i, /(processing|registration|verification) fee/i,
  /approve.{0,20}(upi|collect|request)/i,
];

const PAYMENT_LINKS = [
  /pay\.?now/i, /payment link/i, /click (here|below) (and )?pay/i, /\bpay to\b/i,
  /\bnetbanking\b/i, /debit card details/i, /bank details/i, /\bifsc\b/i,
];

const REMOTE_ACCESS_REGEX = /\b(anydesk|teamviewer|quicksupport|rustdesk|airdroid)\b/i;

const PERSONAL_MOBILE_CALLBACK = /(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{9}(?!\d)/g;

const SUPPORT_IMPERSONATION_WORDS =
  /\b(bank|hdfc|sbi|icici|axis|kotak|customer care|support|helpline|electricity|power|courier|parcel|kyc|refund|officer|manager)\b/i;

const SHORTENERS = [
  'bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'is.gd', 'cutt.ly', 'rb.gy',
  'ow.ly', 'buff.ly', 'rebrand.ly', 'shorturl.at', 'tiny.cc', 'bit.do', 's.id',
];

const SUSPICIOUS_TLDS = ['.xyz', '.top', '.club', '.online', '.site', '.buzz', '.icu', '.cfd', '.rest', '.live'];

const APK_REGEX = /\b(?:https?:\/\/[^\s<>"]+\.apk(?:\?[^\s<>"]*)?|[a-z0-9._-]+\.apk)\b/gi;

const URL_REGEX = /\b((?:https?:\/\/|www\.)[^\s<>"]+|(?:[a-z0-9-]+\.)+(?:com|net|org|in|co|io|xyz|top|club|online|site|info|biz|link|app|me|us|uk|ly|gl|gy|id|cc|icu|buzz|live|cfd|rest)(?:\/[^\s<>"]*)?)\b/gi;

const OFFICIAL_DOMAINS = [
  'sbi.co.in', 'onlinesbi.sbi', 'icicibank.com', 'hdfcbank.com', 'axisbank.com',
  'bankofbaroda.in', 'pnbindia.in', 'canarabank.com', 'unionbankofindia.co.in',
  'kotak.com', 'yesbank.in', 'indianbank.in', 'cbi.gov.in', 'rbi.org.in',
  'gov.in', 'nic.in', 'cybercrime.gov.in', 'incometax.gov.in', 'uidai.gov.in',
];

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function extractUrls(text: string): string[] {
  return unique(text.match(URL_REGEX) ?? []);
}

function scoreFromFlags(flags: RedFlag[]): number {
  const raw = flags.reduce((sum, f) => sum + f.points, 0);
  return Math.min(100, Math.round(raw));
}

function levelFromScore(score: number): Level {
  if (score >= 60) return 'high';
  if (score >= 25) return 'suspicious';
  return 'safe';
}

function officialDomain(urls: string[]): string | null {
  for (const u of urls) {
    const lower = u.toLowerCase();
    if (OFFICIAL_DOMAINS.some((d) => lower.includes(d))) return u;
  }
  return null;
}

function buildSafetySteps(level: Level, flags: RedFlag[], lang: LanguageCode): string[] {
  const dict = SAFETY_STEPS_TRANSLATIONS[lang] ?? SAFETY_STEPS_TRANSLATIONS.en;
  if (level === 'safe') {
    return dict.safe;
  }
  const base = level === 'high' ? [...dict.high] : [...dict.suspicious];
  const hasOtp = flags.some((f) => f.id === 'otp' || /otp|pin|password|cvv/i.test(f.title + ' ' + f.detail));
  const hasLink = flags.some(
    (f) => f.id === 'shortener' || f.id === 'apk_link' || f.id === 'bad_tld' || f.id === 'ip_address',
  );
  if (hasOtp) base.push(dict.otpExtra);
  if (hasLink) base.push(dict.linkExtra);
  return unique(base).slice(0, 6);
}

function makeFlag(id: RuleFlagId, points: number, lang: LanguageCode, matchedText?: string): RedFlag {
  const t = FLAG_TRANSLATIONS[lang]?.[id] ?? FLAG_TRANSLATIONS.en[id];
  return {
    id,
    title: t.title,
    detail: t.detail(matchedText),
    points,
    matchedText,
  };
}

export function localizeRuleResult(result: RuleResult, lang: LanguageCode): RuleResult {
  const localizedFlags = result.redFlags.map((flag) => {
    if (!flag.id) return flag;
    const t = FLAG_TRANSLATIONS[lang]?.[flag.id] ?? FLAG_TRANSLATIONS.en[flag.id];
    return {
      ...flag,
      title: t.title,
      detail: t.detail(flag.matchedText),
    };
  });
  return {
    ...result,
    redFlags: localizedFlags,
    safetySteps: buildSafetySteps(result.level, localizedFlags, lang),
  };
}

export function analyzeText(text: string, lang: LanguageCode = 'en'): RuleResult {
  const flags: RedFlag[] = [];
  const trimmed = text.trim();
  if (!trimmed) {
    return { score: 0, level: 'safe', redFlags: [], safetySteps: buildSafetySteps('safe', [], lang) };
  }

  const lower = trimmed.toLowerCase();
  const urls = extractUrls(trimmed);
  const mobileHits = trimmed.match(PERSONAL_MOBILE_CALLBACK) ?? [];
  const hasDefensiveOtp = DEFENSIVE_OTP_WARNING.test(trimmed);
  const hasLegitBankSignal = LEGIT_BANK_ALERT_HINTS.some((p) => p.test(trimmed));

  // Remote-access app request (AnyDesk / TeamViewer / QuickSupport)
  const remoteMatch = trimmed.match(REMOTE_ACCESS_REGEX);
  if (remoteMatch) {
    flags.push(makeFlag('remote_access', 50, lang, remoteMatch[0]));
  }

  // Personal 10-digit mobile callback scam masquerading as support
  if (mobileHits.length > 0 && SUPPORT_IMPERSONATION_WORDS.test(trimmed)) {
    flags.push(makeFlag('callback_scam', 45, lang, mobileHits[0]));
  }

  // Urgency / pressure (ignore harmless "SMS BLOCK" in legitimate bank alerts)
  const sanitizedForUrgency = lower.replace(/\bsms\s+block\b/g, '');
  const urgentHits = URGENT_WORDS.filter((w) => sanitizedForUrgency.includes(w));
  if (urgentHits.length > 0) {
    flags.push(
      makeFlag('urgency', Math.min(28, urgentHits.length * 12), lang, urgentHits.slice(0, 3).join(', ')),
    );
  }

  // OTP / PIN / password harvesting (never trigger on defensive "Do not share this OTP" warnings)
  const otpHits = OTP_REQUEST_PATTERNS.filter((p) => p.test(trimmed));
  if (otpHits.length > 0 && !hasDefensiveOtp) {
    flags.push(makeFlag('otp', 40, lang, otpHits.length > 1 ? 'OTP / PIN / Password' : undefined));
  }

  // KYC / account block threats
  const kycHits = KYC_PATTERNS.filter((p) => p.test(trimmed));
  if (kycHits.length > 0) {
    flags.push(makeFlag('kyc', 30, lang, 'KYC / account update'));
  }

  // UPI collect / prize trap
  const upiHits = UPI_COLLECT.filter((p) => p.test(trimmed));
  if (upiHits.length > 0) {
    flags.push(makeFlag('upi', 35, lang, 'UPI collect / fee'));
  }

  // Prize / lottery lure
  const prizeHits = PRIZE_WORDS.filter((w) => lower.includes(w));
  if (prizeHits.length > 0 && upiHits.length === 0) {
    flags.push(makeFlag('prize', 25, lang, prizeHits.slice(0, 3).join(', ')));
  }

  // Payment / bank details
  const payHits = PAYMENT_LINKS.filter((p) => p.test(trimmed));
  if (payHits.length > 0) {
    flags.push(makeFlag('bank_details', 30, lang, 'bank / card details'));
  }

  // Dangerous .apk links or attachments (even outside standard URL TLDs)
  const apkMatches = unique([
    ...(trimmed.match(APK_REGEX) ?? []),
    ...urls.filter((u) => /\.apk(\?|$|#)/i.test(u)),
  ]);
  if (apkMatches.length > 0 || /\binstall\s+apk\b|\.apk\b/i.test(lower)) {
    flags.push(makeFlag('apk_link', 45, lang, apkMatches[0] ?? '.apk'));
  }

  // URL analysis
  if (urls.length > 0) {
    const shortHits = urls.filter((u) => SHORTENERS.some((s) => u.toLowerCase().includes(s)));
    if (shortHits.length > 0) {
      flags.push(makeFlag('shortener', 25, lang, shortHits.join(', ')));
    }

    const badTld = urls.filter((u) => SUSPICIOUS_TLDS.some((t) => u.toLowerCase().includes(t)));
    if (badTld.length > 0) {
      flags.push(makeFlag('bad_tld', 25, lang, badTld[0]));
    }

    const ipLike = urls.filter((u) => /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/.test(u));
    if (ipLike.length > 0) {
      flags.push(makeFlag('ip_address', 30, lang, ipLike[0]));
    }

    const official = officialDomain(urls);
    if (official && (urgentHits.length > 0 || kycHits.length > 0 || otpHits.length > 0)) {
      flags.push(makeFlag('official_impersonation', 10, lang, official));
    }
  }

  // Generic short link with random characters
  const randomDomain = urls.filter((u) => {
    const host = u.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0];
    return host.length > 12 && /(?=(.*[0-9]){3})/.test(host) && !SHORTENERS.includes(host);
  });
  if (randomDomain.length > 0) {
    flags.push(makeFlag('random_domain', 15, lang, randomDomain[0]));
  }

  // Calibration safeguard for legitimate Indian bank transaction alerts and defensive OTP SMS
  const hasRealThreat =
    urls.length > 0 ||
    mobileHits.length > 0 ||
    kycHits.length > 0 ||
    upiHits.length > 0 ||
    Boolean(remoteMatch) ||
    apkMatches.length > 0 ||
    (otpHits.length > 0 && !hasDefensiveOtp);

  if (!hasRealThreat && (hasLegitBankSignal || hasDefensiveOtp)) {
    return { score: 5, level: 'safe', redFlags: [], safetySteps: buildSafetySteps('safe', [], lang) };
  }

  const score = scoreFromFlags(flags);
  const level = levelFromScore(score);
  return { score, level, redFlags: flags, safetySteps: buildSafetySteps(level, flags, lang) };
}

export function analyzeUrl(text: string, lang: LanguageCode = 'en'): RuleResult {
  const wrapped = text.trim();
  if (!wrapped) {
    return { score: 0, level: 'safe', redFlags: [], safetySteps: buildSafetySteps('safe', [], lang) };
  }
  const looksLikeUrl =
    /^https?:\/\//i.test(wrapped) ||
    /^www\./i.test(wrapped) ||
    /^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(wrapped) ||
    /\.apk\b/i.test(wrapped);
  if (!looksLikeUrl) return analyzeText(wrapped, lang);
  return analyzeText(`Link: ${wrapped}`, lang);
}
