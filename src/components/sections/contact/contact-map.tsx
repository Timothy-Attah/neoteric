"use client";

import { motion } from "framer-motion";

export default function ContactMap() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="
        overflow-hidden
        rounded-[32px]
        shadow-2xl
        min-h-[620px]
      "
    >
      <iframe
        title="Office Location"
        src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
        loading="lazy"
        className="h-full w-full border-0"
      />
    </motion.div>
  );
}
