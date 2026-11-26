import Container from "@/components/container";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";

import WhyGrid from "./why-grid";

export default function WhyChoose() {
  return (
    <Section
      id="why-us"
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-[#071C36]
        via-[#0B2E59]
        to-[#123D74]
      "
    >
      {/* Background Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_60%)]" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Why Choose Us"
          title="Trusted Engineering. Proven Results."
          description="Our commitment to quality, innovation and client satisfaction has made us a trusted engineering partner across commercial and industrial sectors."
          className="[&_*]:text-white [&_p]:text-slate-300 [&_span]:border-cyan-400/20 [&_span]:bg-cyan-400/10 [&_span]:text-cyan-300"
        />

        <WhyGrid />
      </Container>
    </Section>
  );
}
