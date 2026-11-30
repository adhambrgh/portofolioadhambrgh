import { Hero } from "@/components/sections/Hero";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { CommentSection } from "@/components/sections/CommentSection";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWorks />
      <About />
      <Approach />
      <Contact />
      <CommentSection />
    </>
  );
}
