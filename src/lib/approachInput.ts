export interface ApproachRow {
  id: string;
  icon: string;
  title: string;
  description: string;
  sort_order: number;
}

export interface ApproachInput {
  id: string;
  icon: string;
  title: string;
  description: string;
  order: number;
}

/** Icon yang didukung StepIcon di section. Validasi di trust boundary. */
export const ALLOWED_ICONS = [
  "search",
  "design",
  "code",
  "launch",
  "rocket",
  "target",
  "layers",
  "check",
] as const;

const SLUG_REGEX = /^[a-z0-9-]+$/;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function parseApproachInput(raw: unknown): ApproachInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const title = typeof r.title === "string" ? r.title.trim() : "";
  if (title.length < 1 || title.length > 100) return null;

  const description = typeof r.description === "string" ? r.description.trim() : "";
  if (description.length < 1 || description.length > 300) return null;

  const icon = typeof r.icon === "string" ? r.icon.trim() : "";
  if (!(ALLOWED_ICONS as readonly string[]).includes(icon)) return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  const rawId = typeof r.id === "string" ? r.id.trim().toLowerCase() : "";
  const id = rawId || slugify(title);
  if (id.length < 1 || id.length > 60 || !SLUG_REGEX.test(id)) return null;

  return { id, icon, title, description, order };
}

export function toApproach(row: ApproachRow) {
  return {
    id: row.id,
    icon: row.icon,
    title: row.title,
    description: row.description,
    order: row.sort_order,
  };
}

export function toApproachRow(input: ApproachInput) {
  return {
    id: input.id,
    icon: input.icon,
    title: input.title,
    description: input.description,
    sort_order: input.order,
  };
}
