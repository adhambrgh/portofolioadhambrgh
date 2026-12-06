import { getServerSupabase } from "@/lib/supabase/server";
import { toHero, type HeroRow } from "@/lib/heroInput";

export { parseHeroInput, toHero, toHeroRow } from "@/lib/heroInput";
export type { HeroInput, HeroRow } from "@/lib/heroInput";

export async function getHero() {
  const { data, error } = await getServerSupabase()
    .from("hero")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw new Error(error.message);
  return toHero(data as HeroRow);
}
