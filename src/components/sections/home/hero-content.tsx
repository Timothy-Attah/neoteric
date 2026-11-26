"use client";

import { motion } from "framer-motion";
import HeroButtons from "./hero-buttons";
import HeroStats from "./hero-stats";
import { fadeUp } from "@/lib/animations";

export default function HeroContent() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
      {/* Badge */}

      <motion.span
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-md"
      >
        Engineering • Construction • Facility Management
      </motion.span>

      {/* Heading */}

      <motion.h1
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}

        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="max-w-5xl font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-7xl"
      >
        Engineering the Future.
        <br />
        Building with Confidence.
      </motion.h1>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-8 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl"
      >
        From engineering and construction to facility management, we deliver
        reliable solutions that keep businesses, industries and communities
        moving forward.
      </motion.p>

      <HeroButtons />

      <HeroStats />
    </div>
  );
}
