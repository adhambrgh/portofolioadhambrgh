import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

// shortcut: tanpa identitas, satu IP bisa klik berkali-kali. Upgrade kalau perlu anti-abuse.
export async function POST(_req: Request, { params }: { params: { id: string } }) {
  try {
    const { data, error } = await getSupabase().rpc("increment_project_views", { pid: params.id });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ views: data });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error." },
      { status: 500 },
    );
  }
}
