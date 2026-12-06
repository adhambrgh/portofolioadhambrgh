"use server";

import { getServerSupabase } from "@/lib/supabase/server";
import { parseAwardInput, toAwardRow } from "@/lib/awards";

export async function createAward(raw: unknown) {
  const input = parseAwardInput(raw);
  if (!input) throw new Error("Data penghargaan tidak valid.");
  const supabase = getServerSupabase();
  const { error } = await supabase.from("awards").insert(toAwardRow(input));
  if (error) throw new Error(error.message);
}

export async function updateAward(id: string, raw: unknown) {
  const input = parseAwardInput(raw);
  if (!input) throw new Error("Data penghargaan tidak valid.");
  const supabase = getServerSupabase();
  // id boleh berubah (slug dari judul); .eq() memakai id lama, payload membawa id baru.
  const { error } = await supabase.from("awards").update(toAwardRow(input)).eq("id", id);
  if (error) throw new Error(error.message);
}

export async function deleteAward(id: string) {
  const supabase = getServerSupabase();
  const { error } = await supabase.from("awards").delete().eq("id", id);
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

/** Upload gambar/badge penghargaan ke Supabase Storage, balas URL publik. */
export async function uploadAwardImage(formData: FormData): Promise<string> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("File tidak ditemukan.");
  if (file.size > 4 * 1024 * 1024) throw new Error("Ukuran gambar maksimal 4 MB.");

  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error("Format gambar harus SVG, PNG, JPG, WEBP, AVIF, atau GIF.");

  const supabase = getServerSupabase();
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const { error } = await supabase.storage.from("award-images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);

  return supabase.storage.from("award-images").getPublicUrl(path).data.publicUrl;
}
