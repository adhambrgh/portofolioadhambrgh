import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

// Next.js 14 meng-cache GET fetch secara default (Data Cache, bertahan lintas deploy).
// Supabase JS memakai fetch, jadi tanpa no-store data proyek bisa basi.
const noStoreFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: "no-store" });

/** Lazy supaya build tidak butuh env; dipanggil hanya saat request. */
export function getSupabase(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi di .env.local");
  }
  client = createClient(url, key, { global: { fetch: noStoreFetch } });
  return client;
}
