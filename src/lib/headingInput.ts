export interface HeadingRow {
  key: string;
  heading: string;
}

export interface HeadingInput {
  key: string;
  heading: string;
}

const KEY_REGEX = /^[a-z0-9_]+$/;

export function parseHeadingInput(key: string, raw: unknown): HeadingInput | null {
  if (!raw || typeof raw !== "object") return null;
  if (!KEY_REGEX.test(key) || key.length > 40) return null;
  const r = raw as Record<string, unknown>;

  const heading = typeof r.heading === "string" ? r.heading.trim() : "";
  if (heading.length < 1 || heading.length > 200) return null;

  return { key, heading };
}

export function toHeading(row: HeadingRow) {
  return { key: row.key, heading: row.heading };
}

export function toHeadingRow(input: HeadingInput) {
  return { key: input.key, heading: input.heading };
}
