# Project memory

## Product intent & audience

- **ScamShield** — dark-mode cybersecurity web app: instant scam message checker + safety guide.
- Users paste SMS/WhatsApp text, check suspicious URLs, or upload screenshots; get a risk verdict (Safe / Suspicious / High Risk, 0–100 score) with plain-English explanations.
- Audience includes hackathon/demo judges — quick one-click demo presets are a first-class feature.
- Regional context: India-focused (UPI traps, KYC scams, cybercrime.gov.in reporting, 1930 helpline).

## Brand personality & voice

- Trustworthy, protective, plain-English (non-technical) explanations of threats.
- Calm urgency: clear, actionable safety guidance without fear-mongering.

## Visual design & UX direction

- Clean dark-mode aesthetic; risk colors: green = Safe, yellow = Suspicious, red = High Risk.
- Results dashboard pattern: big color-coded risk badge + 0–100 risk meter, "Red Flags Found" bullet list, numbered "What To Do Next" step checklist (do not click, block sender, verify on official app, report).
- Three-tab input layout (message / URL / screenshot) with presets above inputs for one-click demos.
- Screenshot upload includes privacy reminder: "Mask OTPs or bank details before uploading".
- Settings button top-right with API-key status indicator.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react icons, `@/` path alias (see `.bolt/prompt` for global instructions).
- **Hybrid analysis engine**: local JS rule-based engine (urgency words like "blocked"/"immediately"/"24 hours", shortened links like bit.ly/tinyurl, random domains, OTP/PIN requests, UPI collect/prize traps) runs 100% offline; optional Gemini AI pass for deeper plain-English analysis and screenshot reading.
- Gemini API key pasted by user in Settings, stored in browser only; supported models referenced as `gemini-3.8-flash` / `gemini-3.5-flash-lite` via REST; includes a "Test key" verification button.
- Report/helpline references (cybercrime.gov.in, 1930) always included for risky verdicts.
- Scan history persisted to a Supabase database — "Recent Scans" list survives reloads; stores only a short preview, never full message or image (privacy by design).
- Production build verified passing.

## Open questions & assumptions

- `gemini-3.8-flash` / `gemini-3.5-flash-lite` model names as specified by user; actual API availability not yet confirmed.
- Screenshot analysis via Gemini requires a valid API key; no local OCR fallback exists — offline mode is text/link analysis only.
- Preset sample texts are authored for demo purposes; may need expansion for edge-case demos.
- No user accounts; history is per-database, not per-user.