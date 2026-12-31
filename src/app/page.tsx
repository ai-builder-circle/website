import { About } from "@/components/About";
import { Builders } from "@/components/Builders";
import { Contact } from "@/components/Contact";
import { GetIn } from "@/components/GetIn";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Proof } from "@/components/Proof";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <About />
        <Proof />
        <Projects />
        <Builders />
        <GetIn />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
