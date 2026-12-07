import { About } from "@/components/About";
import { FinalCta } from "@/components/FinalCta";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Signatures } from "@/components/Signatures";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Signatures />
        <MenuSection />
        <About />
        <Visit />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
