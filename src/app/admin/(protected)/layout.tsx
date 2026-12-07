import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, MessageSquare, FolderGit2, FolderOpen, Trophy, Sparkles, User, Gauge, Type, Route, Mail } from "lucide-react";
import { getServerSupabase } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";
import { AdminSignOut } from "@/components/admin/AdminSignOut";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Hero", href: "/admin/hero", icon: Sparkles },
  { label: "Tentang", href: "/admin/about", icon: User },
  { label: "Keahlian", href: "/admin/skills", icon: Gauge },
  { label: "Pendekatan", href: "/admin/approach", icon: Route },
  { label: "Kontak", href: "/admin/contact", icon: Mail },
  { label: "List", href: "/admin/headings", icon: Type },
  { label: "Judul Penghargaan", href: "/admin/awards-heading", icon: Type },
  { label: "Komentar", href: "/admin/comments", icon: MessageSquare },
  { label: "Proyek", href: "/admin/projects", icon: FolderGit2 },
  { label: "Kategori", href: "/admin/categories", icon: FolderOpen },
  { label: "Penghargaan", href: "/admin/awards", icon: Trophy },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");
  if (!isAdminEmail(user.email)) redirect("/admin/login?error=forbidden");

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <Link href="/admin" className="flex items-center gap-3 px-6 pb-6 pt-8">
          <span className="font-['Georgia',serif] text-xl font-semibold leading-none tracking-tight text-accent" aria-hidden>
            AB
          </span>
          <span className="text-sm font-medium text-foreground">Admin</span>
        </Link>

        <nav className="flex-1 space-y-1 px-3 pb-3" aria-label="Navigasi admin">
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

        <div className="border-t border-border px-3 py-3">
          <p className="truncate px-3 pb-2 text-xs text-muted">{user.email}</p>
          <AdminSignOut />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-card px-6 pt-8 pb-4 lg:hidden">
          <span className="text-sm font-medium text-foreground">Admin</span>
          <AdminSignOut />
        </header>
        <main className="flex-1 p-6 sm:p-10">{children}</main>
      </div>
    </div>
  );
}
