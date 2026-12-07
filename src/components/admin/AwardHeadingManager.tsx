"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateAwardsHeading } from "@/app/admin/(protected)/awards-heading/actions";

export function AwardHeadingManager({ heading }: { heading: string }) {
  const router = useRouter();
  const [value, setValue] = useState(heading);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    setSaved(false);
    try {
      await updateAwardsHeading({ heading: value });
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan heading.");
    } finally {
      setPending(false);
    }
  };

  const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
  const label = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN / JUDUL PENGHARGAAN</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Heading Penghargaan</h1>
        <p className="mt-2 text-sm text-secondary">Judul section Penghargaan di beranda.</p>
      </header>

      <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
        <div>
          <label className={label} htmlFor="heading-awards">Heading &ldquo;Penghargaan&rdquo;</label>
          <input
            id="heading-awards"
            className={field}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            maxLength={200}
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        {saved && !error && <p className="mt-4 text-sm text-accent">Tersimpan.</p>}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover disabled:opacity-60 focus-ring"
          >
            {pending ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
