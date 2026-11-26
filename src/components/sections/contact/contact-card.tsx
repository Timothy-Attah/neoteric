"use client";

import { motion } from "framer-motion";

interface ContactCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
}

export default function ContactCard({
  title,
  value,
  icon: Icon,
}: ContactCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/10
        p-8
        backdrop-blur-xl
      "
    >
      <div className="mb-5 text-cyan-300">
        <Icon size={34} />
      </div>

      <h3 className="text-xl font-bold text-white">{title}</h3>

      <p className="mt-3 text-slate-300">{value}</p>
    </motion.div>
  );
}
