import { getSupabase } from "@/lib/supabase";
import { getServerSupabase } from "@/lib/supabase/server";

export interface CategoryRow {
  slug: string;
  name: string;
  description: string | null;
  color: string;
  sort_order: number;
}

export interface CategoryInput {
  slug: string;
  name: string;
  description: string | null;
  color: string;
  order: number;
}

const SLUG_REGEX = /^[a-z0-9-]+$/;

export function parseCategoryInput(raw: unknown): CategoryInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const slug = typeof r.slug === "string" ? r.slug.trim().toLowerCase() : "";
  const name = typeof r.name === "string" ? r.name.trim() : "";
  if (slug.length < 1 || slug.length > 30) return null;
  if (!SLUG_REGEX.test(slug)) return null;
  if (name.length < 1 || name.length > 50) return null;

  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (description.length > 200) return null;

  const color = typeof r.color === "string" ? r.color.trim() : "#7886A8";
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  return { slug, name, description: description || null, color, order };
}

export function toCategory(row: CategoryRow) {
  return {
    slug: row.slug,
    name: row.name,
    description: row.description,
    color: row.color,
    order: row.sort_order,
  };
}

export function toCategoryRow(input: CategoryInput) {
  return {
    slug: input.slug,
    name: input.name,
    description: input.description,
    color: input.color,
    sort_order: input.order,
  };
}

export async function listCategories(): Promise<ReturnType<typeof toCategory>[]> {
  const { data, error } = await getSupabase()
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as CategoryRow[]).map(toCategory);
}

export async function listCategoriesAdmin(): Promise<ReturnType<typeof toCategory>[]> {
  const { data, error } = await getServerSupabase()
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data as CategoryRow[]).map(toCategory);
}
