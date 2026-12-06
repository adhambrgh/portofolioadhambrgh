import { getAbout } from "@/lib/about";
import { AboutManager } from "@/components/admin/AboutManager";

export default async function AdminAboutPage() {
  let about: Awaited<ReturnType<typeof getAbout>>;
  try {
    about = await getAbout();
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <AboutManager about={about} />;
}
