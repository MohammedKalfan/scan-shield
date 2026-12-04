import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ScanHistoryRow {
  id: string;
  content_type: 'text' | 'url' | 'screenshot';
  source_preview: string;
  risk_level: 'safe' | 'suspicious' | 'high';
  risk_score: number;
  red_flag_count: number;
  ai_used: boolean;
  created_at: string;
}
