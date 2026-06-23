"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-[url('/images/hero.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 via-slate-900/70 to-slate-950/85" />

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-white"
        >
          <span className="px-4 py-2 rounded-full bg-white/10">
            Admissions Open 2026-27
          </span>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
            Nurturing Young Minds For A Better Tomorrow
          </h1>

          <p className="mt-6 text-lg text-slate-200 max-w-2xl">
            Blue Buds School empowers students through academic excellence, innovation, leadership, discipline and holistic development in a safe and inspiring learning environment.
          </p>

          <div className="flex gap-4 mt-8">
            <Button asChild size="lg">
              <Link href="/admissions">
                Apply Now
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}