"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { CONTACT_ICONS, type ContactInput, type ContactLinkInput } from "@/lib/contactInput";
import {
  updateContact,
  createContactLink,
  updateContactLink,
  deleteContactLink,
} from "@/app/admin/(protected)/contact/actions";

type ContactLink = ReturnType<typeof import("@/lib/contactInput").toContactLink>;

const emptyLink: ContactLinkInput = {
  id: "",
  icon: "globe",
  label: "",
  href: "",
  description: "",
  order: 0,
};

function toLinkForm(link: ContactLink): ContactLinkInput {
  return {
    id: link.id,
    icon: link.icon,
    label: link.label,
    href: link.href,
    description: link.description,
    order: link.order,
  };
}

const field = "w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus-ring";
const labelCls = "mb-1 block text-xs font-medium uppercase tracking-wider text-muted";

export function ContactManager({
  contact,
  links,
}: {
  contact: ContactInput;
  links: ContactLink[];
}) {
  return (
    <div className="space-y-12">
      <header>
        <p className="section-label mb-3">ADMIN / KONTAK</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">Kontak</h1>
        <p className="mt-2 text-sm text-secondary">Section kontak di beranda.</p>
      </header>

      <ContactTextForm contact={contact} />
      <ContactLinkList links={links} />
    </div>
  );
}

function ContactTextForm({ contact }: { contact: ContactInput }) {
  const router = useRouter();
  const [form, setForm] = useState<ContactInput>(contact);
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
      await updateContact(form);
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan kontak.");
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="space-y-4">
      <h2 className="font-sans text-lg font-semibold text-foreground">Teks</h2>
      <form onSubmit={submit} className="border border-border bg-card p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="contact-heading">Heading</label>
            <input
              id="contact-heading"
              className={field}
              value={form.heading}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              required
              maxLength={200}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="contact-subheading">Subheading</label>
            <textarea
              id="contact-subheading"
              className={field}
              rows={3}
              value={form.subheading}
              onChange={(e) => setForm({ ...form, subheading: e.target.value })}
              required
              maxLength={500}
            />
          </div>

          <div>
            <label className={labelCls} htmlFor="contact-cta-label">Label CTA</label>
            <input
              id="contact-cta-label"
              className={field}
              value={form.ctaLabel}
              onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
              required
              maxLength={80}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="contact-cta-href">Link CTA</label>
            <input
              id="contact-cta-href"
              className={field}
              value={form.ctaHref}
              onChange={(e) => setForm({ ...form, ctaHref: e.target.value })}
              required
              maxLength={300}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="contact-response">Catatan respons</label>
            <input
              id="contact-response"
              className={field}
              value={form.responseNote}
              onChange={(e) => setForm({ ...form, responseNote: e.target.value })}
              required
              maxLength={200}
            />
          </div>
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
    </section>
  );
}

function ContactLinkList({ links }: { links: ContactLink[] }) {
  const router = useRouter();
  const [form, setForm] = useState<ContactLinkInput | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm({ ...emptyLink, order: links.length + 1 });
    setError(null);
  };

  const openEdit = (link: ContactLink) => {
    setEditingId(link.id);
    setForm(toLinkForm(link));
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
      if (editingId) await updateContactLink(editingId, form);
      else await createContactLink(form);
      close();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan link.");
    } finally {
      setPending(false);
    }
  };

  const remove = async (id: string) => {
    setPending(true);
    setError(null);
    try {
      await deleteContactLink(id);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus link.");
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-sans text-lg font-semibold text-foreground">Daftar kontak</h2>
          <p className="mt-1 text-sm text-secondary">{links.length} link</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:opacity-90 focus-ring"
        >
          <Plus size={16} strokeWidth={1.75} /> Tambah link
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
            <h3 className="font-sans text-sm font-medium text-foreground">
              {editingId ? "Edit link" : "Link baru"}
            </h3>
            <button type="button" onClick={close} aria-label="Tutup form" className="text-muted hover:text-foreground focus-ring">
              <X size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="link-label">Label</label>
              <input
                id="link-label"
                className={field}
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
                required
                maxLength={80}
                placeholder="Email"
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="link-icon">Ikon</label>
              <select
                id="link-icon"
                className={field}
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
              >
                {CONTACT_ICONS.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="link-href">Link</label>
              <input
                id="link-href"
                className={field}
                value={form.href}
                onChange={(e) => setForm({ ...form, href: e.target.value })}
                required
                maxLength={300}
                placeholder="https://... atau mailto:..."
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="link-desc">Deskripsi</label>
              <input
                id="link-desc"
                className={field}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                maxLength={160}
                placeholder="Best for project inquiries"
              />
            </div>

            <div>
              <label className={labelCls} htmlFor="link-order">Urutan</label>
              <input
                id="link-order"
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
              <th className="px-4 py-3 text-left font-medium text-secondary">Label</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Link</th>
              <th className="px-4 py-3 text-left font-medium text-secondary">Deskripsi</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Ikon</th>
              <th className="w-24 px-4 py-3 text-left font-medium text-secondary">Urutan</th>
              <th className="w-28 px-4 py-3 text-right font-medium text-secondary">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {links.map((link, index) => (
              <tr key={link.id}>
                <td className="px-4 py-3 tabular-nums text-secondary">{String(index + 1).padStart(2, "0")}</td>
                <td className="px-4 py-3 font-medium text-foreground">{link.label}</td>
                <td className="max-w-[16rem] truncate px-4 py-3 text-secondary">{link.href}</td>
                <td className="px-4 py-3 text-secondary">{link.description}</td>
                <td className="px-4 py-3 text-secondary">{link.icon}</td>
                <td className="px-4 py-3 tabular-nums text-secondary">{link.order}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(link)}
                      className="inline-flex size-8 items-center justify-center rounded text-muted hover:bg-accent/10 hover:text-accent focus-ring"
                      aria-label={`Edit ${link.label}`}
                    >
                      <Pencil size={15} strokeWidth={1.75} />
                    </button>
                    <DeleteLinkButton
                      label={link.label}
                      onConfirm={() => remove(link.id)}
                      disabled={pending}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {links.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-secondary">
                  Belum ada link.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DeleteLinkButton({
  label,
  onConfirm,
  disabled,
}: {
  label: string;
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
        aria-label={`Hapus ${label}`}
        aria-expanded={open}
      >
        <Trash2 size={15} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 w-56 border border-border bg-card p-3 text-left shadow-lg">
          <p className="mb-3 text-xs text-secondary">Yakin mau hapus &ldquo;{label}&rdquo;?</p>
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
