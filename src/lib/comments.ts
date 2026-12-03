export interface CommentRow {
  id: string;
  author: string;
  text: string;
  created_at: string;
  parent_id: string | null;
  likes: number;
}

export type CommentInput = { author: string; text: string; parent_id?: string | null };

/** Potong dan validasi input komentar. Return null kalau tidak valid. */
export function parseCommentInput(raw: unknown): CommentInput | null {
  if (!raw || typeof raw !== "object") return null;
  const { author, text, parent_id } = raw as Record<string, unknown>;
  if (typeof author !== "string" || typeof text !== "string") return null;
  const a = author.trim();
  const t = text.trim();
  if (a.length < 1 || a.length > 40 || t.length < 1 || t.length > 1000) return null;
  if (parent_id != null && typeof parent_id !== "string") return null;
  return { author: a, text: t, parent_id: parent_id ?? null };
}
