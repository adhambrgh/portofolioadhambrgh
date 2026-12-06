export interface AboutRow {
  id: number;
  heading: string;
  bio: string[];
  interests: string[];
  portrait_url: string | null;
}

export interface AboutInput {
  heading: string;
  bio: string[];
  interests: string[];
  portraitUrl: string | null;
}

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (v.length < 1 || v.length > max) return null;
  return v;
}

function strArray(value: unknown, maxItems: number, maxLen: number): string[] | null {
  if (!Array.isArray(value)) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") return null;
    const v = item.trim();
    if (v.length === 0) continue;
    if (v.length > maxLen) return null;
    out.push(v);
  }
  if (out.length < 1 || out.length > maxItems) return null;
  return out;
}

export function parseAboutInput(raw: unknown): AboutInput | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;

  const heading = str(r.heading, 200);
  const bio = strArray(r.bio, 10, 2000);
  const interests = strArray(r.interests, 20, 200);

  const rawPortrait = typeof r.portraitUrl === "string" ? r.portraitUrl.trim() : "";
  if (rawPortrait.length > 2048) return null;

  if (!heading || !bio || !interests) return null;

  return { heading, bio, interests, portraitUrl: rawPortrait || null };
}

export function toAbout(row: AboutRow) {
  return {
    heading: row.heading,
    bio: row.bio ?? [],
    interests: row.interests ?? [],
    portraitUrl: row.portrait_url,
  };
}

export function toAboutRow(input: AboutInput) {
  return {
    id: 1,
    heading: input.heading,
    bio: input.bio,
    interests: input.interests,
    portrait_url: input.portraitUrl,
    updated_at: new Date().toISOString(),
  };
}
