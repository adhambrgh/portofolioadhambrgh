"use server";

import { getServerSupabase } from "@/lib/supabase/server";

export async function deleteComment(id: string) {
  const supabase = getServerSupabase();
  // Guard server-side: RLS + admin check tetap di sini, bukan di tombol.
  const { error } = await supabase.from("comments").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
