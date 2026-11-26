"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import { navigation } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface MobileNavProps {
  open: boolean;
  close: () => void;
}

export default function MobileNav({ open, close }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.25 }}
          className="absolute left-0 right-0 top-[88px]"
        >
          <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-2xl backdrop-blur-2xl">
            <ul className="space-y-5">
              {navigation.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block text-lg font-medium text-slate-700 transition-colors hover:text-primary"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <Button className="mt-8 w-full group" size="lg">
              Get a Quote
              <ArrowRight className="ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
