import { getServerSupabase } from "@/lib/supabase/server";
import { toAward, type AwardRow } from "@/lib/awardInput";

export { parseAwardInput, toAward, toAwardRow, slugify } from "@/lib/awardInput";
export type { AwardInput, AwardRow } from "@/lib/awardInput";

export async function listAwards(): Promise<ReturnType<typeof toAward>[]> {
  const { data, error } = await getServerSupabase()
    .from("awards")
    .select("*")
    .order("year", { ascending: false })
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as AwardRow[]).map(toAward);
}
