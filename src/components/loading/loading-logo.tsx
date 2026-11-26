"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function LoadingLogo() {
  return (
    <motion.div
      initial={{
        scale: 0.7,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="flex flex-col items-center"
    >
      <div className="relative h-24 w-24 overflow-hidden rounded-3xl shadow-2xl">
        <Image
          src="/images/logo.jpg"
          alt="Neoteric"
          fill
          priority
          className="object-cover"
        />
      </div>

      <h2 className="mt-6 font-heading text-3xl font-bold tracking-wide text-white">
        NEOTERIC
      </h2>

      <p className="mt-2 text-slate-400">Engineering Excellence</p>
    </motion.div>
  );
}
