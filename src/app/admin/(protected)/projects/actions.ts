"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseProjectInput, toRow } from "@/lib/projects";

export async function createProject(raw: unknown) {
  const input = parseProjectInput(raw);
  if (!input) throw new Error("Data proyek tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("projects").insert(toRow(input));
  if (error) throw new Error(error.message);
}

export async function updateProject(id: string, raw: unknown) {
  const input = parseProjectInput(raw);
  if (!input) throw new Error("Data proyek tidak valid.");
  const supabase = getServerSupabase();
  // id boleh berubah (slug dari nama); .eq() memakai id lama, payload membawa id baru.
  const { error } = await supabase.from("projects").update(toRow(input)).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteProject(id: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

const IMAGE_TYPES: Record<string, string> = {
  "image/svg+xml": "svg",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/** Upload gambar proyek ke Supabase Storage, balas URL publik. */
export async function uploadProjectImage(formData: FormData): Promise<string> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("File tidak ditemukan.");
  if (file.size > 4 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 4 MB.");

  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error("Format gambar harus SVG, PNG, JPG, WEBP, AVIF, atau GIF.");

  const supabase = getServerSupabase();
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error } = await supabase.storage.from("project-images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);

  return supabase.storage.from("project-images").getPublicUrl(path).data.publicUrl;
}
