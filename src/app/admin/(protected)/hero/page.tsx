import { getHero } from "@/lib/hero";
import { HeroManager } from "@/components/admin/HeroManager";

export default async function AdminHeroPage() {
  let hero: Awaited<ReturnType<typeof getHero>>;
  try {
    hero = await getHero();
  } catch (err) {
    return (
      <div className="text-destructive">
        Gagal memuat: {err instanceof Error ? err.message : "kesalahan tak dikenal"}
      </div>
    );
  }

  return <HeroManager hero={hero} />;
}
