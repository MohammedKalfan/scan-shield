import { useEffect, useState } from 'react';
import { X, KeyRound, Eye, EyeOff, ExternalLink, ShieldCheck, Loader2 } from 'lucide-react';
import { DEFAULT_GEMINI_MODEL, GEMINI_MODELS } from '../lib/gemini';
import type { LanguageCode } from '../lib/i18n';

interface Props {
  open: boolean;
  apiKey: string;
  model: string;
  language: LanguageCode;
  onClose: () => void;
  onSave: (key: string, model: string) => void;
}

export default function SettingsModal({ open, apiKey, model, language, onClose, onSave }: Props) {
  const [draftKey, setDraftKey] = useState(apiKey);
  const [draftModel, setDraftModel] = useState(model || DEFAULT_GEMINI_MODEL);
  const [visible, setVisible] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<null | { ok: boolean; msg: string }>(null);

  useEffect(() => {
    if (open) {
      setDraftKey(apiKey);
      setDraftModel(model || DEFAULT_GEMINI_MODEL);
      setTestResult(null);
    }
  }, [open, apiKey, model]);

  if (!open) return null;

  const test = async () => {
    if (!draftKey.trim()) {
      setTestResult({ ok: false, msg: 'Paste an API key first.' });
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      const { runGeminiAnalysis } = await import('../lib/gemini');
      await runGeminiAnalysis(draftKey.trim(), draftModel, 'Hello, this is a test.', language);
      setTestResult({ ok: true, msg: `Key verified with ${draftModel}.` });
    } catch (e) {
      setTestResult({ ok: false, msg: e instanceof Error ? e.message : 'Test failed.' });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-md border border-[#30363D] bg-[#161B22]">
        <div className="flex items-center justify-between border-b border-[#30363D] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#8B949E]" strokeWidth={2} />
            <h2 className="text-sm font-semibold text-[#E6EDF3]">AI Analysis Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-[#8B949E] transition-colors hover:bg-[#0D1117] hover:text-[#E6EDF3]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-4">
          <p className="text-xs leading-relaxed text-[#8B949E]">
            Configure a Google Gemini API key for AI text, URL, and screenshot analysis.
            Keys are stored locally in your browser. Without a key, ScamShield runs offline using its local rule engine.
          </p>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#8B949E]">
              Gemini API Key
            </label>
            <div className="relative">
              <input
                type={visible ? 'text' : 'password'}
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
                placeholder="AIza..."
                className="w-full rounded-md border border-[#30363D] bg-[#090C10] px-3 py-2 pr-10 font-mono text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:border-[#2F81F7] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8B949E] transition-colors hover:text-[#E6EDF3]"
              >
                {visible ? <EyeOff className="h-4 w-4" strokeWidth={2} /> : <Eye className="h-4 w-4" strokeWidth={2} />}
              </button>
            </div>
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#2F81F7] hover:underline"
            >
              Get API key from Google AI Studio <ExternalLink className="h-3 w-3" strokeWidth={2} />
            </a>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[#8B949E]">
              Model
            </label>
            <select
              value={draftModel}
              onChange={(e) => setDraftModel(e.target.value)}
              className="w-full rounded-md border border-[#30363D] bg-[#090C10] px-3 py-2 font-mono text-sm text-[#E6EDF3] focus:border-[#2F81F7] focus:outline-none"
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m} value={m} className="bg-[#0D1117] text-[#E6EDF3]">{m}</option>
              ))}
            </select>
          </div>

          {testResult && (
            <div
              className={`rounded-md border px-3 py-2 text-xs font-medium ${
                testResult.ok
                  ? 'border-[#238636] bg-[#238636]/15 text-[#3FB950]'
                  : 'border-[#DA3633] bg-[#DA3633]/15 text-[#F85149]'
              }`}
            >
              {testResult.msg}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-[#30363D] pt-4">
            <button
              onClick={test}
              disabled={testing}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#30363D] bg-[#0D1117] px-3 py-1.5 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#8B949E] disabled:opacity-50"
            >
              {testing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#8B949E]" strokeWidth={2} />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5 text-[#238636]" strokeWidth={2} />
              )}
              Test key
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => { setDraftKey(''); onSave('', draftModel); setTestResult(null); }}
                className="rounded-md border border-[#30363D] bg-[#0D1117] px-3 py-1.5 text-xs font-medium text-[#8B949E] transition-colors hover:text-[#E6EDF3]"
              >
                Clear
              </button>
              <button
                onClick={() => { onSave(draftKey.trim(), draftModel); onClose(); }}
                className="rounded-md bg-[#1F6FEB] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#388BFD]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
