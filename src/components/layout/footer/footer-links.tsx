import Link from "next/link";

import { footerLinks } from "./footer-data";

export default function FooterLinks() {
  return (
    <div className="grid grid-cols-2 gap-12">
      {footerLinks.map((group) => (
        <div key={group.title}>
          <h3 className="mb-6 text-lg font-bold text-white">{group.title}</h3>

          <ul className="space-y-4">
            {group.links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="
                    text-slate-300
                    transition-colors
                    hover:text-cyan-300
                  "
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
