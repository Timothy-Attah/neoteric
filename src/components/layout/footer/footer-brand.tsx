import Logo from "@/components/layout/Logo";

import FooterSocials from "./footer-socials";

export default function FooterBrand() {
  return (
    <div>
      <Logo />

      <p className="mt-8 max-w-sm leading-8 text-slate-300">
        Delivering innovative engineering, construction and facility management
        solutions with precision, safety and long-term value.
      </p>

      <FooterSocials />
    </div>
  );
}
