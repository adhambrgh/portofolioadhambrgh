import { getServerSupabase } from "@/lib/supabase/server";
import { toApproach, type ApproachRow } from "@/lib/approachInput";

export { parseApproachInput, toApproach, toApproachRow, ALLOWED_ICONS } from "@/lib/approachInput";
export type { ApproachInput, ApproachRow } from "@/lib/approachInput";

export async function listApproachSteps() {
  const { data, error } = await getServerSupabase()
    .from("approach_steps")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as ApproachRow[]).map(toApproach);
}
