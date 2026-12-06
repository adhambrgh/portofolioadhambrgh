"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { isAdminEmail } from "@/lib/admin";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <AdminLoginForm />
    </Suspense>
  );
}

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/admin";
  const forbidden = searchParams.get("error") === "forbidden";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(forbidden ? "Akun ini tidak punya akses admin." : "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    const supabase = getBrowserSupabase();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Email atau password salah.");
      setLoading(false);
      return;
    }

    // Server (middleware + RLS) tetap penentu akhir; ini hanya umpan balik cepat.
    const { data } = await supabase.auth.getUser();
    if (!isAdminEmail(data.user?.email)) {
      await supabase.auth.signOut();
      setError("Akun ini tidak punya akses admin.");
      setLoading(false);
      return;
    }

    router.replace(next.startsWith("/admin") ? next : "/admin");
    router.refresh();
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#E8EAF2_0%,_transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[36rem] w-[72rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-['Georgia',serif] text-2xl font-semibold leading-none tracking-tight text-accent" aria-hidden>
            AB
          </span>
          <span className="text-sm font-medium tracking-wide text-foreground">
            Adham Baarigh
          </span>
        </div>

        <div className="border border-border bg-card p-8 shadow-[0_1px_0_rgba(32,33,31,0.04)] sm:p-10">
          <span className="mb-6 flex size-12 items-center justify-center border border-border bg-background text-foreground">
            <LogIn size={20} strokeWidth={1.75} />
          </span>

          <h1 className="font-sans text-2xl font-semibold tracking-tight text-foreground">
            Masuk ke admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Kelola konten dan komentar portofolio dari satu tempat.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="admin-email"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium uppercase tracking-wider text-muted"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  aria-hidden
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-border bg-background py-3 pl-11 pr-12 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted transition-colors hover:text-foreground focus-ring"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="border-l-2 border-destructive pl-3 text-sm text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-ring disabled:opacity-50"
            >
              {loading ? "Memeriksa..." : "Masuk"}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          Akses terbatas. Hanya untuk pemilik situs.
        </p>
      </div>
    </div>
  );
}
