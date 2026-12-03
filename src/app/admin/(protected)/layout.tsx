import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, MessageSquare, FileText, LogOut } from "lucide-react";
import { getServerSupabase } from "@/lib/supabase/server";
import { AdminSignOut } from "@/components/admin/AdminSignOut";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Komentar", href: "/admin/comments", icon: MessageSquare },
  { label: "Konten", href: "/admin/content", icon: FileText },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <aside className="hidden w-60 shrink-0 flex-col h-full border-r border-border bg-card lg:flex">
        <Link href="/admin" className="flex items-center gap-3 border-b border-border px-6 py-5">
          <span className="flex size-8 items-center justify-center bg-foreground text-background text-xs font-semibold">
            AB
          </span>
          <span className="text-sm font-medium text-foreground">Admin</span>
        </Link>

        <nav className="flex-1 space-y-1 p-3" aria-label="Navigasi admin">
          {navItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm text-secondary transition-colors hover:bg-background hover:text-foreground focus-ring"
            >
              <Icon size={16} strokeWidth={1.75} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <p className="truncate px-3 pb-2 text-xs text-muted">{user.email}</p>
          <AdminSignOut />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col h-full overflow-hidden">
        <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4 lg:hidden">
          <span className="text-sm font-medium text-foreground">Admin</span>
          <AdminSignOut />
        </header>
        <main className="flex-1 overflow-y-auto p-6 sm:p-10">{children}</main>
      </div>
    </div>
  );
}
