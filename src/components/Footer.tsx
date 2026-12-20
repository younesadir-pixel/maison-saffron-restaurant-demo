"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative border-t border-border bg-[#0C0A08] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-serif text-sm font-semibold text-gold">
                LD
              </span>
              <span className="font-serif text-2xl text-cream">
                L&apos;Atelier <span className="italic text-gold">Dar</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Modern Moroccan-Mediterranean fusion dining nestled in Casablanca&apos;s
              Gauthier quarter. Warm candlelight, coastal freshness, and heirloom spices.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-espresso text-sand transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:concierge@latelierdar.ma"
                aria-label="Email L'Atelier Dar"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-espresso text-sand transition-colors hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="tel:+212522489100"
                aria-label="Call L'Atelier Dar"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-espresso text-sand transition-colors hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Visit Us
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" />
                <span>24 Rue Jean Jaurès, Quartier Gauthier, Casablanca 20250</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold/80" />
                <span>+212 5 22 48 91 00</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold/80" />
                <span>concierge@latelierdar.ma</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Hours
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>
                <span className="block text-cream">Tuesday – Thursday</span>
                <span>12:30–15:00 · 19:00–23:30</span>
              </li>
              <li>
                <span className="block text-cream">Friday – Sunday</span>
                <span>12:30–15:30 · 19:00–00:00</span>
              </li>
              <li>
                <span className="block text-sand/70">Monday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Seasonal Invitations
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Receive notes on chef&apos;s tasting nights, harvest menus, and private events.
            </p>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-xs text-gold-light">
                <Check className="h-4 w-4" />
                Thank you for subscribing.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  className="w-full rounded-l-sm border border-border bg-espresso px-3.5 py-2.5 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex shrink-0 items-center justify-center rounded-r-sm bg-gold-gradient px-4 text-obsidian transition-opacity hover:opacity-90"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-8 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} L&apos;Atelier Dar, Casablanca. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#menu" className="transition-colors hover:text-gold">
              Menu
            </a>
            <a href="#reservations" className="transition-colors hover:text-gold">
              Reservations
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-gold/80" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
