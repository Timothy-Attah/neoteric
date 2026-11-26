"use client";

import { motion } from "framer-motion";

export default function LoadingProgress() {
  return (
    <div className="mt-12 w-72">
      <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: "100%",
          }}
          transition={{
            duration: 1.4,
            ease: "easeInOut",
          }}
          className="h-full rounded-full bg-cyan-400"
        />
      </div>

      <p className="mt-4 text-center text-sm tracking-[0.3em] text-slate-500 uppercase">
        Loading
      </p>
    </div>
  );
}
