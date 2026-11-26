"use client";

import { ArrowRight, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

import ServiceIcon from "./service-icon";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function ServiceCard({
  title,
  description,
  icon,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-500
        hover:border-cyan-300
        hover:shadow-2xl
      "
    >
      <div
        className="
    pointer-events-none
    absolute
    left-1/2
    top-32
    w-[350px]
    h-[350px]
    md:w-[550px]
    md:h-[550px]
    xl:w-[700px]
    xl:h-[700px]
    blur-[120px]
    md:blur-[160px]
    -translate-x-1/2
    rounded-full
    bg-cyan-300/10
    
  "
      />
      {/* Hover Glow */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-cyan-100/40
          via-transparent
          to-blue-100/40
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative z-10">
        <ServiceIcon icon={icon} />

        <h3 className="mt-8 text-2xl font-bold text-slate-900">{title}</h3>

        <p className="mt-5 leading-8 text-slate-600">{description}</p>

        <button
          className="
            mt-8
            inline-flex
            items-center
            gap-2
            font-semibold
            text-primary
          "
        >
          Learn More
          <ArrowRight
            className="
              transition-transform
              duration-300
              group-hover:translate-x-2
            "
            size={18}
          />
        </button>
      </div>
    </motion.div>
  );
}
