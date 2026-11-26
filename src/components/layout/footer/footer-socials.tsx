"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { socials } from "./footer-data";

export default function FooterSocials() {
  return (
    <div className="mt-10 flex items-center gap-4">
      {socials.map((social, index) => {
        const Icon = social.icon;

        return (
          <motion.div
            key={index}
            whileHover={{
              y: -6,
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
          >
            <Link
              href={social.href}
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                border
                border-white/10
                bg-white/5
                text-slate-300
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:bg-cyan-400/10
                hover:text-cyan-300
              "
            >
              <Icon size={20} />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
