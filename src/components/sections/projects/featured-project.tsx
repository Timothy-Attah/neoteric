"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import ProjectImage from "./project-image";
import ProjectTag from "./project-tag";
import { featuredProject } from "./projects-data";

export default function FeaturedProject() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="
        mt-20
        grid
        gap-12
        items-center
        lg:grid-cols-2
      "
    >
      {/* Image */}

      <ProjectImage
        src={featuredProject.image}
        alt={featuredProject.title}
      />

      {/* Content */}

      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
          {featuredProject.category}
        </p>

        <h3 className="mt-5 text-4xl font-heading font-bold leading-tight text-white lg:text-5xl">
          {featuredProject.title}
        </h3>

        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
          {featuredProject.description}
        </p>

        {/* Tags */}

        <div className="mt-8 flex flex-wrap gap-3">
          {featuredProject.tags.map((tag) => (
            <ProjectTag
              key={tag}
              text={tag}
            />
          ))}
        </div>

        {/* CTA */}

        <Button
          size="lg"
          className="mt-10 bg-cyan-400 text-slate-950 hover:bg-cyan-300"
        >
          View Project

          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}
