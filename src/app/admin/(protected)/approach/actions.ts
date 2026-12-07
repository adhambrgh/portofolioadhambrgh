"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseApproachInput, toApproachRow } from "@/lib/approach";
import { updateHeading } from "@/app/admin/(protected)/headings/actions";

export async function updateApproachHeading(raw: unknown) {
  await updateHeading("approach", raw);
}


export async function createApproachStep(raw: unknown) {
  const input = parseApproachInput(raw);
  if (!input) throw new Error("Data langkah tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("approach_steps").insert(toApproachRow(input));
  if (error) throw new Error(error.message);
}

export async function updateApproachStep(id: string, raw: unknown) {
  const input = parseApproachInput(raw);
  if (!input) throw new Error("Data langkah tidak valid.");
  const supabase = getServerSupabase();
  // id boleh berubah (slug dari judul); .eq() memakai id lama, payload membawa id baru.
  const { error } = await supabase.from("approach_steps").update(toApproachRow(input)).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteApproachStep(id: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("approach_steps").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
