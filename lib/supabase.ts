// lib/supabase.ts
import { createClient } from "@supabase/supabase-js"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const ANON_KEY     = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !ANON_KEY) {
  console.error(
    "[Supabase] Missing environment variables.\n" +
    "  NEXT_PUBLIC_SUPABASE_URL:", SUPABASE_URL ? "✓" : "✗ MISSING",
    "\n  NEXT_PUBLIC_SUPABASE_ANON_KEY:", ANON_KEY ? "✓" : "✗ MISSING"
  )
}

// Client-side client (anon key) — used for auth in browser
export const supabase = createClient(
  SUPABASE_URL ?? "https://placeholder.supabase.co",
  ANON_KEY     ?? "placeholder"
)

// Server-side admin client (service role key) — used in API routes only
export const supabaseAdmin = createClient(
  SUPABASE_URL  ?? "https://placeholder.supabase.co",
  SERVICE_KEY   ?? ANON_KEY ?? "placeholder"
)