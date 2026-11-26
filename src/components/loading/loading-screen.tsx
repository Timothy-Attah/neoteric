"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import LoadingLogo from "./loading-logo";
import LoadingProgress from "./loading-progress";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{
            opacity: 0,
            scale: 1.03,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-[#04172D]
          "
        >
          {/* Blueprint Grid */}

          <div
            className="
              absolute
              inset-0
              opacity-[0.05]
              [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)]
              [background-size:40px_40px]
            "
          />

          {/* Glow */}

          <div className="absolute h-[500px] w-[500px] rounded-full bg-cyan-400/10 blur-[150px]" />

          <div className="relative flex flex-col items-center">
            <LoadingLogo />

            <LoadingProgress />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
