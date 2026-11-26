"use client";

import { motion } from "framer-motion";

import WhyCard from "./why-card";
import { whyChoose } from "./why-data";

export default function WhyGrid() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
      className="
        mt-20
        grid
        gap-8
        md:grid-cols-2
        xl:grid-cols-3
      "
    >
      {whyChoose.map((item) => (
        <motion.div
          key={item.title}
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
          <WhyCard {...item} />
        </motion.div>
      ))}
    </motion.div>
  );
}
