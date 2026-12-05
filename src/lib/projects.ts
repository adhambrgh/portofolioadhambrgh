import { getSupabase } from "@/lib/supabase";
import type { Project } from "@/types";
import { toProject, type ProjectRow } from "@/lib/projectInput";

export { parseProjectInput, toProject, toRow } from "@/lib/projectInput";
export type { ProjectInput, ProjectRow } from "@/lib/projectInput";

export async function listProjects(): Promise<Project[]> {
  const { data, error } = await getSupabase()
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as ProjectRow[]).map(toProject);
}

export async function listFeaturedProjects(): Promise<Project[]> {
  const { data, error } = await getSupabase()
    .from("projects")
    .select("*")
    .eq("featured", true)
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as ProjectRow[]).map(toProject);
}
