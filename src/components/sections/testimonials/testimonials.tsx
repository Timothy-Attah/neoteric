import Container from "@/components/container";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";

import TestimonialSlider from "./testimonial-slider";

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      className="
        relative
        overflow-hidden
        bg-[#071C36]
      "
    >
      {/* Background glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_70%)]" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Testimonials"
          title="Trusted by Clients Across Every Project"
          description="We build long-term partnerships by delivering dependable engineering solutions with quality, professionalism and integrity."
          className="[&_*]:text-white [&_p]:text-slate-300 [&_span]:border-cyan-400/20 [&_span]:bg-cyan-400/10 [&_span]:text-cyan-300"
        />

        <TestimonialSlider />
      </Container>
    </Section>
  );
}
