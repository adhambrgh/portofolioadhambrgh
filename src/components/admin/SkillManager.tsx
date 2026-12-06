"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import type { SkillInput } from "@/lib/skills";
import { createSkill, deleteSkill, updateSkill } from "@/app/admin/(protected)/skills/actions";

type Skill = ReturnType<typeof import("@/lib/skills").toSkill>;

const emptyForm: SkillInput = {
  id: "",
  name: "",
  skills: [],
  barValue: 50,
  color: "#5E6D8E",
  order: 0,
};

function toForm(skill: Skill): SkillInput {
  return {
    id: skill.id,
    name: skill.name,
    skills: skill.skills,
    barValue: skill.barValue,
    color: skill.color,
    order: skill.order,
  };
}

export function SkillManager({ skills }: { skills: Skill[] }) {
  const router = useRouter();
  const [form, setForm] = useState<SkillInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...emptyForm, order: skills.length + 1 });
    setError(null);
  };

  const openEdit = (skill: Skill) => {
    setEditingId(skill.id);
    setForm(toForm(skill));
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
      if (editingId) await updateSkill(editingId, form);
      else await createSkill(form);
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan keahlian.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (id: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteSkill(id);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus keahlian.");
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
          <p className="section-label mb-3">ADMIN / KEAHLIAN</p>
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Keahlian</h1>
          <p className="mt-2 text-sm text-secondary">
            {skills.length} kategori. Mengisi skill bar &amp; Technology Focus di About.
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
              {editingId ? "Edit kategori" : "Kategori baru"}
            </h2>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="skill-name">Nama kategori</label>
              <input
                id="skill-name"
                className={field}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={100}
                placeholder="Frontend Development"
              />
            </div>

            <div className="sm:col-span-2">
              <label className={label} htmlFor="skill-tags">Teknologi (satu per baris)</label>
              <textarea
                id="skill-tags"
                className={field}
                rows={4}
                value={form.skills.join("\n")}
                onChange={(e) =>
                  setForm({ ...form, skills: e.target.value.split("\n") })
                }
                placeholder={"React\nNext.js\nTypeScript"}
              />
            </div>

            <div>
              <label className={label} htmlFor="skill-bar">Nilai skill bar (%)</label>
              <input
                id="skill-bar"
                type="number"
                min={0}
                max={100}
                className={field}
                value={form.barValue}
                onChange={(e) => setForm({ ...form, barValue: Number(e.target.value) })}
                required
              />
            </div>

            <div>
              <label className={label} htmlFor="skill-color">Warna bar</label>
              <div className="flex gap-2">
                <input
                  id="skill-color"
                  type="color"
                  className="h-10 w-12 border border-border bg-background"
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                />
                <input
                  className={field}
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                  maxLength={7}
                  placeholder="#5E6D8E"
                />
              </div>
            </div>

            <div>
              <label className={label} htmlFor="skill-order">Urutan</label>
              <input
                id="skill-order"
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
              <th className="px-4 py-3 text-left font-medium text-secondary">Kategori</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Teknologi</th>
              <th className="w-20 px-4 py-3 text-left font-medium text-secondary">Bar</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {skills.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
                <td className="px-4 py-3 text-secondary">{s.skills.length} tag</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{s.barValue}%</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{s.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(s)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${s.name}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteSkillButton
                      name={s.name}
                      onConfirm={() => remove(s.id)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {skills.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-secondary">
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

function DeleteSkillButton({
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
