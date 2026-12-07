import { About } from "@/components/About";
import { FinalCta } from "@/components/FinalCta";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <MenuSection />
        <About />
        <Visit />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
