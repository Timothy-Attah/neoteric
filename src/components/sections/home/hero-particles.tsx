"use client";

import { motion } from "framer-motion";

const particles = [
  { top: "15%", left: "12%", size: 18, duration: 8 },
  { top: "25%", left: "80%", size: 14, duration: 6 },
  { top: "55%", left: "22%", size: 15, duration: 10 },
  { top: "70%", left: "72%", size: 12, duration: 9 },
  { top: "82%", left: "40%", size: 7, duration: 7 },
  { top: "38%", left: "55%", size: 9, duration: 11 },
];

export default function HeroParticles() {
  return (
    <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="
            absolute
            z-10
            rounded-full
            bg-cyan-300
            shadow-[0_0_30px_rgba(34,211,238,.9)]
            "
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            opacity: [0.25, 0.7, 0.25],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
