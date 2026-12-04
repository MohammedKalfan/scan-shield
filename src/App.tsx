import { useEffect, useRef, useState } from 'react';
import {
  ShieldCheck, MessageSquareText, Link2, ImagePlus, ScanLine, Settings,
  Loader2, Sparkles, AlertCircle, History, X, Lock, Globe, PhoneCall, ExternalLink,
} from 'lucide-react';
import ResultsDashboard from './components/ResultsDashboard';
import SettingsModal from './components/SettingsModal';
import EmergencyModal from './components/EmergencyModal';
import { analyzeText, analyzeUrl, type RuleResult } from './lib/engine-exports';
import { DEFAULT_GEMINI_MODEL, runGeminiAnalysis, type GeminiAnalysis } from './lib/gemini';
import { PRESETS } from './lib/presets';
import { supabase, type ScanHistoryRow } from './lib/supabase';
import { LANGUAGES, LANGUAGE_STORE, UI_STRINGS, type LanguageCode } from './lib/i18n';

type Tab = 'text' | 'url' | 'image';

interface AnalysisState {
  rule: RuleResult;
  ai: GeminiAnalysis | null;
  aiError: string | null;
  contentType: 'text' | 'url' | 'screenshot';
  preview: string;
  rawContent: string;
  timestamp: string;
  aiUsed: boolean;
}

const AI_KEY_STORE = 'scamshield.gemini.key';
const AI_MODEL_STORE = 'scamshield.gemini.model';

export default function App() {
  const [tab, setTab] = useState<Tab>('text');
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  const [image, setImage] = useState<{ dataUrl: string; base64: string; mime: string } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisState | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState(DEFAULT_GEMINI_MODEL);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [history, setHistory] = useState<ScanHistoryRow[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const s = UI_STRINGS[language] ?? UI_STRINGS.en;

  useEffect(() => {
    setApiKey(localStorage.getItem(AI_KEY_STORE) ?? '');
    setModel(localStorage.getItem(AI_MODEL_STORE) ?? DEFAULT_GEMINI_MODEL);
    const savedLang = localStorage.getItem(LANGUAGE_STORE) as LanguageCode | null;
    if (savedLang && LANGUAGES.some((l) => l.code === savedLang)) {
      setLanguage(savedLang);
    }
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('scan_history')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(8);
      if (!error && data) setHistory(data as ScanHistoryRow[]);
    } catch {
      // Ignore offline/network errors when loading history
    }
  };

  const saveSettings = (key: string, m: string) => {
    if (key) localStorage.setItem(AI_KEY_STORE, key);
    else localStorage.removeItem(AI_KEY_STORE);
    localStorage.setItem(AI_MODEL_STORE, m);
    setApiKey(key);
    setModel(m);
  };

  const changeLanguage = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    localStorage.setItem(LANGUAGE_STORE, nextLang);
  };

  const saveToHistory = async (state: AnalysisState) => {
    try {
      const useAiVerdict = Boolean(state.ai && state.ai.verdict !== 'unknown');
      const row = {
        content_type: state.contentType,
        source_preview: state.preview.slice(0, 140),
        risk_level: useAiVerdict ? state.ai!.verdict : state.rule.level,
        risk_score: useAiVerdict ? state.ai!.score : state.rule.score,
        red_flag_count:
          useAiVerdict && state.ai!.verdict === 'safe'
            ? state.ai!.redFlags.length
            : state.rule.redFlags.length + (state.ai?.redFlags.length ?? 0),
        ai_used: state.aiUsed,
      };
      const { error } = await supabase.from('scan_history').insert(row);
      if (!error) loadHistory();
    } catch {
      // Fail gracefully if Supabase is unreachable
    }
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = reader.result as string;
        resolve(res.split(',')[1] ?? '');
      };
      reader.onerror = () => reject(new Error('Could not read the image.'));
      reader.readAsDataURL(file);
    });

  const onPickImage = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const base64 = await fileToBase64(file);
    setImage({ dataUrl: `data:${file.type};base64,${base64}`, base64, mime: file.type });
    setResult(null);
  };

  const runScan = async () => {
    setAnalyzing(true);
    try {
      const timestamp = new Date().toISOString();

      if (tab === 'image') {
        if (!image) return;
        const rule = analyzeText('Screenshot of a message uploaded for analysis', language);
        let ai: GeminiAnalysis | null = null;
        let aiError: string | null = null;
        if (apiKey) {
          try {
            ai = await runGeminiAnalysis(
              apiKey,
              model,
              'Read this screenshot carefully and check if it is a scam message.',
              language,
              image.base64,
              image.mime,
            );
          } catch (e) {
            aiError = e instanceof Error ? e.message : 'AI analysis failed.';
          }
        } else {
          aiError = s.screenshotNoKeyError;
        }
        const state: AnalysisState = {
          rule,
          ai,
          aiError,
          contentType: 'screenshot',
          preview: 'Uploaded screenshot',
          rawContent: 'Uploaded screenshot',
          timestamp,
          aiUsed: !!ai,
        };
        setResult(state);
        await saveToHistory(state);
        return;
      }

      const input = tab === 'text' ? message : url;
      if (!input.trim()) return;

      const rule = tab === 'text' ? analyzeText(input, language) : analyzeUrl(input, language);
      let ai: GeminiAnalysis | null = null;
      let aiError: string | null = null;
      if (apiKey) {
        try {
          ai = await runGeminiAnalysis(apiKey, model, input, language);
        } catch (e) {
          aiError = e instanceof Error ? e.message : 'AI analysis failed.';
        }
      }
      const state: AnalysisState = {
        rule,
        ai,
        aiError,
        contentType: tab,
        preview: input.replace(/\s+/g, ' ').trim(),
        rawContent: input.trim(),
        timestamp,
        aiUsed: !!ai,
      };
      setResult(state);
      await saveToHistory(state);
    } finally {
      setAnalyzing(false);
    }
  };

  const applyPreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    setTab(p.tab);
    if (p.tab === 'text') {
      setMessage(p.text);
      setUrl('');
    } else {
      setUrl(p.url ?? '');
      setMessage('');
    }
    setResult(null);
  };

  const canScan = tab === 'image' ? !!image : tab === 'text' ? message.trim().length > 0 : url.trim().length > 0;

  const TABS: Array<{ id: Tab; label: string; icon: typeof MessageSquareText }> = [
    { id: 'text', label: s.tabText, icon: MessageSquareText },
    { id: 'url', label: s.tabUrl, icon: Link2 },
    { id: 'image', label: s.tabImage, icon: ImagePlus },
  ];

  return (
    <div className="min-h-screen bg-[#0D1117] font-sans text-[#E6EDF3]">
      {/* Compact top navigation bar */}
      <header className="border-b border-[#30363D] bg-[#161B22]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#E6EDF3]" strokeWidth={2} />
            <span className="text-sm font-semibold tracking-tight text-[#E6EDF3] sm:text-base">ScamShield</span>
            <span className="hidden border-l border-[#30363D] pl-2.5 text-xs text-[#8B949E] md:inline">
              {s.tagline}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <div className="relative flex items-center">
              <Globe className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#8B949E]" strokeWidth={2} />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => changeLanguage(e.target.value as LanguageCode)}
                className="rounded-md border border-[#30363D] bg-[#0D1117] py-1.5 pl-8 pr-6 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#8B949E] focus:border-[#2F81F7] focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#0D1117] text-[#E6EDF3]">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Settings Button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#30363D] bg-[#0D1117] px-2.5 py-1.5 text-xs font-medium text-[#E6EDF3] transition-colors hover:border-[#8B949E]"
            >
              <Settings className="h-3.5 w-3.5 text-[#8B949E]" strokeWidth={2} />
              <span className="hidden sm:inline">{s.aiSettings}</span>
              <span
                className={`h-1.5 w-1.5 rounded-sm ${apiKey ? 'bg-[#238636]' : 'bg-[#8B949E]'}`}
                title={apiKey ? 'AI enabled' : 'Offline mode'}
              />
            </button>

            {/* Compact Report / 1930 Button */}
            <a
              href="tel:1930"
              onClick={() => setEmergencyOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#DA3633] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B62324]"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>{s.emergencyBtn}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main 2-column workspace */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Input Source + Analysis Report */}
          <div className="space-y-6 lg:col-span-8">
            <section>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.inputSource}</h2>
                <span className="font-mono text-[11px] text-[#8B949E]">
                  {apiKey ? `ENGINE: HYBRID (${model})` : 'ENGINE: LOCAL RULES'}
                </span>
              </div>

              <div className="rounded-md border border-[#30363D] bg-[#161B22]">
                {/* Tabs */}
                <div className="flex border-b border-[#30363D]">
                  {TABS.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => { setTab(id); setResult(null); }}
                      className={`flex flex-1 items-center justify-center gap-2 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                        tab === id
                          ? 'border-[#2F81F7] bg-[#0D1117]/40 text-[#E6EDF3]'
                          : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                <div className="p-4">
                  {tab === 'text' && (
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      placeholder={s.textPlaceholder}
                      className="w-full resize-none rounded-md border border-[#30363D] bg-[#090C10] px-3 py-2.5 text-sm leading-relaxed text-[#E6EDF3] placeholder-[#8B949E] focus:border-[#2F81F7] focus:outline-none"
                    />
                  )}

                  {tab === 'url' && (
                    <input
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder={s.urlPlaceholder}
                      className="w-full rounded-md border border-[#30363D] bg-[#090C10] px-3 py-2.5 font-mono text-sm text-[#E6EDF3] placeholder-[#8B949E] focus:border-[#2F81F7] focus:outline-none"
                    />
                  )}

                  {tab === 'image' && (
                    <div>
                      {image ? (
                        <div className="relative overflow-hidden rounded-md border border-[#30363D] bg-[#090C10]">
                          <img src={image.dataUrl} alt="Uploaded screenshot" className="max-h-72 w-full object-contain" />
                          <button
                            onClick={() => { setImage(null); setResult(null); }}
                            className="absolute right-2 top-2 rounded-md border border-[#30363D] bg-[#161B22] p-1 text-[#E6EDF3] hover:border-[#8B949E]"
                          >
                            <X className="h-4 w-4" strokeWidth={2} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => fileRef.current?.click()}
                          className="flex w-full flex-col items-center gap-1.5 rounded-md border border-dashed border-[#30363D] bg-[#090C10] px-4 py-10 text-[#8B949E] transition-colors hover:border-[#2F81F7] hover:text-[#E6EDF3]"
                        >
                          <ImagePlus className="h-6 w-6" strokeWidth={2} />
                          <span className="text-sm font-medium text-[#E6EDF3]">{s.uploadPrompt}</span>
                          <span className="font-mono text-xs text-[#8B949E]">{s.uploadHint}</span>
                        </button>
                      )}
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => onPickImage(e.target.files?.[0])}
                      />
                      <div className="mt-3 flex items-start gap-2 rounded-md border border-[#D29922] bg-[#D29922]/10 px-3 py-2 text-xs text-[#D29922]">
                        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                        <span>{s.maskWarning}</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#8B949E]">
                      {!apiKey ? s.offlineHint : ''}
                    </p>
                    <button
                      onClick={runScan}
                      disabled={!canScan || analyzing}
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1F6FEB] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#388BFD] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {analyzing ? (
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                      ) : (
                        <ScanLine className="h-4 w-4" strokeWidth={2} />
                      )}
                      {analyzing ? s.analysing : s.scanNow}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* AI error */}
            {result?.aiError && (
              <div className="flex items-start gap-2 rounded-md border border-[#D29922] bg-[#D29922]/10 px-3.5 py-2.5 text-xs font-medium text-[#D29922]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                <span>{result.aiError}</span>
              </div>
            )}

            {/* Analysis Report */}
            <section>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.resultsTitle}</h2>
              {result ? (
                <ResultsDashboard
                  result={result.rule}
                  ai={result.ai}
                  language={language}
                  contentType={result.contentType}
                  rawContent={result.rawContent}
                  timestamp={result.timestamp}
                  onOpenEmergency={() => setEmergencyOpen(true)}
                />
              ) : (
                <div className="rounded-md border border-[#30363D] bg-[#161B22] px-4 py-8 text-center">
                  <p className="text-sm font-medium text-[#E6EDF3]">No active analysis</p>
                  <p className="mt-1 text-xs text-[#8B949E]">
                    Submit a message, URL, or screenshot above, or load a sample case from the sidebar.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Right column sidebar: Sample Cases, Recent Scans, 1930 Cyber Helpline */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Sample Cases */}
            <section>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.quickDemo}</h2>
              <div className="divide-y divide-[#30363D] rounded-md border border-[#30363D] bg-[#161B22]">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => applyPreset(p.id)}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-[#0D1117]"
                  >
                    <span className="text-xs font-medium text-[#E6EDF3]">{p.label}</span>
                    <span
                      className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        p.badge === 'safe'
                          ? 'border-[#238636] text-[#3FB950]'
                          : 'border-[#DA3633] text-[#F85149]'
                      }`}
                    >
                      {p.badge === 'safe' ? 'SAFE' : 'HIGH'}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Recent Scans */}
            <section>
              <div className="mb-2 flex items-center gap-1.5">
                <History className="h-3.5 w-3.5 text-[#8B949E]" strokeWidth={2} />
                <h2 className="text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.recentScans}</h2>
              </div>
              <div className="rounded-md border border-[#30363D] bg-[#161B22]">
                {history.length === 0 ? (
                  <p className="px-3.5 py-4 text-xs text-[#8B949E]">{s.noRecentScans}</p>
                ) : (
                  <ul className="divide-y divide-[#30363D]">
                    {history.map((h) => (
                      <li key={h.id} className="flex items-center gap-2.5 px-3.5 py-2.5">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-sm ${
                            h.risk_level === 'high'
                              ? 'bg-[#DA3633]'
                              : h.risk_level === 'suspicious'
                                ? 'bg-[#D29922]'
                                : 'bg-[#238636]'
                          }`}
                        />
                        <span className="min-w-0 flex-1 truncate text-xs text-[#E6EDF3]">
                          {h.source_preview || '(no text)'}
                        </span>
                        {h.ai_used && (
                          <Sparkles className="h-3 w-3 shrink-0 text-[#2F81F7]" strokeWidth={2} />
                        )}
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#E6EDF3]">
                          {h.risk_score}/100
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[#8B949E]">
                          {new Date(h.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* 1930 Cyber Helpline Info Panel */}
            <section>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-[#8B949E]">{s.helplineTitle}</h2>
              <div className="rounded-md border border-[#30363D] bg-[#161B22] p-3.5">
                <p className="text-xs leading-relaxed text-[#8B949E]">{s.helplineBody}</p>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href="tel:1930"
                    onClick={() => setEmergencyOpen(true)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#DA3633] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#B62324]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" strokeWidth={2} />
                    {s.call1930Now}
                  </a>
                  <a
                    href="https://cybercrime.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#30363D] bg-[#0D1117] px-3 py-1.5 font-mono text-xs text-[#E6EDF3] transition-colors hover:border-[#8B949E]"
                  >
                    cybercrime.gov.in
                    <ExternalLink className="h-3 w-3 text-[#8B949E]" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </section>
          </aside>
        </div>

        {/* Footer disclaimer */}
        <footer className="mt-8 border-t border-[#30363D] pt-4 text-xs leading-relaxed text-[#8B949E]">
          {s.disclaimer}
        </footer>
      </main>

      <SettingsModal
        open={settingsOpen}
        apiKey={apiKey}
        model={model}
        language={language}
        onClose={() => setSettingsOpen(false)}
        onSave={saveSettings}
      />

      <EmergencyModal
        open={emergencyOpen}
        language={language}
        onClose={() => setEmergencyOpen(false)}
      />
    </div>
  );
}
