"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { HeroInput } from "@/lib/hero";
import { updateHero } from "@/app/admin/(protected)/hero/actions";

export function HeroManager({ hero }: { hero: HeroInput }) {
  const router = useRouter();
  const [form, setForm] = useState<HeroInput>(hero);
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
      await updateHero(form);
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan hero.");
    } finally {
      setPending(false);
    }
  };

  const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
  const label = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN / HERO</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Hero</h1>
        <p className="mt-2 text-sm text-secondary">Section pembuka di beranda.</p>
      </header>

      <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="hero-heading">Heading</label>
            <input
              id="hero-heading"
              className={field}
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              required
              maxLength={200}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={label} htmlFor="hero-subheading">Subheading</label>
            <textarea
              id="hero-subheading"
              className={field}
              rows={3}
              value={form.subheading}
              onChange={(e) => setForm({ ...form, subheading: e.target.value })}
              required
              maxLength={400}
            />
          </div>

          {([
            ["roleLabel", "roleValue", "Role"],
            ["baseLabel", "baseValue", "Base"],
            ["statusLabel", "statusValue", "Status"],
          ] as const).map(([labelKey, valueKey, name]) => (
            <div key={valueKey} className="grid grid-cols-2 gap-3 sm:col-span-2">
              <div>
                <label className={label} htmlFor={`hero-${labelKey}`}>Label {name}</label>
                <input
                  id={`hero-${labelKey}`}
                  className={field}
                  value={form[labelKey]}
                  onChange={(e) => setForm({ ...form, [labelKey]: e.target.value })}
                  required
                  maxLength={30}
                />
              </div>
              <div>
                <label className={label} htmlFor={`hero-${valueKey}`}>Nilai {name}</label>
                <input
                  id={`hero-${valueKey}`}
                  className={field}
                  value={form[valueKey]}
                  onChange={(e) => setForm({ ...form, [valueKey]: e.target.value })}
                  required
                  maxLength={80}
                />
              </div>
            </div>
          ))}

          <div>
            <label className={label} htmlFor="hero-cta-primary-label">Label CTA utama</label>
            <input
              id="hero-cta-primary-label"
              className={field}
              value={form.ctaPrimaryLabel}
              onChange={(e) => setForm({ ...form, ctaPrimaryLabel: e.target.value })}
              required
              maxLength={60}
            />
          </div>
          <div>
            <label className={label} htmlFor="hero-cta-primary-href">Link CTA utama</label>
            <input
              id="hero-cta-primary-href"
              className={field}
              value={form.ctaPrimaryHref}
              onChange={(e) => setForm({ ...form, ctaPrimaryHref: e.target.value })}
              required
              maxLength={300}
            />
          </div>
          <div>
            <label className={label} htmlFor="hero-cta-secondary-label">Label CTA kedua</label>
            <input
              id="hero-cta-secondary-label"
              className={field}
              value={form.ctaSecondaryLabel}
              onChange={(e) => setForm({ ...form, ctaSecondaryLabel: e.target.value })}
              required
              maxLength={60}
            />
          </div>
          <div>
            <label className={label} htmlFor="hero-cta-secondary-href">Link CTA kedua</label>
            <input
              id="hero-cta-secondary-href"
              className={field}
              value={form.ctaSecondaryHref}
              onChange={(e) => setForm({ ...form, ctaSecondaryHref: e.target.value })}
              required
              maxLength={300}
            />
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
