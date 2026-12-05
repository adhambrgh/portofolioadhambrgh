import { getServerSupabase } from "@/lib/supabase/server";
import { toCategory, type CategoryRow } from "@/lib/categories";
import { CategoryManager } from "@/components/admin/CategoryManager";

export default async function AdminCategoriesPage() {
  const supabase = getServerSupabase();

  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return <div className="text-destructive">Gagal memuat: {error.message}</div>;
  }

  return <CategoryManager categories={(data as CategoryRow[]).map(toCategory)} />;
}
