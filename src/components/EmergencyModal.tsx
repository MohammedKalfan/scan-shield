import { PhoneCall, ExternalLink, ShieldAlert, X, Lock, FileWarning } from 'lucide-react';
import { UI_STRINGS, type LanguageCode } from '../lib/i18n';

interface Props {
  open: boolean;
  language: LanguageCode;
  onClose: () => void;
}

export default function EmergencyModal({ open, language, onClose }: Props) {
  if (!open) return null;
  const s = UI_STRINGS[language] ?? UI_STRINGS.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-md border border-[#30363D] bg-[#161B22]">
        <div className="flex items-center justify-between border-b border-[#30363D] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[#DA3633]" strokeWidth={2} />
            <div>
              <h2 className="text-sm font-semibold text-[#E6EDF3]">{s.emergencyModalTitle}</h2>
              <p className="text-xs text-[#8B949E]">{s.emergencyModalSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label={s.close}
            className="rounded-md p-1 text-[#8B949E] transition-colors hover:bg-[#0D1117] hover:text-[#E6EDF3]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-3 px-5 py-4">
          <div className="flex items-start gap-3 rounded-md border border-[#30363D] bg-[#090C10] p-3">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#DA3633]" strokeWidth={2} />
            <div>
              <p className="text-xs font-semibold text-[#E6EDF3]">{s.emergencyStep1Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#8B949E]">{s.emergencyStep1Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-md border border-[#30363D] bg-[#090C10] p-3">
            <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#D29922]" strokeWidth={2} />
            <div>
              <p className="text-xs font-semibold text-[#E6EDF3]">{s.emergencyStep2Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#8B949E]">{s.emergencyStep2Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-md border border-[#30363D] bg-[#090C10] p-3">
            <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#238636]" strokeWidth={2} />
            <div>
              <p className="text-xs font-semibold text-[#E6EDF3]">{s.emergencyStep3Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#8B949E]">{s.emergencyStep3Desc}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-[#30363D] pt-3 sm:flex-row">
            <a
              href="tel:1930"
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#DA3633] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B62324]"
            >
              <PhoneCall className="h-3.5 w-3.5" strokeWidth={2} />
              {s.call1930Now}
            </a>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#30363D] bg-[#0D1117] px-4 py-2 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#8B949E]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#8B949E]" strokeWidth={2} />
              {s.openCybercrimePortal}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
