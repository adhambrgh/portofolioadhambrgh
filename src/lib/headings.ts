import { getServerSupabase } from "@/lib/supabase/server";
import { toHeading, type HeadingRow } from "@/lib/headingInput";

export { parseHeadingInput, toHeading, toHeadingRow } from "@/lib/headingInput";
export type { HeadingInput, HeadingRow } from "@/lib/headingInput";

/** Ambil heading satu section. Balik null kalau belum ada (pemanggil pakai fallback). */
export async function getHeading(key: string) {
  const { data, error } = await getServerSupabase()
    .from("site_headings")
    .select("*")
    .eq("key", key)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toHeading(data as HeadingRow) : null;
}
