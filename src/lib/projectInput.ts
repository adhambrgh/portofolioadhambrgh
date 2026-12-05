import type { Project } from "@/types";

/** Bentuk baris tabel `projects` di Supabase. */
export interface ProjectRow {
  id: string;
  name: string;
  description: string;
  category: Project["category"];
  tech_stack: string[];
  repo_url: string;
  live_url: string | null;
  image: string | null;
  featured: boolean;
  sort_order: number;
  views: number;
}

export interface ProjectInput {
  id: string;
  name: string;
  description: string;
  category: Project["category"];
  techStack: string[];
  repoUrl: string;
  liveUrl: string | null;
  image: string | null;
  featured: boolean;
  order: number;
}

const CATEGORIES = ["web", "mobile", "fullstack", "experiment"] as const;

function isHttpUrl(value: string) {
  return value.startsWith("http://") || value.startsWith("https://");
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Validasi input form proyek. Return null kalau tidak valid. */
export function parseProjectInput(raw: unknown): ProjectInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const name = typeof r.name === "string" ? r.name.trim() : "";
  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (name.length < 1 || name.length > 100) return null;
  if (description.length < 1 || description.length > 500) return null;

  if (typeof r.category !== "string") return null;
  if (!CATEGORIES.includes(r.category as (typeof CATEGORIES)[number])) return null;

  const rawTech = Array.isArray(r.techStack) ? r.techStack : [];
  const techStack = rawTech
    .filter((t): t is string => typeof t === "string")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  if (techStack.length > 12) return null;
  if (techStack.some((t) => t.length > 40)) return null;

  const repoUrl = typeof r.repoUrl === "string" ? r.repoUrl.trim() : "";
  if (!isHttpUrl(repoUrl)) return null;

  const liveUrlRaw = typeof r.liveUrl === "string" ? r.liveUrl.trim() : "";
  if (liveUrlRaw && !isHttpUrl(liveUrlRaw)) return null;

  const imageRaw = typeof r.image === "string" ? r.image.trim() : "";

  if (typeof r.featured !== "boolean") return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  const idRaw = typeof r.id === "string" ? r.id.trim() : "";
  const id = idRaw ? slugify(idRaw) : slugify(name);
  if (!id) return null;

  return {
    id,
    name,
    description,
    category: r.category as Project["category"],
    techStack,
    repoUrl,
    liveUrl: liveUrlRaw || null,
    image: imageRaw || null,
    featured: r.featured,
    order,
  };
}

/** Baris DB -> tipe `Project` yang dipakai komponen. */
export function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: row.category,
    techStack: row.tech_stack,
    repoUrl: row.repo_url,
    liveUrl: row.live_url ?? undefined,
    image: row.image ?? undefined,
    featured: row.featured,
    order: row.sort_order,
    views: row.views ?? 0,
  };
}

/** Input form -> bentuk kolom tabel. */
export function toRow(input: ProjectInput) {
  return {
    id: input.id,
    name: input.name,
    description: input.description,
    category: input.category,
    tech_stack: input.techStack,
    repo_url: input.repoUrl,
    live_url: input.liveUrl,
    image: input.image,
    featured: input.featured,
    sort_order: input.order,
  };
}
