export interface AwardRow {
  id: string;
  title: string;
  issuer: string;
  year: number;
  description: string | null;
  image_url: string | null;
  sort_order: number;
}

export interface AwardInput {
  id: string;
  title: string;
  issuer: string;
  year: number;
  description: string | null;
  imageUrl: string | null;
  order: number;
}

const SLUG_REGEX = /^[a-z0-9-]+$/;

/** Slug dari judul, dipakai sebagai id kalau admin tidak mengisi id. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function parseAwardInput(raw: unknown): AwardInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const title = typeof r.title === "string" ? r.title.trim() : "";
  if (title.length < 1 || title.length > 100) return null;

  const issuer = typeof r.issuer === "string" ? r.issuer.trim() : "";
  if (issuer.length < 1 || issuer.length > 100) return null;

  const year = typeof r.year === "number" ? r.year : Number(r.year);
  if (!Number.isInteger(year) || year < 1970 || year > 2100) return null;

  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (description.length > 300) return null;

  const rawImage = typeof r.imageUrl === "string" ? r.imageUrl.trim() : "";
  if (rawImage.length > 2048) return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  const rawId = typeof r.id === "string" ? r.id.trim().toLowerCase() : "";
  const id = rawId || slugify(title);
  if (id.length < 1 || id.length > 60 || !SLUG_REGEX.test(id)) return null;

  return {
    id,
    title,
    issuer,
    year,
    description: description || null,
    imageUrl: rawImage || null,
    order,
  };
}

export function toAward(row: AwardRow) {
  return {
    id: row.id,
    title: row.title,
    issuer: row.issuer,
    year: row.year,
    description: row.description,
    imageUrl: row.image_url,
    order: row.sort_order,
  };
}

export function toAwardRow(input: AwardInput) {
  return {
    id: input.id,
    title: input.title,
    issuer: input.issuer,
    year: input.year,
    description: input.description,
    image_url: input.imageUrl,
    sort_order: input.order,
  };
}
