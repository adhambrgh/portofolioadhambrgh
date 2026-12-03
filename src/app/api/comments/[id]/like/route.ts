import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

// shortcut: like tanpa identitas, satu IP bisa klik berkali-kali. Upgrade kalau perlu anti-abuse.
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const { data, error } = await getSupabase().rpc("increment_likes", { cid: params.id });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ likes: data });
}
