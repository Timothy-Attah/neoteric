'use client';

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import Container from "@/components/container";
import PremiumButton from "@/components/premium-button";

export default function NotFound() {
  return (
    <motion.main
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        bg-[linear-gradient(135deg,#071C36,#0B2E59,#144C8C)]
        relative
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(34,211,238,.12),transparent_65%)]
        "
      />

      <Container className="relative z-10 text-center">
        {/* 404 */}

        <p className="text-8xl font-black tracking-tight text-cyan-300 md:text-[10rem]">
          404
        </p>

        {/* Heading */}

        <h1 className="mt-6 text-4xl font-bold text-white md:text-6xl">
          Page Not Found
        </h1>

        {/* Description */}

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist, may have been
          moved, or the URL might be incorrect.
        </p>

        {/* Button */}

        <div className="mt-12 flex justify-center">
          <Link href="/">
            <PremiumButton size="lg">
              Back to Homepage
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </PremiumButton>
          </Link>
        </div>
      </Container>
    </motion.main>
  );
}
