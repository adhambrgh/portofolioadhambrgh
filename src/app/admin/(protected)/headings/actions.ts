"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseHeadingInput, toHeadingRow } from "@/lib/headings";

export async function updateHeading(key: string, raw: unknown) {
  const input = parseHeadingInput(key, raw);
  if (!input) throw new Error("Data heading tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("site_headings").upsert(toHeadingRow(input));
  if (error) throw new Error(error.message);
}
