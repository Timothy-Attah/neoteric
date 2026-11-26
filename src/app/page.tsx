"use client";

import { useScrollSpy } from "@/hooks/use-scroll-spy";
import About from "@/components/sections/about/about";
import Contact from "@/components/sections/contact/contact";
import Hero from "@/components/sections/home/hero";
import WhyNeoteric from "@/components/sections/home/why-neoteric";
import FeaturedProjects from "@/components/sections/projects/featured-projects";
import Services from "@/components/sections/services/services";
import Testimonials from "@/components/sections/testimonials/testimonials";
import WhyChoose from "@/components/sections/why-choose-us/why-choose";



export default function HomePage() {
  useScrollSpy();

  return (
    <main id="home">
      <Hero />
      <WhyNeoteric />
      <About />
      <Services />
      <FeaturedProjects />
      <WhyChoose />
      <Testimonials />
      <Contact />
    </main>
  );
}
