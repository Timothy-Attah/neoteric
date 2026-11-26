import Container from "@/components/container";
import HeroBackground from "./hero-background";
import HeroContent from "./hero-content";
import HeroParticles from "./hero-particles";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        isolate
        overflow-hidden
        pt-40
        pb-28
        lg:pt-48
        lg:pb-36
      "
    >
      {/* Background Layers */}
      <HeroBackground />
      <HeroParticles />

      {/* Content */}
      <Container>
        <HeroContent />
      </Container>

      {/* Fade Into Next Section */}
      <div
        className="
    pointer-events-none
    absolute
    inset-x-0
    bottom-0
    h-48
    bg-gradient-to-b
    from-transparent
    via-white/40
    to-white
  "
      />
    </section>
  );
}
