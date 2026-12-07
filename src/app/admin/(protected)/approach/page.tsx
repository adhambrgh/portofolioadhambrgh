import { listApproachSteps } from "@/lib/approach";
import { getHeading } from "@/lib/headings";
import { ApproachManager } from "@/components/admin/ApproachManager";

export default async function AdminApproachPage() {
  let steps: Awaited<ReturnType<typeof listApproachSteps>> = [];
  let heading = "Cara saya membangun produk.";
  try {
    [steps, heading] = await Promise.all([
      listApproachSteps(),
      getHeading("approach").then((row) => row?.heading ?? heading),
    ]);
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <ApproachManager heading={heading} steps={steps} />;
}
