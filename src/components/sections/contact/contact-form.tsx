"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="
        rounded-[32px]
        bg-white
        p-8
        shadow-2xl
      "
    >
      <h3 className="text-3xl font-heading font-bold text-slate-900">
        Send Us a Message
      </h3>

      <p className="mt-3 text-slate-500">
        Tell us about your project and we&apos;ll get back to you within 24
        hours.
      </p>

      <div className="mt-8 grid gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Full Name
          </label>

          <input
            id="name"
            type="text"
            placeholder="John Doe"
            className="h-14 rounded-xl border border-slate-200 px-5 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            placeholder="john@email.com"
            className="h-14 rounded-xl border border-slate-200 px-5 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone">Phone Number</label>

          <input
            id="phone"
            type="tel"
            className="h-14 rounded-xl border border-slate-200 px-5 outline-none transition focus:border-cyan-400"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="service">Service</label>
          <select
            id="service"
            className="
            h-14
            rounded-xl
            border
            border-slate-200
            px-5
            text-slate-600
            outline-none
            transition
            focus:border-cyan-400
          "
            defaultValue=""
          >
            <option value="" disabled>
              Select Service
            </option>

            <option>Engineering</option>

            <option>Construction</option>

            <option>Facility Management</option>

            <option>Consultancy</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="message">Project Details</label>

          <textarea
            id="message"
            rows={6}
            placeholder="Tell us about your project..."
            className="rounded-xl border border-slate-200 p-5 outline-none transition focus:border-cyan-400"
          />
        </div>

        <Button size="lg" className="mt-2 bg-primary hover:bg-secondary">
          Request Consultation
        </Button>
      </div>
    </motion.form>
  );
}
