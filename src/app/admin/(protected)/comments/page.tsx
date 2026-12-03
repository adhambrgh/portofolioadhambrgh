import { Suspense } from "react";
import { Trash2, MessageSquare, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { getServerSupabase } from "@/lib/supabase/server";

interface CommentRow {
  id: string;
  author: string;
  text: string;
  created_at: string | null;
  parent_id: string | null;
  likes: number;
}

export default async function AdminCommentsPage() {
  const supabase = getServerSupabase();

  const { data: comments, error } = await supabase
    .from("comments")
    .select("id, author, text, created_at, parent_id, likes")
    .order("created_at", { ascending: false });

  if (error) {
    return <div className="text-destructive">Gagal memuat: {error.message}</div>;
  }

  const roots = (comments || []).filter((c) => !c.parent_id);
  const repliesByParent = (comments || []).reduce((acc, c) => {
    if (c.parent_id) {
      acc[c.parent_id] = acc[c.parent_id] || [];
      acc[c.parent_id].push(c);
    }
    return acc;
  }, {} as Record<string, CommentRow[]>);

  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN / KOMENTAR</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
          Moderasi Komentar
        </h1>
        <p className="mt-2 text-sm text-secondary">
          {comments?.length ?? 0} total · {roots.length} induk
        </p>
      </header>

      <div className="overflow-x-auto border border-border">
        <table className="w-full text-sm" role="table">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-3 font-medium text-secondary">Komentar</th>
              <th className="text-left px-4 py-3 font-medium text-secondary w-32">Penulis</th>
              <th className="text-left px-4 py-3 font-medium text-secondary w-40">Tanggal</th>
              <th className="text-left px-4 py-3 font-medium text-secondary w-24">Like</th>
              <th className="text-right px-4 py-3 font-medium text-secondary w-32">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {roots.map((c) => (
              <CommentRow key={c.id} comment={c} replies={repliesByParent[c.id] || []} />
            ))}
            {roots.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-secondary">
                  Belum ada komentar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CommentRow({
  comment,
  replies,
  depth = 0,
}: {
  comment: CommentRow;
  replies: CommentRow[];
  depth?: number;
}) {
  const repliesHtml = replies.length > 0 ? (
    <Suspense fallback={null}>
      <tbody>
        {replies.map((r) => (
          <CommentRow key={r.id} comment={r} replies={[]} depth={depth + 1} />
        ))}
      </tbody>
    </Suspense>
  ) : null;

  return (
    <>
      <tr className={depth > 0 ? "bg-muted/30" : ""}>
        <td className="px-4 py-3">
          <div
            className={`max-w-md break-words ${depth > 0 ? "pl-8 border-l-2 border-border/70" : ""}`}
          >
            <p className="text-foreground leading-relaxed">{comment.text}</p>
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            <span
              className="flex size-7 items-center justify-center rounded-full bg-accent/10 text-accent font-sans font-semibold text-[11px]"
            >
              {comment.author.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
            </span>
            <span className="font-medium text-foreground">{comment.author}</span>
          </div>
        </td>
        <td className="px-4 py-3 text-secondary">
          {comment.created_at
            ? format(new Date(comment.created_at), "dd MMM yyyy HH:mm")
            : "—"}
        </td>
        <td className="px-4 py-3">
          <span className="inline-flex items-center gap-1 text-muted">
            <MessageSquare size={13} /> {comment.likes}
          </span>
        </td>
        <td className="px-4 py-3 text-right">
          <DeleteButton commentId={comment.id} />
        </td>
      </tr>
      {repliesHtml}
    </>
  );
}

function DeleteButton({ commentId }: { commentId: string }) {
  return (
    <form action={async () => {
      "use server";
      const supabase = getServerSupabase();
      await supabase.from("comments").delete().eq("id", commentId);
    }}>
      <button
        type="submit"
        className="inline-flex items-center justify-center size-8 text-muted hover:text-destructive hover:bg-destructive/10 rounded transition-colors focus-ring"
        aria-label="Hapus komentar"
      >
        <Trash2 size={16} strokeWidth={1.75} />
      </button>
    </form>
  );
}
