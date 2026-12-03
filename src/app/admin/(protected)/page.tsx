export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="section-label mb-3">ADMIN</p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Ringkasan konten portofolio. Modul menyusul.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { title: "Komentar", desc: "Moderasi dan hapus komentar masuk." },
          { title: "Konten", desc: "Kelola section, proyek, dan teks." },
          { title: "Pengaturan", desc: "Metadata situs dan tautan sosial." },
        ].map((card) => (
          <div key={card.title} className="border border-border bg-card p-6">
            <h2 className="font-sans text-sm font-medium text-foreground">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">{card.desc}</p>
            <p className="mt-6 text-xs uppercase tracking-wider text-muted">Segera</p>
          </div>
        ))}
      </div>
    </div>
  );
}
