/**
 * Daftar email yang boleh mengelola admin.
 * Samakan dengan fungsi public.is_admin() di Supabase (migrasi 20261206000000).
 */
export function isAdminEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const allowed = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.trim().toLowerCase());
}
