import { readdir } from "node:fs/promises";
import path from "node:path";
import { getServerSupabase } from "@/lib/supabase/server";
import { toProject, type ProjectRow } from "@/lib/projects";
import { listCategoriesAdmin } from "@/lib/categories";
import { ProjectManager } from "@/components/admin/ProjectManager";

const IMAGE_EXT = /\.(svg|png|jpe?g|webp|avif|gif)$/i;

export default async function AdminProjectsPage() {
  const supabase = getServerSupabase();

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return <div className="text-destructive">Gagal memuat: {error.message}</div>;
  }

  // Daftar gambar yang tersedia di public/images/projects, untuk dropdown di form.
  const files = await readdir(path.join(process.cwd(), "public", "images", "projects"));
  const images = files
    .filter((f) => IMAGE_EXT.test(f))
    .sort()
    .map((f) => `/images/projects/${f}`);

  const categories = await listCategoriesAdmin();

  return <ProjectManager projects={(data as ProjectRow[]).map(toProject)} images={images} categories={categories} />;
}
