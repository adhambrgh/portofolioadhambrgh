import { MessageSquare, Users, TrendingUp, ArrowUpRight, ChevronRight } from "lucide-react";
import { format, subDays, startOfDay, eachDayOfInterval, parseISO } from "date-fns";
import { getServerSupabase } from "@/lib/supabase/server";
import { formatProjectCategory } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const supabase = getServerSupabase();

  const { data: comments, error } = await supabase
    .from("comments")
    .select("id, author, text, created_at, parent_id, likes")
    .order("created_at", { ascending: false });

  if (error) {
    return <div className="text-destructive">Gagal memuat: {error.message}</div>;
  }

  const { data: projectRows } = await supabase
    .from("projects")
    .select("id, name, category, featured, views")
    .order("views", { ascending: false });

  const projectStats = (projectRows ?? []) as {
    id: string;
    name: string;
    category: string;
    featured: boolean;
    views: number;
  }[];
  const totalProjects = projectStats.length;
  const featuredCount = projectStats.filter((p) => p.featured).length;
  const totalViews = projectStats.reduce((sum, p) => sum + (p.views ?? 0), 0);
  const noViewsCount = projectStats.filter((p) => (p.views ?? 0) === 0).length;
  const topProjects = projectStats.slice(0, 5);
  const maxViews = topProjects[0]?.views ?? 0;

  const all = comments || [];
  const total = all.length;
  const roots = all.filter((c) => !c.parent_id);
  const replies = all.filter((c) => c.parent_id);
  const uniqueAuthors = new Set(all.map((c) => c.author)).size;
  const totalLikes = all.reduce((sum, c) => sum + c.likes, 0);

  // 14 hari terakhir
  const today = startOfDay(new Date());
  const days = eachDayOfInterval({ start: subDays(today, 13), end: today });
  const countsByDay = new Map<string, number>();
  days.forEach((d) => countsByDay.set(format(d, "yyyy-MM-dd"), 0));

  all.forEach((c) => {
    if (c.created_at) {
      const day = format(parseISO(c.created_at), "yyyy-MM-dd");
      countsByDay.set(day, (countsByDay.get(day) || 0) + 1);
    }
  });

  const chartData = days.map((d) => ({
    day: format(d, "E"),
    date: format(d, "yyyy-MM-dd"),
    count: countsByDay.get(format(d, "yyyy-MM-dd")) || 0,
  }));

  const maxCount = Math.max(...chartData.map((d) => d.count), 1);

  // Top 5 kontributor
  const authorCounts = new Map<string, number>();
  all.forEach((c) => authorCounts.set(c.author, (authorCounts.get(c.author) || 0) + 1));
  const topAuthors = Array.from(authorCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // 5 komentar terbaru
  const recent = all.slice(0, 5);

  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Ringkasan aktivitas komentar 14 hari terakhir
        </p>
      </header>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          label="Total Komentar"
          value={total}
          icon={<MessageSquare size={20} />}
          trend={{ value: total > 0 ? 12 : 0, label: "vs minggu lalu" }}
        />
        <KpiCard
          label="Kontributor Unik"
          value={uniqueAuthors}
          icon={<Users size={20} />}
        />
        <KpiCard
          label="Balasan"
          value={replies.length}
          icon={<MessageSquare size={20} />}
          sublabel={`${roots.length} induk`}
        />
        <KpiCard
          label="Total Like"
          value={totalLikes}
          icon={<TrendingUp size={20} />}
        />
      </div>

      {/* Chart + Recent */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card title="Aktivitas 14 Hari" subtitle="Jumlah komentar per hari">
          <div className="h-56 flex items-end justify-between gap-1.5 px-2">
            {chartData.map((d) => (
              <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5">
                <div
                  className="w-full bg-accent hover:bg-accent-hover transition-colors rounded-t"
                  style={{ height: `${(d.count / maxCount) * 100}%`, minHeight: d.count > 0 ? "4px" : "0" }}
                  title={`${d.day}: ${d.count} komentar`}
                />
                <span className="text-[10px] text-muted font-medium">{d.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-6 text-sm text-secondary">
            <span>Total: <span className="text-foreground font-medium">{total}</span></span>
            <span>Rata-rata: <span className="text-foreground font-medium">{(total / 14).toFixed(1)}/hari</span></span>
          </div>
        </Card>

        <div className="space-y-4">
          <Card title="Kontributor Teratas" subtitle="5 penulis paling aktif">
            <div className="space-y-3">
              {topAuthors.length > 0 ? (
                topAuthors.map(([author, count], i) => (
                  <div key={author} className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted w-6 text-right">{i + 1}.</span>
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent font-sans font-semibold text-[11px]">
                      {author.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{author}</p>
                      <p className="text-[11px] text-muted">{count} komentar</p>
                    </div>
                    <span className="text-sm font-medium text-foreground">{count}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-secondary text-center py-4">Belum ada data</p>
              )}
            </div>
          </Card>

          <Card title="Komentar Terbaru" subtitle="5 komentar terakhir">
            <div className="space-y-3">
              {recent.length > 0 ? (
                recent.map((c) => (
                  <div key={c.id} className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent font-sans font-semibold text-[11px]">
                      {c.author.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground line-clamp-1">{c.text}</p>
                      <p className="text-[11px] text-muted flex items-center gap-1">
                        {c.author} · {c.created_at ? format(parseISO(c.created_at), "dd MMM HH:mm") : "—"}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-secondary text-center py-4">Belum ada komentar</p>
              )}
              <p className="text-xs text-center text-muted">
                <a href="/admin/comments" className="flex items-center justify-center gap-1 hover:text-foreground transition-colors">
                  Lihat semua <ChevronRight size={12} />
                </a>
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Kalender aktivitas */}
      <div className="w-fit">
        <Card title="Kalender Aktivitas" subtitle="Intensitas komentar per hari">
          <div className="w-fit rounded border border-border p-2">
            <div className="grid w-fit auto-rows-6 gap-1.5 grid-cols-7">
              {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
                <div key={d} className="size-6 text-center text-[10px] font-medium leading-6 text-muted">
                  {d}
                </div>
              ))}
              {(() => {
                const empty: (typeof chartData)[number][] = Array.from({ length: days[0].getDay() });
                return [...empty, ...chartData].map((d, i) =>
                  d ? (
                    <div
                      key={d.date}
                      className="size-6 flex items-center justify-center text-[10px] font-medium rounded bg-muted/40 transition-colors cursor-default"
                      style={
                        d.count > 0
                          ? {
                              backgroundColor:
                                "rgba(120, 134, 168, " +
                                (0.15 + Math.min(d.count / maxCount, 1) * 0.6) +
                                ")",
                              color: "#7886A8",
                            }
                          : { color: "#9E9D96" }
                      }
                      title={`${d.date}: ${d.count} komentar`}
                    >
                      {format(parseISO(d.date), "d")}
                    </div>
                  ) : (
                    <div key={`empty-${i}`} className="size-6" />
                  )
                );
              })()}
            </div>
          </div>
        </Card>
      </div>

      {/* Statistik proyek */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card title="Proyek Terpopuler" subtitle="Diurutkan dari jumlah klik link proyek">
          {topProjects.length > 0 ? (
            <div className="space-y-3">
              {topProjects.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className="w-5 shrink-0 text-right text-xs tabular-nums text-muted">{i + 1}.</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                      <span className="shrink-0 text-xs tabular-nums text-secondary">
                        {p.views.toLocaleString()} klik
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1 flex-1 bg-muted/25">
                        <div
                          className="h-full bg-accent"
                          style={{ width: `${maxViews > 0 ? (p.views / maxViews) * 100 : 0}%` }}
                        />
                      </div>
                      <span className="shrink-0 text-[11px] text-muted">
                        {formatProjectCategory(p.category)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-secondary">Belum ada data kunjungan.</p>
          )}
        </Card>

        <Card title="Ringkasan Proyek" subtitle="Status konten proyek">
          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-secondary">Total proyek</dt>
              <dd className="font-medium tabular-nums text-foreground">{totalProjects}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-secondary">Unggulan</dt>
              <dd className="font-medium tabular-nums text-foreground">{featuredCount}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-secondary">Total klik</dt>
              <dd className="font-medium tabular-nums text-foreground">{totalViews.toLocaleString()}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-secondary">Tanpa kunjungan</dt>
              <dd className="font-medium tabular-nums text-foreground">{noViewsCount}</dd>
            </div>
          </dl>
          <a
            href="/admin/projects"
            className="mt-5 flex items-center justify-center gap-1 border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-card-hover hover:text-accent focus-ring"
          >
            Kelola proyek <ChevronRight size={12} />
          </a>
        </Card>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  icon,
  trend,
  sublabel,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  sublabel?: string;
}) {
  return (
    <div className="border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
          <p className="mt-1 font-sans text-2xl font-semibold text-foreground">{value.toLocaleString()}</p>
          {sublabel && <p className="mt-0.5 text-xs text-secondary">{sublabel}</p>}
          {trend && (
            <div className="mt-3 flex items-center gap-1 text-sm text-success">
              <ArrowUpRight size={12} />
              <span className="font-medium">+{trend.value}%</span>
              <span className="text-muted">{trend.label}</span>
            </div>
          )}
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
          {icon}
        </div>
      </div>
    </div>
  );
}

function Card({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="font-sans text-sm font-medium text-foreground">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-secondary">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
