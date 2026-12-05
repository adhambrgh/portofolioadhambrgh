"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { deleteComment } from "@/app/admin/(protected)/comments/actions";

export function DeleteCommentButton({ commentId }: { commentId: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-8 items-center justify-center rounded text-muted transition-colors hover:bg-destructive/10 hover:text-destructive focus-ring"
        aria-label="Hapus komentar"
        aria-expanded={open}
      >
        <Trash2 size={16} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 w-56 border border-border bg-card p-3 text-left shadow-lg">
          <p className="mb-3 text-xs text-secondary">Yakin mau hapus komentar ini?</p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-2 py-1 text-xs text-secondary hover:text-foreground focus-ring"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={async () => {
                await deleteComment(commentId);
                router.refresh();
              }}
              className="bg-destructive px-2 py-1 text-xs text-white hover:opacity-90 focus-ring"
            >
              Hapus
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
