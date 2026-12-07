import { getHeading } from "@/lib/headings";
import { AwardHeadingManager } from "@/components/admin/AwardHeadingManager";

export default async function AdminAwardsHeadingPage() {
  let heading: string;
  try {
    const row = await getHeading("awards");
    heading = row?.heading ?? "Recognition along the way.";
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <AwardHeadingManager heading={heading} />;
}
