import { Nav } from "@/components/Nav";
import { MeasureHero } from "@/components/MeasureHero";
import { ArrowLink, PillLink } from "@/components/ui/kit";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { Products } from "@/components/Products";
import { Capabilities } from "@/components/Capabilities";
import { Industries } from "@/components/Industries";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyAntrix } from "@/components/WhyAntrix";
import { CtaBanner } from "@/components/CtaBanner";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <MeasureHero
        ctas={
          <>
            <PillLink href="/antrix-measure">Explore Antrix Measure</PillLink>
            <ArrowLink href="/#contact">Request a demo</ArrowLink>
          </>
        }
      />
      <Stats />
      <About />
      <Products />
      <Capabilities />
      <Industries />
      <HowItWorks />
      <WhyAntrix />
      <CtaBanner />
      <Contact />
      <Footer />
    </main>
  );
}
