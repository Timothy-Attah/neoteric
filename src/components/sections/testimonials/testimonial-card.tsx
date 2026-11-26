"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  review: string;
  name: string;
  role: string;
  company: string;
}

export default function TestimonialCard({
  review,
  name,
  role,
  company,
}: TestimonialCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -8,
      }}
      className="
        w-[360px]
        rounded-[30px]
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-xl
      "
    >
      <Quote className="text-cyan-300" size={32} />

      <p className="mt-6 leading-8 text-slate-300">&quot;{review}&quot;</p>

      <div className="mt-8">
        <h4 className="font-semibold text-white">{name}</h4>

        <p className="text-sm text-slate-400">{role}</p>

        <p className="text-xs text-cyan-300">{company}</p>
      </div>
    </motion.article>
  );
}
