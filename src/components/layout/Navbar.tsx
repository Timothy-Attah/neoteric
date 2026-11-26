"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";


import MobileNav from "./MobileNav";
import MobileMenuButton from "./MobileMenuButton";

import { ArrowRight } from "lucide-react";

import Container from "@/components/container";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import { Button } from "@/components/ui/button";
import PremiumButton from "../premium-button";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <motion.header
      initial={false}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className={`
    fixed
left-0
right-0
overflow-hidden
    inset-x-0
    z-50
    transition-all
    duration-500
    ${scrolled ? "top-3" : "top-6"}
  `}
    >
      <Container
        className={`
    transition-all
    duration-500
    ${scrolled ? "max-w-6xl" : "max-w-7xl"}
  `}
      >
        <motion.div
          initial={{
            opacity: 0,
            y: -30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          <motion.nav
            animate={{
              height: scrolled ? 68 : 76,
            }}
            transition={{
              duration: 0.35,
            }}
            className={`
    flex
    items-center
    justify-between
    rounded-2xl
    px-6

    transition-all
    duration-300

    ${
      scrolled
        ? `
          border border-white/15
          bg-white/90
          shadow-2xl
          backdrop-blur-2xl
        `
        : `
          border border-slate-200/70
          bg-white/70
          backdrop-blur-xl
          shadow-lg
        `
    }
  `}
          >
            <motion.div
              whileHover={{
                scale: 1.04,
                rotate: -2,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 18,
              }}
              animate={{
                scale: scrolled ? 0.94 : 1,
              }}
              className="justify-self-start"
            >
              <Logo />
            </motion.div>

            <div className="justify-self-center">
              <DesktopNav />
            </div>

            <motion.div
              animate={{
                scale: scrolled ? 0.95 : 1,
              }}
              className="justify-self-end"
            >
              <PremiumButton size="lg" className="group hidden lg:inline-flex">
                Get a Quote
                <ArrowRight className="ml-1 transition-transform duration-300 group-hover:translate-x-1" />
              </PremiumButton>

              <MobileMenuButton
                open={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
              />
            </motion.div>
          </motion.nav>
          <MobileNav open={mobileOpen} close={() => setMobileOpen(false)} />
        </motion.div>
      </Container>
    </motion.header>
  );
}
