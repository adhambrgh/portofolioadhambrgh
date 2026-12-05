import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { CommentSection } from "@/components/sections/CommentSection";
import { listFeaturedProjects } from "@/lib/projects";

// Proyek dibaca dari Supabase tiap request supaya perubahan admin langsung tampil.
export const dynamic = "force-dynamic";

export default async function Home() {
  const featured = await listFeaturedProjects();

  return (
    <>
      <Hero />
      <SelectedWorks projects={featured} />
      <About />
      <Approach />
      <Contact />
      <CommentSection />
    </>
  );
}
