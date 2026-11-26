"use client";

import { Button, ButtonProps } from "@/components/ui/button";

import { useRef } from "react";

export default function PremiumButton({
  children,
  className,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    ref.current.style.setProperty("--x", `${e.clientX - rect.left}px`);

    ref.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <Button
      ref={ref}
      data-cursor
      onMouseMove={handleMove}
      className={`
        group
        relative
        overflow-hidden
        ${className}
      `}
      {...props}
    >
      {/* Cursor Glow */}

      <span
        className="
          pointer-events-none
          absolute
          h-44
          w-44
          rounded-full
          bg-cyan-300/30
          opacity-0
          blur-2xl
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          left: "calc(var(--x) - 88px)",
          top: "calc(var(--y) - 88px)",
        }}
      />

      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Button>
  );
}
