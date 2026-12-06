import { getServerSupabase } from "@/lib/supabase/server";
import { toAbout, type AboutRow } from "@/lib/aboutInput";

export { parseAboutInput, toAbout, toAboutRow } from "@/lib/aboutInput";
export type { AboutInput, AboutRow } from "@/lib/aboutInput";

export async function getAbout() {
  const { data, error } = await getServerSupabase()
    .from("about")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw new Error(error.message);
  return toAbout(data as AboutRow);
}
