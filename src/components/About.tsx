import { ArrowLink, ScrollWords } from "@/components/ui/kit";

export function About() {
  return (
    <section id="about" className="bg-black py-2xl md:py-3xl">
      <div className="max-w-[1100px] mx-auto px-md md:px-xl">
        <ScrollWords
          eyebrow="Who we are"
          text="We build machines that see, decide and act. Unmanned systems built for hard environments. Vision systems that measure what human eyes cannot. Robotics, unmanned systems and machine vision, engineered as one."
        />
        <div className="mt-xl">
          <ArrowLink href="/about">More about us</ArrowLink>
        </div>
      </div>
    </section>
  );
}
