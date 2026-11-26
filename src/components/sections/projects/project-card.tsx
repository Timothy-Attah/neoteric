"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
}

export default function ProjectCard({
  title,
  category,
  image,
}: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -10,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      className="
      relative
group
overflow-hidden
rounded-[28px]
border
border-white/10
bg-white
shadow-lg
transition-all
duration-500
hover:border-cyan-300/40
hover:shadow-[0_25px_70px_rgba(0,0,0,0.18)]
"
    >
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={700}
          height={500}
          className="
            h-64
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-[1.08]
            ease-out
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-[#071C36]/95
via-[#071C36]/30
to-transparent

            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />
        <div
          className="
      pointer-events-none
      absolute
      inset-y-0
      -left-1/2
      w-1/2
      -skew-x-12
      bg-gradient-to-r
      from-transparent
      via-white/25
      to-transparent
      opacity-0
      transition-all
      duration-700
      group-hover:left-[130%]
      group-hover:opacity-100
    "
        />
      </div>

      <div className="px-7 pb-7">
        <span
          className="
    text-sm
    font-semibold
    uppercase
    tracking-[0.18em]
    text-primary
    transition-colors
    duration-300
    group-hover:text-cyan-600
  "
        >
          {category}
        </span>

        <h3
          className="
    mt-3
    text-2xl
    font-bold
    transition-colors
    duration-300
    group-hover:text-primary
  "
        >
          {title}
        </h3>

        <button
          className="
    mt-6
    inline-flex
    items-center
    gap-2
    font-semibold
    text-primary
    transition-all
    duration-300
    group-hover:gap-3
  "
        >
          View Project
          <ArrowUpRight
            size={18}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1.5
              group-hover:-translate-y-1.5
              group-hover:rotate-6
            "
          />
        </button>
        <div
          className="
    mt-6
    h-[2px]
    w-0
    rounded-full
    bg-gradient-to-r
    from-cyan-400
    to-blue-500
    transition-all
    duration-500
    group-hover:w-full
  "
        />
      </div>
    </motion.article>
  );
}
