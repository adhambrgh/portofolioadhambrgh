"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X, Palette } from "lucide-react";
import type { CategoryInput } from "@/lib/categories";
import { createCategory, deleteCategory, updateCategory } from "@/app/admin/(protected)/categories/actions";

const emptyForm: CategoryInput = {
  slug: "",
  name: "",
  description: null,
  color: "#7886A8",
  order: 0,
};

function toForm(cat: ReturnType<typeof import("@/lib/categories").toCategory>): CategoryInput {
  return {
    slug: cat.slug,
    name: cat.name,
    description: cat.description,
    color: cat.color,
    order: cat.order,
  };
}

export function CategoryManager({ categories }: { categories: ReturnType<typeof import("@/lib/categories").toCategory>[] }) {
  const router = useRouter();
  const [form, setForm] = useState<CategoryInput | null>(null);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNew = () => {
    setEditingSlug(null);
    setForm({ ...emptyForm, order: categories.length + 1 });
    setError(null);
  };

  const openEdit = (cat: ReturnType<typeof import("@/lib/categories").toCategory>) => {
    setEditingSlug(cat.slug);
    setForm(toForm(cat));
    setError(null);
  };

  const close = () => {
    setForm(null);
    setEditingSlug(null);
    setError(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form || pending) return;
    setPending(true);
    setError(null);
    try {
      if (editingSlug) await updateCategory(editingSlug, form);
      else await createCategory(form);
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kategori.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (slug: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteCategory(slug);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus kategori.");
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
          <p className="section-label mb-3">ADMIN / KATEGORI</p>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
            Kategori Proyek
          </h1>
          <p className="mt-2 text-sm text-secondary">
            {categories.length} kategori
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 focus-ring"
        >
          <Plus size={16} strokeWidth={1.75} /> Tambah kategori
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
              {editingSlug ? "Edit kategori" : "Kategori baru"}
            </h2>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="cat-slug">Slug (ID)</label>
              <input
                id="cat-slug"
                className={field}
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase() })}
                required
                maxLength={30}
                placeholder="web, mobile, fullstack"
              />
              <p className="mt-1 text-[11px] text-muted">Huruf kecil, angka, tanda hubung saja.</p>
            </div>

            <div>
              <label className={label} htmlFor="cat-name">Nama tampilan</label>
              <input
                id="cat-name"
                className={field}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={50}
                placeholder="Web, Mobile, Full Stack"
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="cat-desc">Deskripsi (opsional)</label>
              <textarea
                id="cat-desc"
                className={field}
                rows={2}
                value={form.description ?? ""}
                onChange={(e) => setForm({ ...form, description: e.target.value || null })}
                maxLength={200}
                placeholder="Deskripsi singkat kategori ini"
              />
            </div>

            <div>
              <label className={label} htmlFor="cat-color">Warna badge</label>
              <div className="flex items-center gap-3">
                <input
                  id="cat-color"
                  type="color"
                  className="size-10 cursor-pointer border border-border bg-background rounded"
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                />
                <input
                  type="text"
                  className={field}
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  placeholder="#7886A8"
                  maxLength={7}
                />
              </div>
            </div>

            <div>
              <label className={label} htmlFor="cat-order">Urutan</label>
              <input
                id="cat-order"
                type="number"
                min={0}
                className={field}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                required
              />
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
              <th className="w-12 px-4 py-3 text-left font-medium text-secondary">#</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Warna</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Slug</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Nama</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Deskripsi</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map((c) => (
              <tr key={c.slug}>
                <td className="px-4 py-3 tabular-nums text-muted">{c.order}</td>
                <td className="px-4 py-3">
                  <span
                    className="inline-flex size-8 items-center justify-center rounded"
                    style={{ backgroundColor: c.color }}
                  />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-secondary">{c.slug}</td>
                <td className="px-4 py-3 font-medium text-foreground">{c.name}</td>
                <td className="px-4 py-3 text-secondary line-clamp-1">{c.description ?? "—"}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{c.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${c.name}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteCategoryButton
                      name={c.name}
                      onConfirm={() => remove(c.slug)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-secondary">
                  Belum ada kategori.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DeleteCategoryButton({
  name,
  onConfirm,
  disabled,
}: {
  name: string;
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
        aria-label={`Hapus ${name}`}
        aria-expanded={open}
      >
        <Trash2 size={15} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 w-56 border border-border bg-card p-3 text-left shadow-lg">
          <p className="mb-3 text-xs text-secondary">Yakin mau hapus &ldquo;{name}&rdquo;?</p>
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
