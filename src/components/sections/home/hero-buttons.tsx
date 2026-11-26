"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeUp, scaleUp } from "@/lib/animations";

export default function HeroButtons() {
  return (
    <motion.div
       variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
     
      className="mt-12 flex flex-col items-center gap-5 sm:flex-row"
    >
      <Button data-cursor size="lg" className="group h-14 rounded-full px-8 text-base">
        Request a Consultation
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </Button>

      <Button data-cursor
        variant="secondary"
        size="lg"
        className="group h-14 rounded-full border-white/20 bg-white/10 px-8 text-base text-white backdrop-blur-md hover:bg-white/15"
      >
        View Our Projects
        <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </Button>
    </motion.div>
  );
}
