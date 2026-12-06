"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseAboutInput, toAboutRow } from "@/lib/about";

export async function updateAbout(raw: unknown) {
  const input = parseAboutInput(raw);
  if (!input) throw new Error("Data about tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("about").upsert(toAboutRow(input)).eq("id", 1);
  if (error) throw new Error(error.message);
}

const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/** Upload foto About ke Supabase Storage, balas URL publik. */
export async function uploadAboutImage(formData: FormData): Promise<string> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("File tidak ditemukan.");
  if (file.size > 4 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 4 MB.");

  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error("Format gambar harus PNG, JPG, WEBP, AVIF, atau GIF.");

  const supabase = getServerSupabase();
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error } = await supabase.storage.from("about-images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);

  return supabase.storage.from("about-images").getPublicUrl(path).data.publicUrl;
}
