import { getServerSupabase } from "@/lib/supabase/server";
import { toSkill, type SkillRow } from "@/lib/skillsInput";

export { parseSkillInput, toSkill, toSkillRow, slugify } from "@/lib/skillsInput";
export type { SkillInput, SkillRow } from "@/lib/skillsInput";

export async function listSkills() {
  const { data, error } = await getServerSupabase()
    .from("skills")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as SkillRow[]).map(toSkill);
}
