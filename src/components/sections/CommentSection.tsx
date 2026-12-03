"use client";

import { useEffect, useState } from "react";
import { Heart, Reply } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { CommentRow } from "@/lib/comments";

const initials = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

/** Response bisa kosong saat API crash; jangan sampai throw SyntaxError. */
async function readJson(res: Response): Promise<Record<string, unknown>> {
  const body = await res.text();
  if (!body) return {};
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

export function CommentSection() {
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [replyTo, setReplyTo] = useState<CommentRow | null>(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch("/api/comments")
      .then(readJson)
      .then((d) => {
        if (Array.isArray(d)) setComments(d as CommentRow[]);
        else setError(typeof d.error === "string" ? d.error : "Gagal memuat komentar.");
      })
      .catch(() => setError("Gagal memuat komentar."));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim() || sending) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, text, parent_id: replyTo?.id ?? null }),
      });
      const data = await readJson(res);
      if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : "Gagal mengirim.");
      setComments((prev) => [data as unknown as CommentRow, ...prev]);
      setText("");
      setReplyTo(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengirim.");
    } finally {
      setSending(false);
    }
  };

  const handleLike = async (id: string) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c)));
    const res = await fetch(`/api/comments/${id}/like`, { method: "POST" });
    if (!res.ok) {
      setComments((prev) => prev.map((c) => (c.id === id ? { ...c, likes: c.likes - 1 } : c)));
    }
  };

  const renderItem = (c: CommentRow, isReply = false) => (
    <div key={c.id}>
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent font-sans font-semibold text-[11px]">
          {initials(c.author)}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <span className="font-sans font-medium text-sm text-foreground leading-tight">{c.author}</span>
            <span className="text-xs text-muted">{formatDate(c.created_at)}</span>
          </div>
          <p className="text-sm text-secondary leading-relaxed break-words">{c.text}</p>
          <div className="mt-1 flex items-center gap-4 text-xs text-muted">
            <button
              onClick={() => handleLike(c.id)}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors focus-ring"
              aria-label={`Sukai komentar ${c.author}`}
            >
              <Heart size={13} /> {c.likes}
            </button>
            {!isReply && (
              <button
                onClick={() => setReplyTo(c)}
                className="inline-flex items-center gap-1 hover:text-foreground transition-colors focus-ring"
              >
                <Reply size={13} /> Balas
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const roots = comments.filter((c) => !c.parent_id);
  const repliesOf = (id: string) =>
    comments.filter((c) => c.parent_id === id).sort((a, b) => a.created_at.localeCompare(b.created_at));

  return (
    <section id="comments" className="section-padding bg-background" aria-labelledby="comments-heading">
      <div className="container-wide">
        <SectionHeader
          label="KOMENTAR"
          id="comments"
          heading="Sampaikan komentarmu."
          subheading="Tinggalkan pendapat atau saran tentang karya ini."
        />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <form onSubmit={handleSubmit} className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-busy={sending}>
            {replyTo && (
              <p className="flex items-center justify-between gap-4 border border-border bg-card px-4 py-3 text-xs text-muted">
                <span>
                  Membalas <span className="text-foreground font-medium">{replyTo.author}</span>
                </span>
                <button type="button" onClick={() => setReplyTo(null)} className="underline focus-ring">
                  Batal
                </button>
              </p>
            )}
            <div className="space-y-2">
              <label htmlFor="comment-author" className="block text-xs font-medium uppercase tracking-wider text-muted">
                Nama
              </label>
              <input
                id="comment-author"
                required
                maxLength={40}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nama Anda"
                className="w-full px-4 py-3 bg-card border border-border rounded-none focus:ring-0 outline-none text-sm text-foreground placeholder:text-muted/60 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="comment-text" className="block text-xs font-medium uppercase tracking-wider text-muted">
                Komentar
              </label>
              <textarea
                id="comment-text"
                required
                maxLength={1000}
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                placeholder="Tulis komentar Anda..."
                className="w-full px-4 py-3 bg-card border border-border rounded-none focus:ring-0 outline-none text-sm text-foreground placeholder:text-muted/60 transition-colors resize-y"
              />
              <p className="text-right text-[11px] text-muted/70">{text.length}/1000</p>
            </div>

            {error && (
              <p role="alert" className="text-sm text-accent">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-foreground bg-background border border-border hover:bg-foreground hover:text-background transition-colors focus-ring rounded-none active:opacity-90 disabled:opacity-50"
            >
              {sending ? "Mengirim..." : "Kirim"}
            </button>
          </form>

          <div className="border border-border bg-card px-6 py-6 sm:px-8" role="list" aria-label="Daftar komentar">
            <div className="mb-6 flex items-baseline justify-between border-b border-border pb-4">
              <h3 className="font-sans text-sm font-medium text-foreground">Diskusi</h3>
              <span className="text-xs text-muted">{comments.length} komentar</span>
            </div>

            {roots.map((c) => (
              <div key={c.id} className="border-b border-border py-6 first:pt-0 last:border-b-0 last:pb-0" role="listitem">
                {renderItem(c)}
                {repliesOf(c.id).length > 0 && (
                  <div className="mt-4 space-y-4 border-l-2 border-border/70 pl-4 sm:pl-5">
                    {repliesOf(c.id).map((r) => renderItem(r, true))}
                  </div>
                )}
              </div>
            ))}

            {comments.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-accent/10 text-accent font-sans text-sm">
                  —
                </span>
                <p className="text-sm text-muted">Belum ada komentar.</p>
                <p className="mt-1 text-xs text-muted/70">Jadilah yang pertama memberi saran.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
