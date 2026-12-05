"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseCategoryInput, toCategoryRow } from "@/lib/categories";

export async function createCategory(raw: unknown) {
  const input = parseCategoryInput(raw);
  if (!input) throw new Error("Data kategori tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("categories").insert(toCategoryRow(input));
  if (error) throw new Error(error.message);
}

export async function updateCategory(slug: string, raw: unknown) {
  const input = parseCategoryInput(raw);
  if (!input) throw new Error("Data kategori tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("categories").update(toCategoryRow(input)).eq("slug", slug);
  if (error) throw new Error(error.message);
}

export async function deleteCategory(slug: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("categories").delete().eq("slug", slug);
  if (error) throw new Error(error.message);
}
