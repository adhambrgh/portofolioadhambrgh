export interface ContactRow {
  id: number;
  heading: string;
  subheading: string;
  cta_label: string;
  cta_href: string;
  response_note: string;
}

export interface ContactInput {
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  responseNote: string;
}

export interface ContactLinkRow {
  id: string;
  icon: string;
  label: string;
  href: string;
  description: string;
  sort_order: number;
}

export interface ContactLinkInput {
  id: string;
  icon: string;
  label: string;
  href: string;
  description: string;
  order: number;
}

/** Icon link kontak yang didukung ContactIcon. Validasi di trust boundary. */
export const CONTACT_ICONS = [
  "email",
  "github",
  "instagram",
  "linkedin",
  "x",
  "globe",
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

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (v.length < 1 || v.length > max) return null;
  return v;
}

export function parseContactInput(raw: unknown): ContactInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const heading = str(r.heading, 200);
  const subheading = str(r.subheading, 500);
  const ctaLabel = str(r.ctaLabel, 80);
  const ctaHref = str(r.ctaHref, 300);
  const responseNote = str(r.responseNote, 200);

  if (!heading || !subheading || !ctaLabel || !ctaHref || !responseNote) return null;

  return { heading, subheading, ctaLabel, ctaHref, responseNote };
}

export function parseContactLinkInput(raw: unknown): ContactLinkInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const label = str(r.label, 80);
  if (!label) return null;

  const description = str(r.description, 160);
  if (!description) return null;

  const href = str(r.href, 300);
  if (!href) return null;

  const icon = typeof r.icon === "string" ? r.icon.trim() : "";
  if (!(CONTACT_ICONS as readonly string[]).includes(icon)) return null;

  const order = typeof r.order === "number" ? r.order : Number(r.order);
  if (!Number.isInteger(order) || order < 0) return null;

  const rawId = typeof r.id === "string" ? r.id.trim().toLowerCase() : "";
  const id = rawId || slugify(label);
  if (id.length < 1 || id.length > 60 || !SLUG_REGEX.test(id)) return null;

  return { id, icon, label, href, description, order };
}

export function toContact(row: ContactRow): ContactInput {
  return {
    heading: row.heading,
    subheading: row.subheading,
    ctaLabel: row.cta_label,
    ctaHref: row.cta_href,
    responseNote: row.response_note,
  };
}

export function toContactRow(input: ContactInput) {
  return {
    id: 1,
    heading: input.heading,
    subheading: input.subheading,
    cta_label: input.ctaLabel,
    cta_href: input.ctaHref,
    response_note: input.responseNote,
    updated_at: new Date().toISOString(),
  };
}

export function toContactLink(row: ContactLinkRow): ContactLinkInput {
  return {
    id: row.id,
    icon: row.icon,
    label: row.label,
    href: row.href,
    description: row.description,
    order: row.sort_order,
  };
}

export function toContactLinkRow(input: ContactLinkInput) {
  return {
    id: input.id,
    icon: input.icon,
    label: input.label,
    href: input.href,
    description: input.description,
    sort_order: input.order,
  };
}
