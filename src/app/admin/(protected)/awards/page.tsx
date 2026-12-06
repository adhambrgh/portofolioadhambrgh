import { listAwards } from "@/lib/awards";
import { AwardManager } from "@/components/admin/AwardManager";

export default async function AdminAwardsPage() {
  let awards: Awaited<ReturnType<typeof listAwards>> = [];
  try {
    awards = await listAwards();
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <AwardManager awards={awards} />;
}
