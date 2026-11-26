import Container from "@/components/container";
import Section from "@/components/section";
import SectionHeading from "@/components/section-heading";

import FeatureCard from "./featured-card";

import {
  ShieldCheck,
  Wrench,
  Building2,
  Bolt,
} from "lucide-react";

const features = [
  {
    title: "Engineering Excellence",
    description:
      "Innovative engineering solutions built with precision and long-term reliability.",
    icon: <Bolt size={28} />,
  },
  {
    title: "Facility Management",
    description:
      "End-to-end maintenance and operational support for commercial properties.",
    icon: <Building2 size={28} />,
  },
  {
    title: "Reliable Delivery",
    description:
      "Projects executed efficiently, safely and delivered on schedule.",
    icon: <ShieldCheck size={28} />,
  },
  {
    title: "Technical Expertise",
    description:
      "Experienced engineers and technicians committed to exceptional quality.",
    icon: <Wrench size={28} />,
  },
];

export default function WhyNeoteric() {
  return (
    <Section className="bg-white -mt-16 relative z-20">
      <Container>
        <SectionHeading
          badge="Why Choose Us"
          title="Engineering Solutions Built for Modern Businesses"
          description="We combine technical expertise, innovative thinking and dependable delivery to help organizations build and maintain world-class facilities."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
