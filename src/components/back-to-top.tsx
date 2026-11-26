"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
  });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 500);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () =>
    // window.scrollTo({
    //   top: 0,
    //   behavior: "smooth",
    // });

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    });

  const circumference = 2 * Math.PI * 26;

  const strokeDashoffset = useTransform(progress, [0, 1], [circumference, 0]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          aria-label="Back to top"
          initial={{
            opacity: 0,
            scale: 0.6,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -6, 0],
            boxShadow: [
              "0 0 12px rgba(34,211,238,.15)",
              "0 0 22px rgba(34,211,238,.35)",
              "0 0 12px rgba(34,211,238,.15)",
            ],
          }}
          exit={{
            opacity: 0,
            scale: 0.6,
            y: 20,
          }}
          transition={{
            opacity: {
              duration: 0.3,
            },
            scale: {
              duration: 0.3,
            },
            y: {
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          whileHover={{
            scale: 1.08,
            y: -10,
          }}
          onClick={scrollToTop}
          className="
            fixed
            bottom-8
            right-8
            z-50
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            border
            border-white/20

            bg-cyan-500/50
            backdrop-blur-xl
            shadow-xl
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-cyan-800/40
            hover:bg-cyan-800/20
            hover:shadow-cyan-400/30
          "
        >
          <motion.div
            animate={{
              y: [2, -2, 2],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative flex items-center justify-center">
              <svg className="absolute -rotate-90" width="64" height="64">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="rgba(255,255,255,.12)"
                  strokeWidth="2"
                  fill="transparent"
                />

                <motion.circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  fill="transparent"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: circumference,
                    strokeDashoffset,
                  }}
                />
              </svg>
              <motion.div
                animate={{
                  y: [2, -2, 2],
                }}
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                }}
              >
                <ArrowUp size={20} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
