/** Catat klik link proyek sebagai proxy kunjungan. Gagal diam-diam: analytics tidak boleh mengganggu navigasi. */
export function trackProjectView(id: string) {
  fetch(`/api/projects/${encodeURIComponent(id)}/view`, {
    method: "POST",
    keepalive: true,
  }).catch(() => {});
}
