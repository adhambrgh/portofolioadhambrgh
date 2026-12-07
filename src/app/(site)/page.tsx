import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { CommentSection } from "@/components/sections/CommentSection";
import { listFeaturedProjects } from "@/lib/projects";
import { listAwards } from "@/lib/awards";
import { listApproachSteps } from "@/lib/approach";
import { getContact, listContactLinks } from "@/lib/contact";
import { getHero } from "@/lib/hero";
import { getAbout } from "@/lib/about";
import { listSkills } from "@/lib/skills";
import { getHeading } from "@/lib/headings";

// Proyek dibaca dari Supabase tiap request supaya perubahan admin langsung tampil.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [featured, awards, hero, about, skills, worksHeading, awardsHeading, approachSteps, approachHeading, contact, contactLinks] = await Promise.all([
    listFeaturedProjects(),
    listAwards(),
    getHero(),
    getAbout(),
    listSkills(),
    getHeading("selected_works"),
    getHeading("awards"),
    listApproachSteps(),
    getHeading("approach"),
    getContact(),
    listContactLinks(),
  ]);

  return (
    <>
      <Hero hero={hero} />
      <SelectedWorks projects={featured} heading={worksHeading?.heading ?? "Some things I've built."} />
      <About about={about} skills={skills} />
      <Awards awards={awards} heading={awardsHeading?.heading ?? "Recognition along the way."} />
      <Approach heading={approachHeading?.heading ?? "Cara saya membangun produk."} steps={approachSteps} />
      <Contact contact={contact} links={contactLinks} />
      <CommentSection />
    </>
  );
}
