import Container from "@/components/container";
import Section from "@/components/section";

import ContactInfo from "./contact-info";
import ContactForm from "./contact-form";
import ContactMap from "./contact-map";

export default function Contact() {
  return (
    <Section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-[linear-gradient(135deg,#071C36,#0B2E59,#144C8C)]
      "
    >
      <div
        className="
    absolute
    inset-x-0
    top-0
    h-32
    bg-gradient-to-b
    from-[#061A33]
    to-transparent
  "
      />
      {/* Glow */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_60%)]
        "
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <span
            className="
              inline-flex
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-4
              py-2
              text-sm
              font-medium
              text-cyan-300
            "
          >
            Let&apos;s Talk
          </span>

          <h2 className="mt-8 text-5xl font-heading font-bold text-white">
            Ready to Build Something Extraordinary?
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            Whether it&apos;s engineering, construction or facility management, our
            team is ready to deliver reliable solutions tailored to your
            business.
          </p>
        </div>

        <ContactInfo />
        <div className="mt-20 grid gap-10 md:grid-cols-1 lg:grid-cols-2">
          <ContactForm />

          <ContactMap />
        </div>
      </Container>
    </Section>
  );
}
