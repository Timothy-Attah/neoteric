"use client";

import { motion } from "framer-motion";

interface WhyCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
}

export default function WhyCard({
  title,
  description,
  icon: Icon,
}: WhyCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -10,
      }}
      transition={{ duration: 0.3 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-slate-200/60
        bg-white/70
        p-8
        shadow-lg
        backdrop-blur-xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-cyan-400/0
          via-cyan-300/5
          to-blue-500/10
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div
        className="
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-primary/10
          text-primary
          transition-all
          duration-500
          group-hover:rotate-6
          group-hover:scale-110
        "
      >
        <Icon size={28} />
      </div>

      <h3 className="relative mt-8 text-2xl font-bold">
        {title}
      </h3>

      <p className="relative mt-4">
        {description}
      </p>
    </motion.article>
  );
}
