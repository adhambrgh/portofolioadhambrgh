import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// Next.js 14 meng-cache GET fetch secara default (Data Cache, bertahan lintas deploy).
// Supabase JS memakai fetch, jadi tanpa no-store data bisa basi di production.
const noStoreFetch: typeof fetch = (input, init) =>
  fetch(input, { ...init, cache: "no-store" });

/** Client Supabase untuk Server Component, Route Handler, dan Server Action. */
export function getServerSupabase() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: { fetch: noStoreFetch },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Dipanggil dari Server Component: middleware yang menangani refresh.
          }
        },
      },
    },
  );
}
