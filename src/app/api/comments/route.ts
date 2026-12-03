import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { parseCommentInput } from "@/lib/comments";

// shortcut: rate limit in-memory per proses, hilang saat cold start. Upgrade ke Upstash kalau spam nyata.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

// shortcut: ambil semua komentar tanpa batas. Upgrade ke pagination kalau baris tembus ~1000.
export async function GET() {
  try {
    const { data, error } = await getSupabase()
      .from("comments")
      .select("id, author, text, created_at, parent_id, likes")
      .order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error." },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "Terlalu sering. Coba lagi sebentar." }, { status: 429 });
    }
    const input = parseCommentInput(await req.json().catch(() => null));
    if (!input) return NextResponse.json({ error: "Input tidak valid." }, { status: 400 });
    const { data, error } = await getSupabase().from("comments").insert(input).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error." },
      { status: 500 },
    );
  }
}
