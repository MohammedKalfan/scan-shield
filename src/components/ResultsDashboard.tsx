import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ListChecks,
  Flag,
  Download,
  Printer,
  PhoneCall,
  Link2,
} from 'lucide-react';
import { extractUrls, localizeRuleResult, type RuleResult, type GeminiAnalysis } from '../lib/engine-exports';
import { UI_STRINGS, type LanguageCode } from '../lib/i18n';
import { downloadEvidenceCardPng, printEvidenceReport } from '../lib/evidenceCard';

interface Props {
  result: RuleResult;
  ai: GeminiAnalysis | null;
  language: LanguageCode;
  contentType: 'text' | 'url' | 'screenshot';
  rawContent: string;
  timestamp: string;
  onOpenEmergency: () => void;
}

const LEVEL_STYLE = {
  safe: {
    border: 'border-[#238636]',
    bg: 'bg-[#238636]/10',
    text: 'text-[#3FB950]',
    bar: 'bg-[#238636]',
    tag: 'SAFE',
    icon: ShieldCheck,
  },
  suspicious: {
    border: 'border-[#D29922]',
    bg: 'bg-[#D29922]/10',
    text: 'text-[#D29922]',
    bar: 'bg-[#D29922]',
    tag: 'SUSPICIOUS',
    icon: AlertTriangle,
  },
  high: {
    border: 'border-[#DA3633]',
    bg: 'bg-[#DA3633]/10',
    text: 'text-[#F85149]',
    bar: 'bg-[#DA3633]',
    tag: 'HIGH RISK',
    icon: ShieldAlert,
  },
} as const;

export default function ResultsDashboard({
  result,
  ai,
  language,
  contentType,
  rawContent,
  timestamp,
  onOpenEmergency,
}: Props) {
  const s = UI_STRINGS[language] ?? UI_STRINGS.en;
  const localizedRule = localizeRuleResult(result, language);

  const shownLevel = ai && ai.verdict !== 'unknown' ? ai.verdict : localizedRule.level;
  const style = LEVEL_STYLE[shownLevel];
  const Icon = style.icon;
  const shownScore = ai && ai.verdict !== 'unknown' ? ai.score : localizedRule.score;
  const label =
    shownLevel === 'safe'
      ? s.verdictSafe
      : shownLevel === 'suspicious'
        ? s.verdictSuspicious
        : s.verdictHigh;

  const redFlags =
    ai && ai.verdict === 'safe'
      ? ai.redFlags.map((t) => ({ text: t, source: 'ai' as const }))
      : [
          ...localizedRule.redFlags.map((f) => ({ text: `${f.title}: ${f.detail}`, source: 'rules' as const })),
          ...(ai ? ai.redFlags.map((t) => ({ text: t, source: 'ai' as const })) : []),
        ];

  const steps = ai && ai.advice.length > 0 ? ai.advice : localizedRule.safetySteps;
  const detectedUrls = contentType === 'screenshot' ? [] : extractUrls(rawContent);

  const evidencePayload = {
    timestamp,
    riskLevel: shownLevel,
    riskScore: shownScore,
    verdictLabel: label,
    contentType,
    rawContent,
    redFlags: redFlags.map((f) => f.text),
    nextSteps: steps,
    language,
    aiUsed: !!ai,
  };

  return (
    <div className="space-y-4">
      {/* Verdict summary */}
      <div className={`rounded-md border ${style.border} ${style.bg} p-4`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Icon className={`h-7 w-7 shrink-0 ${style.text}`} strokeWidth={2} />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.verdictLabel}</span>
                <span className={`rounded-md border ${style.border} px-1.5 py-0.5 font-mono text-[10px] font-semibold ${style.text}`}>
                  {style.tag}
                </span>
              </div>
              <p className={`text-2xl font-bold tracking-tight ${style.text}`}>{label}</p>
              <p className="mt-0.5 font-mono text-[11px] text-[#8B949E]">
                {new Date(timestamp).toLocaleString()} {ai ? `• ${s.verifiedByAi}` : ''}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-52">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium uppercase tracking-wide text-[#8B949E]">{s.riskScore}</span>
              <span className={`font-mono text-sm font-semibold ${style.text}`}>{shownScore}/100</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-md border border-[#30363D] bg-[#090C10]">
              <div
                className={`h-full ${style.bar} transition-all duration-500`}
                style={{ width: `${Math.max(4, shownScore)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Report Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#30363D] bg-[#161B22] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadEvidenceCardPng(evidencePayload)}
            className="inline-flex items-center gap-2 rounded-md bg-[#1F6FEB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#388BFD]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2} />
            {s.downloadEvidence}
          </button>
          <button
            type="button"
            onClick={() => printEvidenceReport(evidencePayload)}
            className="inline-flex items-center gap-2 rounded-md border border-[#30363D] bg-[#0D1117] px-3 py-1.5 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#8B949E]"
          >
            <Printer className="h-3.5 w-3.5 text-[#8B949E]" strokeWidth={2} />
            {s.printPdf}
          </button>
        </div>

        {shownLevel === 'high' && (
          <a
            href="tel:1930"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#DA3633] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B62324]"
          >
            <PhoneCall className="h-3.5 w-3.5" strokeWidth={2} />
            {s.emergencyBtn}
          </a>
        )}
      </div>

      {/* AI analysis */}
      {ai && (
        <div className="rounded-md border border-[#30363D] bg-[#161B22] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#2F81F7]" strokeWidth={2} />
            <h3 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.aiAnalysisTitle}</h3>
          </div>
          <p className="text-sm leading-relaxed text-[#E6EDF3]">{ai.explanation || s.noExplanation}</p>
        </div>
      )}

      {/* Extracted URLs */}
      {detectedUrls.length > 0 && (
        <div className="rounded-md border border-[#30363D] bg-[#161B22] p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link2 className="h-4 w-4 text-[#8B949E]" strokeWidth={2} />
              <h3 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">Extracted URLs</h3>
            </div>
            <span className="font-mono text-xs text-[#8B949E]">{detectedUrls.length} found</span>
          </div>
          <ul className="divide-y divide-[#30363D] rounded-md border border-[#30363D] bg-[#090C10]">
            {detectedUrls.map((u, idx) => (
              <li key={idx} className="break-all px-3 py-2 font-mono text-xs text-[#E6EDF3]">
                {u}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Red flags */}
      <div className="rounded-md border border-[#30363D] bg-[#161B22] p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-[#DA3633]" strokeWidth={2} />
            <h3 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.redFlagsTitle}</h3>
          </div>
          <span className="font-mono text-xs text-[#8B949E]">
            {redFlags.length === 0 ? s.noneBadge : `${redFlags.length} detected`}
          </span>
        </div>
        {redFlags.length === 0 ? (
          <p className="text-sm text-[#8B949E]">{s.noFlagsText}</p>
        ) : (
          <ul className="divide-y divide-[#30363D] rounded-md border border-[#30363D] bg-[#090C10]">
            {redFlags.map((f, i) => (
              <li key={i} className="flex items-start gap-2.5 px-3.5 py-2.5 text-sm leading-relaxed text-[#E6EDF3]">
                <AlertTriangle
                  className={`mt-1 h-3.5 w-3.5 shrink-0 ${f.source === 'ai' ? 'text-[#2F81F7]' : 'text-[#DA3633]'}`}
                  strokeWidth={2}
                />
                <span>
                  {f.text}
                  {f.source === 'ai' && (
                    <span className="ml-2 rounded-md border border-[#30363D] bg-[#161B22] px-1.5 py-0.5 font-mono text-[10px] text-[#8B949E]">
                      AI
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Recommended actions */}
      <div className="rounded-md border border-[#30363D] bg-[#161B22] p-4">
        <div className="mb-3 flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-[#238636]" strokeWidth={2} />
          <h3 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.whatToDoNext}</h3>
        </div>
        <ol className="space-y-2">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-[#E6EDF3]">
              <span className="mt-0.5 font-mono text-xs font-semibold text-[#8B949E]">
                {String(i + 1).padStart(2, '0')}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        {shownLevel !== 'safe' && (
          <div className="mt-4 flex items-start gap-2 rounded-md border border-[#30363D] bg-[#090C10] p-3 text-xs text-[#8B949E]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#238636]" strokeWidth={2} />
            <span>
              {s.reportBannerBefore}{' '}
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-medium text-[#2F81F7] hover:underline"
              >
                cybercrime.gov.in
              </a>{' '}
              {s.reportBannerOr}{' '}
              <a
                href="tel:1930"
                onClick={onOpenEmergency}
                className="font-mono font-medium text-[#F85149] hover:underline"
              >
                1930
              </a>{' '}
              {s.reportBannerAfter}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
