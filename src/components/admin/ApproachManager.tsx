"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { ALLOWED_ICONS, type ApproachInput } from "@/lib/approachInput";
import {
  createApproachStep,
  deleteApproachStep,
  updateApproachStep,
  updateApproachHeading,
} from "@/app/admin/(protected)/approach/actions";

type Approach = ReturnType<typeof import("@/lib/approachInput").toApproach>;

const emptyForm: ApproachInput = {
  id: "",
  icon: "search",
  title: "",
  description: "",
  order: 0,
};

function toForm(step: Approach): ApproachInput {
  return {
    id: step.id,
    icon: step.icon,
    title: step.title,
    description: step.description,
    order: step.order,
  };
}

export function ApproachManager({ heading, steps }: { heading: string; steps: Approach[] }) {
  return (
    <div className="space-y-10">
      <header>
        <p className="section-label mb-3">ADMIN / PENDEKATAN</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Pendekatan</h1>
        <p className="mt-2 text-sm text-secondary">{steps.length} langkah</p>
      </header>

      <ApproachHeadingForm heading={heading} />
      <ApproachStepsSection steps={steps} />
    </div>
  );
}

function ApproachHeadingForm({ heading }: { heading: string }) {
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
      await updateApproachHeading({ heading: value });
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan judul.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
      <div>
        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted" htmlFor="approach-heading">
          Judul section
        </label>
        <input
          id="approach-heading"
          className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring"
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
  );
}

function ApproachStepsSection({ steps }: { steps: Approach[] }) {
  const router = useRouter();
  const [form, setForm] = useState<ApproachInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...emptyForm, order: steps.length + 1 });
    setError(null);
  };

  const openEdit = (step: Approach) => {
    setEditingId(step.id);
    setForm(toForm(step));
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
      if (editingId) await updateApproachStep(editingId, form);
      else await createApproachStep(form);
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan langkah.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (id: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteApproachStep(id);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus langkah.");
    } finally {
      setPending(false);
    }
  };

  const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
  const label = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-sans text-lg font-semibold text-foreground">Langkah</h2>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 focus-ring"
        >
          <Plus size={16} strokeWidth={1.75} /> Tambah langkah
        </button>
      </div>

      {error && !form && (
        <p role="alert" className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {form && (
        <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-sans text-sm font-medium text-foreground">
              {editingId ? "Edit langkah" : "Langkah baru"}
            </h2>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="approach-title">Judul</label>
              <input
                id="approach-title"
                className={field}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
                maxLength={100}
                placeholder="Discover"
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="approach-desc">Deskripsi</label>
              <textarea
                id="approach-desc"
                className={field}
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                maxLength={300}
                placeholder="Understand goals, constraints, and the real problem."
              />
            </div>

            <div>
              <label className={label} htmlFor="approach-icon">Ikon</label>
              <select
                id="approach-icon"
                className={field}
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
              >
                {ALLOWED_ICONS.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={label} htmlFor="approach-order">Urutan</label>
              <input
                id="approach-order"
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
              <th className="w-16 px-4 py-3 text-left font-medium text-secondary">No</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Judul</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Deskripsi</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Ikon</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {steps.map((step, index) => (
              <tr key={step.id}>
                <td className="px-4 py-3 tabular-nums text-secondary">{String(index + 1).padStart(2, "0")}</td>
                <td className="px-4 py-3 font-medium text-foreground">{step.title}</td>
                <td className="px-4 py-3 text-secondary">{step.description}</td>
                <td className="px-4 py-3 text-secondary">{step.icon}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{step.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(step)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${step.title}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteStepButton
                      title={step.title}
                      onConfirm={() => remove(step.id)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {steps.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-secondary">
                  Belum ada langkah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DeleteStepButton({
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
