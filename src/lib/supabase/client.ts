"use client";

import { createBrowserClient } from "@supabase/ssr";

/** Client Supabase di browser. Dipakai form login admin. */
export function getBrowserSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
