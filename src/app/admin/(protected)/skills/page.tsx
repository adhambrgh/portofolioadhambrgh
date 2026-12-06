import { listSkills } from "@/lib/skills";
import { SkillManager } from "@/components/admin/SkillManager";

export default async function AdminSkillsPage() {
  let skills: Awaited<ReturnType<typeof listSkills>> = [];
  try {
    skills = await listSkills();
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <SkillManager skills={skills} />;
}
