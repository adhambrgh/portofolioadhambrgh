"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";

export function AdminSignOut() {
  const router = useRouter();

  const handleSignOut = async () => {
    await getBrowserSupabase().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleSignOut}
      className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-secondary transition-colors hover:bg-background hover:text-foreground focus-ring"
    >
      <LogOut size={16} strokeWidth={1.75} />
      Keluar
    </button>
  );
}
