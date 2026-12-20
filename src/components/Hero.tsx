"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Sparkles } from "lucide-react";
import { HERO_IMAGE_URL } from "@/lib/seed-data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Background Photography with Subtle Zoom */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE_URL}
          alt="Candlelit dining room inside L'Atelier Dar in Casablanca"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Layered Atmospheric Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/55 to-obsidian"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,157,92,0.12)_0%,rgba(18,16,14,0.35)_52%,rgba(18,16,14,0.88)_100%)]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pb-20 pt-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-obsidian/50 px-5 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light">
            Moroccan-Mediterranean Fine Dining
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-cream sm:text-6xl lg:text-[76px]"
        >
          Where Tradition Meets{" "}
          <span className="italic text-gold">Modern Gastronomy</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.38 }}
          className="mt-7 max-w-2xl text-base font-light leading-relaxed text-sand/90 sm:text-lg"
        >
          An intimate culinary sanctuary in Casablanca celebrating heirloom Atlas spices,
          coastal Atlantic harvests, and contemporary French technique over warm brass
          candlelight.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.52 }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <a
            href="#reservations"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-gold-gradient px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:w-auto"
          >
            Reserve a Table
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#menu"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm border border-cream/30 bg-obsidian/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold sm:w-auto"
          >
            Explore Menu
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-sand/75"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            Gauthier, Casablanca
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/60 sm:inline-block" />
          <span>Open Tue–Sun · Dinner &amp; Lunch</span>
          <span className="hidden h-1 w-1 rounded-full bg-gold/60 sm:inline-block" />
          <span>Tasting Menu Available</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.7 }}
        aria-label="Scroll to our story"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-sand/65 transition-colors hover:text-gold"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.a>
    </section>
  );
}
