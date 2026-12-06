export interface HeroRow {
  id: number;
  heading: string;
  subheading: string;
  role_label: string;
  role_value: string;
  base_label: string;
  base_value: string;
  status_label: string;
  status_value: string;
  cta_primary_label: string;
  cta_primary_href: string;
  cta_secondary_label: string;
  cta_secondary_href: string;
}

export interface HeroInput {
  heading: string;
  subheading: string;
  roleLabel: string;
  roleValue: string;
  baseLabel: string;
  baseValue: string;
  statusLabel: string;
  statusValue: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
}

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (v.length < 1 || v.length > max) return null;
  return v;
}

export function parseHeroInput(raw: unknown): HeroInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const heading = str(r.heading, 200);
  const subheading = str(r.subheading, 400);
  const roleLabel = str(r.roleLabel, 30);
  const roleValue = str(r.roleValue, 80);
  const baseLabel = str(r.baseLabel, 30);
  const baseValue = str(r.baseValue, 80);
  const statusLabel = str(r.statusLabel, 30);
  const statusValue = str(r.statusValue, 80);
  const ctaPrimaryLabel = str(r.ctaPrimaryLabel, 60);
  const ctaPrimaryHref = str(r.ctaPrimaryHref, 300);
  const ctaSecondaryLabel = str(r.ctaSecondaryLabel, 60);
  const ctaSecondaryHref = str(r.ctaSecondaryHref, 300);

  if (
    !heading || !subheading || !roleLabel || !roleValue || !baseLabel || !baseValue ||
    !statusLabel || !statusValue || !ctaPrimaryLabel || !ctaPrimaryHref ||
    !ctaSecondaryLabel || !ctaSecondaryHref
  ) {
    return null;
  }

  return {
    heading, subheading, roleLabel, roleValue, baseLabel, baseValue,
    statusLabel, statusValue, ctaPrimaryLabel, ctaPrimaryHref,
    ctaSecondaryLabel, ctaSecondaryHref,
  };
}

export function toHero(row: HeroRow) {
  return {
    heading: row.heading,
    subheading: row.subheading,
    roleLabel: row.role_label,
    roleValue: row.role_value,
    baseLabel: row.base_label,
    baseValue: row.base_value,
    statusLabel: row.status_label,
    statusValue: row.status_value,
    ctaPrimaryLabel: row.cta_primary_label,
    ctaPrimaryHref: row.cta_primary_href,
    ctaSecondaryLabel: row.cta_secondary_label,
    ctaSecondaryHref: row.cta_secondary_href,
  };
}

export function toHeroRow(input: HeroInput) {
  return {
    id: 1,
    heading: input.heading,
    subheading: input.subheading,
    role_label: input.roleLabel,
    role_value: input.roleValue,
    base_label: input.baseLabel,
    base_value: input.baseValue,
    status_label: input.statusLabel,
    status_value: input.statusValue,
    cta_primary_label: input.ctaPrimaryLabel,
    cta_primary_href: input.ctaPrimaryHref,
    cta_secondary_label: input.ctaSecondaryLabel,
    cta_secondary_href: input.ctaSecondaryHref,
    updated_at: new Date().toISOString(),
  };
}
