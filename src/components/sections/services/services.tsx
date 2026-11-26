import Container from "@/components/container";
import Section from "@/components/section";

import ServicesGrid from "./services-grid";
import ServicesHeader from "./services-header";

export default function Services() {
  return (
    <Section
      id="services"
      className="
    relative
    overflow-hidden
    bg-slate-50
    -mt-16  z-20
  "
    >
      <Container>
        <ServicesHeader />

        <ServicesGrid />
      </Container>
    </Section>
  );
}
