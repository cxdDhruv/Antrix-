import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { MeasureHero } from "@/components/MeasureHero";
import { Showcase } from "@/components/Showcase";
import { CtaBanner } from "@/components/CtaBanner";
import { EdgeViz } from "@/components/EdgeViz";
import { Reveal } from "@/components/ui/Reveal";
import { Heading, ScrollWords, Section, SpecTable, StatGrid, Tile } from "@/components/ui/kit";

export const metadata: Metadata = {
  title: "Antrix Measure | Machine-Vision Diamond Measurement, Powered by AWM",
  description:
    "Antrix Measure: automated dimensional measurement for cut diamonds at ±0.01mm across 9 cut types, powered by the Antrix AWM sub-pixel edge engine.",
  keywords: [
    "diamond measurement system",
    "automated diamond measurement",
    "sub-pixel edge detection",
    "machine vision measurement",
    "Antrix Measure",
    "Antrix AWM",
  ],
};

const features = [
  {
    title: "Industry-leading accuracy.",
    body: "±0.01mm. Not a rounded figure, a hard engineering specification, 5x more precise than the industry standard.",
    wide: true,
  },
  { title: "9-cut classification.", body: "All 9 cut types classified and measured automatically. No manual selection." },
  { title: "LED-guided bin sorting.", body: "The correct bin lights up. The operator places the stone. No lookup, no sorting errors." },
  { title: "Self-calibrating optics.", body: "Accuracy holds regardless of environment, lighting variation, or operator differences." },
  { title: "Multi-stone batches.", body: "Measure many stones in one session. Built for real processing throughput, not lab demos." },
];

const awmFeatures = [
  {
    title: "Best overall accuracy. No calibration.",
    body: "Lowest combined bias + noise error of any tested method on straight edges, curves and corners, down to 0.26 px expanded uncertainty.",
    wide: true,
  },
  { title: "Closely-spaced edges.", body: "Bore holes, slots, thin features. Stays accurate where classical moment methods break down." },
  { title: "~20% lower uncertainty.", body: "Measurably better than the previous best-in-class method on two-edge and narrow geometries." },
  {
    title: "Pixel-locking at the noise floor.",
    body: "No systematic error tied to where an edge falls within a pixel.",
    wide: true,
  },
];

const figures = [
  { src: "/images/awm/bias_variance_summary.png", alt: "Bias-variance Pareto position", caption: "Position on the accuracy/stability frontier against eight established detectors." },
  { src: "/images/awm/two_edge_breakdown.png", alt: "Two-edge breakdown", caption: "Measurement safety as edges move closer. AWM stays reliable where classical methods fail." },
  { src: "/images/awm/recommendation_by_scenario.png", alt: "Recommended detector by scenario", caption: "Where AWM is the top pick across real-world measurement scenarios." },
  { src: "/images/awm/detector_radius_accuracy.png", alt: "Detector accuracy by edge radius", caption: "Accuracy holds across edge curvature, from tight corners to near-straight edges." },
];

const specs = [
  { label: "Measurement Accuracy", value: "±0.01mm" },
  { label: "Supported Cut Types", value: "9 (Round + 8 Fancy Cuts)" },
  { label: "Measurement Mode", value: "Single Stone + Multi-Stone Batch" },
  { label: "Sorting Output", value: "LED-Guided Bin Placement" },
  { label: "Edge Engine", value: "Antrix AWM (Adaptive Window Moments)" },
  { label: "Edge Uncertainty", value: "0.26 px best-case expanded" },
  { label: "Closely-Spaced Edges", value: "Accurate to 8 px separation" },
  { label: "Interface", value: "Desktop Application" },
];

export default function AntrixMeasurePage() {
  return (
    <main>
      <Nav />
      <MeasureHero />

      <Section className="!pt-0">
        <StatGrid
          items={[
            { to: 0.01, decimals: 2, prefix: "±", suffix: "mm", label: "Accuracy" },
            { to: 9, label: "Cut types" },
            { to: 0.26, decimals: 2, suffix: "px", label: "Edge uncertainty" },
            { to: 100, suffix: "%", label: "Automated" },
          ]}
        />
      </Section>

      <Section>
        <ScrollWords
          eyebrow="Why it matters"
          text="The diamond industry runs on precision. A single millimetre of error costs money, reputation and client trust. Antrix Measure eliminates that error completely."
        />
      </Section>

      <Showcase />

      <Section tone="light">
        <Heading eyebrow="Features" title="Built to" muted="perform." tone="light" />
        <div className="mt-xl grid grid-cols-1 md:grid-cols-3 gap-md">
          {features.map((f, i) => (
            <Tile key={f.title} {...f} tone="light" delay={i * 0.08} />
          ))}
        </div>
      </Section>

      <Section id="awm">
        <Heading eyebrow="The engine inside · Antrix AWM" title="Sub-pixel accuracy." muted="Proven.">
          Every reading Antrix Measure takes runs through AWM, our proprietary edge localization engine,
          benchmarked against eight established methods with known ground truth.
        </Heading>
        <Reveal className="mt-xl">
          <div className="relative aspect-[4/3] md:aspect-[16/8] overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0b0b]">
            <EdgeViz />
          </div>
        </Reveal>
        <div className="mt-md grid grid-cols-1 md:grid-cols-3 gap-md">
          {awmFeatures.map((f, i) => (
            <Tile key={f.title} {...f} delay={i * 0.08} />
          ))}
        </div>
      </Section>

      <Section>
        <Heading eyebrow="The benchmark" title="Validated," muted="not estimated." />
        <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-md">
          {figures.map((f, i) => (
            <Reveal key={f.src} delay={i * 0.08}>
              <figure className="group">
                <div className="overflow-hidden rounded-[28px] bg-white p-md md:p-lg">
                  <Image
                    src={f.src}
                    alt={f.alt}
                    width={800}
                    height={600}
                    className="w-full h-auto transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-sm px-xs text-[14px] leading-[1.6] text-text-secondary">{f.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="specifications">
        <Heading eyebrow="Specifications" title="Hard numbers." />
        <div className="mt-xl">
          <SpecTable rows={specs} />
        </div>
      </Section>

      <CtaBanner
        lines={["See it", "in action."]}
        sub="A 30-minute live demonstration is the fastest way to understand what ±0.01mm looks like in practice. AWM is also available to license for your own inspection pipeline."
        secondary={{ href: "/solutions", label: "Custom solutions" }}
      />
      <Footer />
    </main>
  );
}
