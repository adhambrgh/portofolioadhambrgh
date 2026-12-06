"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X, Trophy } from "lucide-react";
import Image from "next/image";
import type { AwardInput } from "@/lib/awards";
import { createAward, deleteAward, updateAward, uploadAwardImage } from "@/app/admin/(protected)/awards/actions";

type Award = ReturnType<typeof import("@/lib/awards").toAward>;

const emptyForm: AwardInput = {
  id: "",
  title: "",
  issuer: "",
  year: new Date().getFullYear(),
  description: null,
  imageUrl: null,
  order: 0,
};

function toForm(award: Award): AwardInput {
  return {
    id: award.id,
    title: award.title,
    issuer: award.issuer,
    year: award.year,
    description: award.description,
    imageUrl: award.imageUrl,
    order: award.order,
  };
}

export function AwardManager({ awards }: { awards: Award[] }) {
  const router = useRouter();
  const [form, setForm] = useState<AwardInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...emptyForm, order: awards.length + 1 });
    setError(null);
  };

  const openEdit = (award: Award) => {
    setEditingId(award.id);
    setForm(toForm(award));
    setError(null);
  };

  const close = () => {
    setForm(null);
    setEditingId(null);
    setError(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form || pending) return;
    setPending(true);
    setError(null);
    try {
      if (editingId) await updateAward(editingId, form);
      else await createAward(form);
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan penghargaan.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (id: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteAward(id);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus penghargaan.");
    } finally {
      setPending(false);
    }
  };

  const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
  const label = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label mb-3">ADMIN / PENGHARGAAN</p>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
            Penghargaan
          </h1>
          <p className="mt-2 text-sm text-secondary">{awards.length} penghargaan</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 focus-ring"
        >
          <Plus size={16} strokeWidth={1.75} /> Tambah penghargaan
        </button>
      </header>

      {error && !form && (
        <p role="alert" className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {form && (
        <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-sans text-sm font-medium text-foreground">
              {editingId ? "Edit penghargaan" : "Penghargaan baru"}
            </h2>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="award-title">Judul</label>
              <input
                id="award-title"
                className={field}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                maxLength={100}
                placeholder="Best Capstone Project"
              />
            </div>

            <div>
              <label className={label} htmlFor="award-issuer">Pemberi</label>
              <input
                id="award-issuer"
                className={field}
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                required
                maxLength={100}
                placeholder="Universitas / Organisasi"
              />
            </div>

            <div>
              <label className={label} htmlFor="award-year">Tahun</label>
              <input
                id="award-year"
                type="number"
                min={1970}
                max={2100}
                className={field}
                value={form.year}
                onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="award-desc">Deskripsi (opsional)</label>
              <textarea
                id="award-desc"
                className={field}
                rows={2}
                value={form.description ?? ""}
                onChange={(e) => setForm({ ...form, description: e.target.value || null })}
                maxLength={300}
                placeholder="Konteks singkat penghargaan ini"
              />
            </div>

            <div>
              <label className={label} htmlFor="award-order">Urutan</label>
              <input
                id="award-order"
                type="number"
                min={0}
                className={field}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="award-image">Gambar / badge (opsional)</label>
              <div className="space-y-3">
                <input
                  id="award-image"
                  className={field}
                  value={form.imageUrl ?? ""}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value || null })}
                  placeholder="https://..."
                />

                {form.imageUrl && (
                  <div className="relative size-32 shrink-0 overflow-hidden border border-border bg-muted/20">
                    <Image
                      src={form.imageUrl}
                      alt="Pratinjau badge penghargaan"
                      fill
                      sizes="128px"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                )}

                <div className="border-t border-border pt-3">
                  <label className={label} htmlFor="award-image-upload">Atau upload dari komputer</label>
                  <input
                    id="award-image-upload"
                    type="file"
                    accept="image/svg+xml,image/png,image/jpeg,image/webp,image/avif,image/gif"
                    className={field}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const fd = new FormData();
                      fd.append("file", file);
                      try {
                        const url = await uploadAwardImage(fd);
                        setForm((prev) => (prev ? { ...prev, imageUrl: url } : prev));
                      } catch (err) {
                        setError(err instanceof Error ? err.message : "Upload gagal.");
                      }
                    }}
                  />
                  <p className="text-[11px] text-muted">
                    Maksimal 4 MB. Format: SVG, PNG, JPG, WEBP, AVIF, GIF. File disimpan ke Supabase Storage.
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

          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={close} className="px-4 py-2 text-sm text-secondary hover:text-foreground focus-ring">
              Batal
            </button>
            <button
              type="submit"
              disabled={pending}
              className="bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover disabled:opacity-60 focus-ring"
            >
              {pending ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-16 px-4 py-3 text-left font-medium text-secondary">Gambar</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Judul</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Pemberi</th>
              <th className="w-20 px-4 py-3 text-left font-medium text-secondary">Tahun</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {awards.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3">
                  {a.imageUrl ? (
                    <div className="relative size-10 overflow-hidden border border-border bg-muted/20">
                      <Image src={a.imageUrl} alt="" fill sizes="40px" className="object-cover" unoptimized />
                    </div>
                  ) : (
                    <span className="inline-flex size-10 items-center justify-center border border-border text-accent">
                      <Trophy size={16} strokeWidth={1.75} />
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 font-medium text-foreground">{a.title}</td>
                <td className="px-4 py-3 text-secondary">{a.issuer}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{a.year}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{a.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(a)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${a.title}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteAwardButton
                      title={a.title}
                      onConfirm={() => remove(a.id)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {awards.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-secondary">
                  Belum ada penghargaan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DeleteAwardButton({
  title,
  onConfirm,
  disabled,
}: {
  title: string;
  onConfirm: () => Promise<void>;
  disabled: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-destructive/10 hover:text-destructive focus-ring"
        aria-label={`Hapus ${title}`}
        aria-expanded={open}
      >
        <Trash2 size={15} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 w-56 border border-border bg-card p-3 text-left shadow-lg">
          <p className="mb-3 text-xs text-secondary">Yakin mau hapus &ldquo;{title}&rdquo;?</p>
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
              disabled={disabled}
              onClick={async () => {
                await onConfirm();
                setOpen(false);
              }}
              className="bg-destructive px-2 py-1 text-xs text-white hover:opacity-90 disabled:opacity-60 focus-ring"
            >
              Hapus
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
