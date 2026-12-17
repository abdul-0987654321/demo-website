/* ------------------------------------------------------------------
   Supabase project credentials.
   Reads Vite env vars (.env or GitHub Actions vars/secrets), or you
   can paste them directly below. While either is empty, the site
   runs on browser storage instead.
-------------------------------------------------------------------*/
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const IS_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
