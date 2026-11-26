"use client";

import { navigation } from "@/constants/navigation";
import NavLink from "./NavLink";
import { useNavigation } from "@/context/navigation-context";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DesktopNav() {
  const { activeSection } = useNavigation();

  return (
    <ul className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) => (
        <li key={item.title}>
          <Link
            data-cursor
            href={item.href}
            className={`
    relative
    rounded-full
    px-4
    py-2
    text-sm
    font-medium
    transition-all
    duration-300
    hover:tracking-[0.03em]

    ${
      activeSection === item.href.replace("#", "")
        ? `
          bg-primary/10
          text-primary
        `
        : `
          text-slate-600
          hover:text-primary
          hover:bg-slate-100
        `
    }
  `}
          >
            {activeSection === item.href.replace("#", "") && (
              <motion.div
                layoutId="active-pill"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 35,
                }}
                className="
      absolute
      inset-0
      -z-10
      rounded-full
      bg-primary/10
      border
      border-primary/10
    "
              />
            )}
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
