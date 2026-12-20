"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShieldCheck, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Reservations", href: "#reservations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/80 bg-obsidian/90 py-3.5 backdrop-blur-xl shadow-lg shadow-black/30"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="L'Atelier Dar home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-serif text-sm font-semibold tracking-wider text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
              LD
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-medium tracking-wide text-cream sm:text-[22px]">
                L&apos;Atelier <span className="italic text-gold">Dar</span>
              </span>
              <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-sand/75">
                Casablanca
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[13px] font-medium uppercase tracking-[0.18em] text-sand/85 transition-colors hover:text-cream"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-gold"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </Link>
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#reservations"
              className="hidden rounded-sm bg-gold-gradient px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:inline-flex"
            >
              Book a Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-espresso/80 text-cream transition-colors hover:border-gold/60 hover:text-gold lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-center gap-2 px-8 pt-16"
              aria-label="Mobile navigation"
            >
              <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-gold/80">
                Navigation
              </p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-border/70 py-4 font-serif text-3xl text-cream transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 border-b border-border/70 py-4 text-sm font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-gold"
              >
                <ShieldCheck className="h-4 w-4 text-gold" />
                Owner Dashboard
              </Link>

              <a
                href="#reservations"
                onClick={() => setMobileOpen(false)}
                className="mt-8 inline-flex items-center justify-center rounded-sm bg-gold-gradient px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-glow"
              >
                Book a Table
              </a>

              <div className="mt-8 text-xs leading-relaxed text-muted">
                <p>24 Rue Jean Jaurès, Quartier Gauthier, Casablanca</p>
                <p className="mt-1">Daily · 12:30 – 15:00 &amp; 19:00 – 23:30</p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
