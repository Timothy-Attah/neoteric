import { Button } from "@/components/ui/button";

import AboutHighlights from "./about-highlights";

import { ArrowRight } from "lucide-react";

export default function AboutContent() {
  return (
    <div>
      <span className="mb-5 inline-flex rounded-full border border-cyan-300/10 bg-primary/5 px-4 py-1.5 text-sm font-medium text-cyan-300">
        About Neoteric
      </span>

      <h2 className="mt-6 text-4xl md:text-5xl font-bold leading-tight text-slate-900">
        Engineering Solutions That Build Lasting Value.
      </h2>

      <p className="mt-8 text-lg text-slate-600">
        Neoteric Engineering delivers innovative engineering, facility
        management and infrastructure solutions for commercial, industrial and
        residential developments. Our commitment to quality, professionalism and
        technical excellence enables us to create reliable environments where
        businesses and communities thrive.
      </p>

      <AboutHighlights />

      <Button size="lg" className="group mt-12 rounded-full">
        Learn More
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </Button>
    </div>
  );
}
