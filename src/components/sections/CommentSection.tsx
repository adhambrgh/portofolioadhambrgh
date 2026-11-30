"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
}

export function CommentSection() {
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    const comment: Comment = {
      id: crypto.randomUUID(),
      author: author.trim(),
      text: text.trim(),
      date: new Date().toISOString(),
    };
    setComments((prev) => [comment, ...prev]);
    setAuthor("");
    setText("");
  };

  const initials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <section
      id="comments"
      className="section-padding bg-background"
      aria-labelledby="comments-heading"
    >
      <div className="container-wide">
        <SectionHeader
          label="KOMENTAR"
          id="comments"
          heading="Sampaikan komentarmu."
          subheading="Tinggalkan pendapat atau saran tentang karya ini."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="comment-author" className="block text-xs font-medium uppercase tracking-wider text-muted">
                Nama
              </label>
              <input
                id="comment-author"
                autoFocus
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nama Anda"
                className="w-full px-5 py-4 bg-card border border-border rounded-none focus:ring-0 outline-none text-foreground placeholder:text-muted/60 transition-colors"
                aria-label="Nama Anda"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="comment-text" className="block text-xs font-medium uppercase tracking-wider text-muted">
                Komentar
              </label>
              <textarea
                id="comment-text"
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                placeholder="Tulis komentar Anda..."
                className="w-full px-5 py-4 bg-card border border-border rounded-none focus:ring-0 outline-none text-foreground placeholder:text-muted/60 transition-colors"
                aria-label="Komentar Anda"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-foreground bg-background border border-border hover:bg-foreground hover:text-background transition-colors focus-ring rounded-none active:opacity-90"
            >
              Kirim
            </button>
          </form>

          <div className="space-y-8" role="list" aria-label="Daftar komentar">
            {comments.map((comment) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-3 border-b border-border pb-8 first:pt-0"
                role="listitem"
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent font-sans font-semibold text-xs">
                    {initials(comment.author)}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-sans font-medium text-sm text-foreground leading-tight">
                      {comment.author}
                    </span>
                    <span className="text-xs text-muted">
                      {new Date(comment.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                  </div>
                </div>
                <p className="text-secondary leading-relaxed">{comment.text}</p>
              </motion.div>
            ))}
            {comments.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="inline-flex size-16 items-center justify-center rounded-full bg-accent/10 text-accent mb-4 font-sans font-medium text-sm">
                  —
                </span>
                <p className="text-lg text-muted">Belum ada komentar.</p>
                <p className="mt-2 text-sm text-muted/70">Jadilah yang pertama memberi saran.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
