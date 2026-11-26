import Container from "@/components/container";
import Section from "@/components/section";

import FeaturedProject from "./featured-project";
import ProjectsHeader from "./projects-header";
import ProjectGrid from "./projects-grid";

export default function FeaturedProjects() {
  return (
    <Section
      id="projects"
      className="
        relative
        overflow-hidden
        bg-[#061A33]
      "
    >
      <div
        className="
    absolute
    inset-x-0
    top-0
    h-32
    bg-gradient-to-b
    from-white
    to-transparent
  "
      />
      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-24
          w-[350px]
h-[350px]
md:w-[550px]
md:h-[550px]
xl:w-[700px]
xl:h-[700px]
blur-[120px]
md:blur-[160px]
          -translate-x-1/2
          rounded-full
          bg-cyan-400/10
         
        "
      />

      <Container className="relative z-10">
        <ProjectsHeader />

        <FeaturedProject />
        <ProjectGrid />
      </Container>
    </Section>
  );
}
