"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import type { AboutInput } from "@/lib/about";
import { updateAbout, uploadAboutImage } from "@/app/admin/(protected)/about/actions";

export function AboutManager({ about }: { about: AboutInput }) {
  const router = useRouter();
  const [form, setForm] = useState<AboutInput>({
    heading: about.heading,
    bio: about.bio.length ? about.bio : [""],
    interests: about.interests.length ? about.interests : [""],
    portraitUrl: about.portraitUrl,
  });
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
      await updateAbout(form);
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan about.");
    } finally {
      setPending(false);
    }
  };

  const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
  const label = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

  const setItem = (key: "bio" | "interests", index: number, value: string) =>
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].map((v, i) => (i === index ? value : v)),
    }));

  const addItem = (key: "bio" | "interests") =>
    setForm((prev) => ({ ...prev, [key]: [...prev[key], ""] }));

  const removeItem = (key: "bio" | "interests", index: number) =>
    setForm((prev) => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));

  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN / ABOUT</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Tentang</h1>
        <p className="mt-2 text-sm text-secondary">Section About di beranda.</p>
      </header>

      <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
        <div className="space-y-4">
          <div>
            <label className={label} htmlFor="about-heading">Heading</label>
            <input
              id="about-heading"
              className={field}
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              required
              maxLength={200}
            />
          </div>

          <div>
            <label className={label}>Bio (paragraf)</label>
            <div className="space-y-2">
              {form.bio.map((para, i) => (
                <div key={i} className="flex gap-2">
                  <textarea
                    className={field}
                    rows={2}
                    value={para}
                    onChange={(e) => setItem("bio", i, e.target.value)}
                    maxLength={2000}
                    placeholder={`Paragraf ${i + 1}`}
                  />
                  {form.bio.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem("bio", i)}
                      aria-label="Hapus paragraf"
                      className="shrink-0 self-start p-2 text-muted hover:text-destructive focus-ring"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => addItem("bio")}
              className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline focus-ring"
            >
              <Plus size={14} /> Tambah paragraf
            </button>
          </div>

          <div>
            <label className={label}>Development Interests</label>
            <div className="space-y-2">
              {form.interests.map((item, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className={field}
                    value={item}
                    onChange={(e) => setItem("interests", i, e.target.value)}
                    maxLength={200}
                    placeholder={`Minat ${i + 1}`}
                  />
                  {form.interests.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem("interests", i)}
                      aria-label="Hapus minat"
                      className="shrink-0 p-2 text-muted hover:text-destructive focus-ring"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => addItem("interests")}
              className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline focus-ring"
            >
              <Plus size={14} /> Tambah minat
            </button>
          </div>

          <div>
            <label className={label} htmlFor="about-portrait">Foto portrait</label>
            <div className="space-y-3">
              <input
                id="about-portrait"
                className={field}
                value={form.portraitUrl ?? ""}
                onChange={(e) => setForm({ ...form, portraitUrl: e.target.value || null })}
                placeholder="/images/about/portrait.png"
              />

              {form.portraitUrl && (
                <div className="relative h-32 w-32 shrink-0 overflow-hidden border border-border bg-muted/20">
                  <Image
                    src={form.portraitUrl}
                    alt="Pratinjau portrait"
                    fill
                    sizes="128px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}

              <div className="border-t border-border pt-3">
                <label className={label} htmlFor="about-portrait-upload">Atau upload dari komputer</label>
                <input
                  id="about-portrait-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                  className={field}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const fd = new FormData();
                    fd.append("file", file);
                    try {
                      const url = await uploadAboutImage(fd);
                      setForm((prev) => ({ ...prev, portraitUrl: url }));
                    } catch (err) {
                      setError(err instanceof Error ? err.message : "Upload gagal.");
                    }
                  }}
                />
                <p className="text-[11px] text-muted">
                  Maksimal 4 MB. Format: PNG, JPG, WEBP, AVIF, GIF. Disimpan ke Supabase Storage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
        {saved && !error && (
          <p className="mt-4 text-sm text-accent">Tersimpan.</p>
        )}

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
