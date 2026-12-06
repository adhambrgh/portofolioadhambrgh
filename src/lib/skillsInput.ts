export interface SkillRow {
  id: string;
  name: string;
  skills: string[];
  bar_value: number;
  color: string;
  sort_order: number;
}

export interface SkillInput {
  id: string;
  name: string;
  skills: string[];
  barValue: number;
  color: string;
  order: number;
}

const SLUG_REGEX = /^[a-z0-9-]+$/;
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

/** Slug dari nama, dipakai sebagai id kalau admin tidak mengisi id. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function parseSkillInput(raw: unknown): SkillInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const name = typeof r.name === "string" ? r.name.trim() : "";
  if (name.length < 1 || name.length > 100) return null;

  if (!Array.isArray(r.skills)) return null;
  const skills: string[] = [];
  for (const item of r.skills) {
    if (typeof item !== "string") return null;
    const v = item.trim();
    if (v.length === 0) continue;
    if (v.length > 60) return null;
    skills.push(v);
  }
  if (skills.length > 40) return null;

  const barValue = typeof r.barValue === "number" ? r.barValue : Number(r.barValue);
  if (!Number.isInteger(barValue) || barValue < 0 || barValue > 100) return null;

  const color = typeof r.color === "string" ? r.color.trim() : "";
  if (!HEX_COLOR.test(color)) return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  const rawId = typeof r.id === "string" ? r.id.trim().toLowerCase() : "";
  const id = rawId || slugify(name);
  if (id.length < 1 || id.length > 60 || !SLUG_REGEX.test(id)) return null;

  return { id, name, skills, barValue, color, order };
}

export function toSkill(row: SkillRow) {
  return {
    id: row.id,
    name: row.name,
    skills: row.skills ?? [],
    barValue: row.bar_value,
    color: row.color,
    order: row.sort_order,
  };
}

export function toSkillRow(input: SkillInput) {
  return {
    id: input.id,
    name: input.name,
    skills: input.skills,
    bar_value: input.barValue,
    color: input.color,
    sort_order: input.order,
  };
}
