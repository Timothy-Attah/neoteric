"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "150+",
    label: "Projects Delivered",
  },
  {
    number: "20+",
    label: "Years Experience",
  },
  {
    number: "98%",
    label: "Client Satisfaction",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.65 }}
      className="
mt-20
grid
w-full
max-w-3xl
grid-cols-1
gap-4
sm:grid-cols-2
lg:grid-cols-3
"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
          rounded-3xl
          border
          border-white/10
          bg-white/5
          p-8
          backdrop-blur-xl
          transition-all
          duration-500
          hover:-translate-y-2
          hover:border-cyan-400/30
          hover:bg-white/10
          "
        >
          <h3 className="text-3xl font-bold text-white">{stat.number}</h3>

          <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
        </div>
      ))}
    </motion.div>
  );
}
