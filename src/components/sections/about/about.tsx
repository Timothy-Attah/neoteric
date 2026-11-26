import Container from "@/components/container";
import Section from "@/components/section";

import AboutContent from "./about-content";
import AboutImage from "./about-image";

export default function About() {
  return (
    <Section
      id="about"
      className="bg-gradient-to-b from-white to-slate-50 -mt-16 relative z-20"
    >
      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <AboutImage />

          <AboutContent />
        </div>
      </Container>
    </Section>
  );
}
