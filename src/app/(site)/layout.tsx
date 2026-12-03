import { SkipLink } from "@/components/layout/SkipLink";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Navigation />
      <main id="main-content" className="relative z-40 min-h-screen" role="main">
        {children}
      </main>
      <Footer />
    </>
  );
}
