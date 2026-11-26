import Container from "@/components/container";

import FooterBrand from "./footer-brand";
import FooterBottom from "./footer-bottom";
import FooterLinks from "./footer-links";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#031326]
        pt-28
        pb-10
      "
    >
      <div
        className="
    absolute
    inset-x-0
    top-0
    h-24
    bg-gradient-to-b
    from-[#144C8C]
    to-transparent
  "
      />
      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[500px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-cyan-400/10
          blur-[150px]
        "
      />

      <Container className="relative z-10">
        <div
          className="
            grid
            gap-16
            lg:grid-cols-[1.4fr_1fr]
          "
        >
          <FooterBrand />

          <div
            className="
              grid
              gap-12
              sm:grid-cols-2
            "
          >
            <FooterLinks />

            <div>
              <h3 className="mb-6 text-lg font-bold text-white">Contact</h3>

              <div className="space-y-4 text-slate-300">
                <p>Lagos, Nigeria</p>

                <p>+234 800 000 0000</p>

                <p>hello@neoteric.com</p>
              </div>
            </div>
          </div>
        </div>

        <FooterBottom />
      </Container>
    </footer>
  );
}
