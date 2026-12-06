/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  /** Database schema for this bar (blank = public). */
  readonly VITE_SUPABASE_SCHEMA?: string;
  readonly VITE_DEMO_PIN?: string;
}
