/*
# Create scan_history table for ScamShield

1. New Tables
- `scan_history`: stores a log of every scam scan the user runs, so past checks
  survive page reloads.
  - `id` (uuid, primary key, auto-generated)
  - `content_type` (text: 'text' | 'url' | 'screenshot')
  - `source_preview` (text: truncated preview of the scanned content)
  - `risk_level` (text: 'safe' | 'suspicious' | 'high')
  - `risk_score` (integer 0-100)
  - `red_flag_count` (integer: number of red flags raised)
  - `ai_used` (boolean: whether the optional AI analysis ran)
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `scan_history`.
- This app has no sign-in (single-tenant demo): grant and allow SELECT/INSERT to
  `anon` + `authenticated` because scan logs are intentionally shared in this
  no-auth app. DELETE is granted for a "clear history" action but the UI currently
  does not expose it beyond future use.

3. Notes
- No user identity is stored; nothing links a scan to a person.
- Only a short preview (140 chars) of scanned content is persisted, never full
  messages or uploaded images.
*/

CREATE TABLE IF NOT EXISTS scan_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN ('text', 'url', 'screenshot')),
  source_preview text NOT NULL DEFAULT '',
  risk_level text NOT NULL CHECK (risk_level IN ('safe', 'suspicious', 'high')),
  risk_score integer NOT NULL DEFAULT 0 CHECK (risk_score >= 0 AND risk_score <= 100),
  red_flag_count integer NOT NULL DEFAULT 0,
  ai_used boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE scan_history ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON scan_history TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view scan history" ON scan_history;
CREATE POLICY "Anyone can view scan history"
ON scan_history FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can log scans" ON scan_history;
CREATE POLICY "Anyone can log scans"
ON scan_history FOR INSERT
TO anon, authenticated
WITH CHECK (true);
