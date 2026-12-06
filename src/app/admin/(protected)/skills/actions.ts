"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseSkillInput, toSkillRow } from "@/lib/skills";

export async function createSkill(raw: unknown) {
  const input = parseSkillInput(raw);
  if (!input) throw new Error("Data keahlian tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("skills").insert(toSkillRow(input));
  if (error) throw new Error(error.message);
}

export async function updateSkill(id: string, raw: unknown) {
  const input = parseSkillInput(raw);
  if (!input) throw new Error("Data keahlian tidak valid.");
  const supabase = getServerSupabase();
  // id boleh berubah (slug dari nama); .eq() memakai id lama, payload membawa id baru.
  const { error } = await supabase.from("skills").update(toSkillRow(input)).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteSkill(id: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
