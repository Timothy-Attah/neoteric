"use client";

import { motion } from "framer-motion";

import ProjectCard from "./project-card";
import { projects } from "./projects-data";

export default function ProjectGrid() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      className="
    mt-20
    grid
    gap-8
    md:grid-cols-2
    xl:grid-cols-4
"
    >
      {projects.map((project) => (
        <motion.div
          key={project.title}
          variants={{
            hidden: {
              opacity: 0,
              y: 40,
            },
            show: {
              opacity: 1,
              y: 0,
            },
          }}
        >
          <ProjectCard {...project} />
        </motion.div>
      ))}
    </motion.div>
  );
}
