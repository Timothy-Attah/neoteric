"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { useEffect, useState } from "react";

export default function Cursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, {
    stiffness: 220,
    damping: 24,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 220,
    damping: 24,
  });

  useEffect(() => {
    if (window.innerWidth < 1024) return;
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const enter = () => setHovering(true);
    const leaveHover = () => setHovering(false);

    const elements = document.querySelectorAll("[data-cursor]");

    elements.forEach((element) => {
      element.addEventListener("mouseenter", enter);
      element.addEventListener("mouseleave", leaveHover);
    });

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);

      elements.forEach((element) => {
        element.removeEventListener("mouseenter", enter);
        element.removeEventListener("mouseleave", leaveHover);
      });
    };
  }, []);

  return (
    <>
      {/* Outer Ring */}

      <motion.div
        style={{
          left: ringX,
          top: ringY,
        }}
        animate={{
          scale: hovering ? 1.8 : visible ? 1 : 0,
          opacity: visible ? 1 : 0,
        }}
        className="
          pointer-events-none
          fixed
          z-[9999]
          hidden
          lg:block
          h-10
          w-10
          rounded-full
          border
          border-cyan-300/70
          -translate-x-1/2
          -translate-y-1/2
        "
      />

      {/* Center Dot */}

      <motion.div
        style={{
          left: mouseX,
          top: mouseY,
        }}
        animate={{
          scale: visible ? 1 : 0,
          opacity: visible ? 1 : 0,
        }}
        className="
          pointer-events-none
          fixed
          z-[10000]
          hidden
          lg:block
          h-2.5
          w-2.5
          rounded-full
          bg-cyan-300
          shadow-[0_0_20px_rgba(34,211,238,.9)]
          -translate-x-1/2
          -translate-y-1/2
        "
      />
    </>
  );
}
