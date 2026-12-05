"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import type { Project } from "@/types";
import { createProject, deleteProject, updateProject, uploadProjectImage } from "@/app/admin/(protected)/projects/actions";
import { formatProjectCategory } from "@/lib/utils";

const CATEGORIES: Project["category"][] = ["web", "mobile", "fullstack", "experiment"];

interface FormState {
  id: string;
  name: string;
  description: string;
  category: Project["category"];
  techStack: string;
  repoUrl: string;
  liveUrl: string;
  image: string;
  featured: boolean;
  order: string;
}

const emptyForm: FormState = {
  id: "",
  name: "",
  description: "",
  category: "web",
  techStack: "",
  repoUrl: "",
  liveUrl: "",
  image: "",
  featured: false,
  order: "0",
};

function toForm(project: Project): FormState {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    category: project.category,
    techStack: project.techStack.join(", "),
    repoUrl: project.repoUrl,
    liveUrl: project.liveUrl ?? "",
    image: project.image ?? "",
    featured: project.featured,
    order: String(project.order),
  };
}

function toPayload(form: FormState) {
  return {
    id: form.id,
    name: form.name,
    description: form.description,
    category: form.category,
    techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean),
    repoUrl: form.repoUrl,
    liveUrl: form.liveUrl,
    image: form.image,
    featured: form.featured,
    order: Number(form.order),
  };
}

const PAGE_SIZE = 8;

export function ProjectManager({ projects, images }: { projects: Project[]; images: string[] }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  // Clamp supaya halaman tetap valid setelah proyek dihapus.
  const pageCount = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const start = currentPage * PAGE_SIZE;
  const visible = projects.slice(start, start + PAGE_SIZE);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...emptyForm, order: String(projects.length + 1) });
    setError(null);
  };

  const openEdit = (project: Project) => {
    setEditingId(project.id);
    setForm(toForm(project));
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
      if (editingId) await updateProject(editingId, toPayload(form));
      else await createProject(toPayload(form));
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan proyek.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (id: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteProject(id);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus proyek.");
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
          <p className="section-label mb-3">ADMIN / KONTEN</p>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
            Proyek
          </h1>
          <p className="mt-2 text-sm text-secondary">
            {projects.length} proyek · {projects.filter((p) => p.featured).length} unggulan
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 focus-ring"
        >
          <Plus size={16} strokeWidth={1.75} /> Tambah proyek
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
              {editingId ? "Edit proyek" : "Proyek baru"}
            </h2>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="project-name">Nama</label>
              <input
                id="project-name"
                className={field}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={100}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="project-description">Deskripsi</label>
              <textarea
                id="project-description"
                className={field}
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                maxLength={500}
              />
            </div>

            <div>
              <label className={label} htmlFor="project-category">Kategori</label>
              <select
                id="project-category"
                className={field}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as Project["category"] })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{formatProjectCategory(c)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={label} htmlFor="project-order">Urutan</label>
              <input
                id="project-order"
                type="number"
                min={0}
                className={field}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="project-tech">Tech stack (pisah dengan koma)</label>
              <input
                id="project-tech"
                className={field}
                value={form.techStack}
                onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                placeholder="Next.js, TypeScript, Tailwind CSS"
              />
            </div>

            <div>
              <label className={label} htmlFor="project-repo">Repo URL</label>
              <input
                id="project-repo"
                type="url"
                className={field}
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                required
                placeholder="https://github.com/..."
              />
            </div>

            <div>
              <label className={label} htmlFor="project-live">Live URL (opsional)</label>
              <input
                id="project-live"
                type="url"
                className={field}
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="project-image">Gambar (opsional)</label>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <select
                    id="project-image"
                    className={field}
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                  >
                    <option value="">— Pilih dari folder publik —</option>
                    {images.map((src) => (
                      <option key={src} value={src}>
                        {src.replace("/images/projects/", "")}
                      </option>
                    ))}
                    {form.image && !images.includes(form.image) && (
                      <option value={form.image}>{form.image}</option>
                    )}
                  </select>
                  {form.image && (
                    <div className="relative size-16 shrink-0 overflow-hidden border border-border bg-muted/20">
                      <Image
                        src={form.image}
                        alt="Pratinjau gambar proyek"
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="border-t border-border pt-3">
                  <label className={label} htmlFor="project-image-upload">Atau upload dari komputer</label>
                  <input
                    id="project-image-upload"
                    type="file"
                    accept="image/svg+xml,image/png,image/jpeg,image/webp,image/avif,image/gif"
                    className={field}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const fd = new FormData();
                      fd.append("file", file);
                      try {
                        const url = await uploadProjectImage(fd);
                        setForm({ ...form, image: url });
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

            <label className="flex items-center gap-2 text-sm text-foreground sm:col-span-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="size-4 accent-accent"
              />
              Tampilkan sebagai proyek unggulan di beranda
            </label>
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
              <th className="px-4 py-3 text-left font-medium text-secondary">Nama</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Kategori</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Unggulan</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Dilihat</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 tabular-nums text-muted">{String(p.order).padStart(2, "0")}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{p.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{p.description}</p>
                </td>
                <td className="px-4 py-3 text-secondary">{formatProjectCategory(p.category)}</td>
                <td className="px-4 py-3">
                  {p.featured ? (
                    <span className="inline-flex bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">Ya</span>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td className="px-4 py-3 tabular-nums text-secondary">{(p.views ?? 0).toLocaleString()}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{p.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteProjectButton
                      name={p.name}
                      onConfirm={() => remove(p.id)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-secondary">
                  Belum ada proyek.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {projects.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-secondary">
          <p>
            Menampilkan {start + 1}–{Math.min(start + PAGE_SIZE, projects.length)} dari {projects.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 0}
              className="border border-border px-3 py-1.5 hover:bg-card-hover disabled:opacity-40 focus-ring"
            >
              Sebelumnya
            </button>
            <span className="tabular-nums text-muted">
              {currentPage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage >= pageCount - 1}
              className="border border-border px-3 py-1.5 hover:bg-card-hover disabled:opacity-40 focus-ring"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DeleteProjectButton({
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
