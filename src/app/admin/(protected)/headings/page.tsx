import { getHeading } from "@/lib/headings";
import { HeadingManager } from "@/components/admin/HeadingManager";

const FALLBACK = {
  selected_works: "Some things I've built.",
};

export default async function AdminHeadingsPage() {
  let selectedWorks: string;
  try {
    const row = await getHeading("selected_works");
    selectedWorks = row?.heading ?? FALLBACK.selected_works;
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <HeadingManager selectedWorks={selectedWorks} />;
}
