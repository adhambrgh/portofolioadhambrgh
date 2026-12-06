"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseHeroInput, toHeroRow } from "@/lib/hero";

export async function updateHero(raw: unknown) {
  const input = parseHeroInput(raw);
  if (!input) throw new Error("Data hero tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("hero").upsert(toHeroRow(input)).eq("id", 1);
  if (error) throw new Error(error.message);
}
