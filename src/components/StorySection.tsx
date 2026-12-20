"use client";

import { motion } from "framer-motion";
import { Award, Leaf, Star } from "lucide-react";
import { STORY_IMAGE_PRIMARY, STORY_IMAGE_SECONDARY } from "@/lib/seed-data";

const STATS = [
  {
    icon: Award,
    value: "15+",
    label: "Years of Culinary Craft",
  },
  {
    icon: Star,
    value: "4.9★",
    label: "Verified Guest Rating",
  },
  {
    icon: Leaf,
    value: "100%",
    label: "Organic Local Sourcing",
  },
];

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-obsidian py-24 sm:py-32"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Stacked Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:mx-0">
              {/* Ornamental gold border frame */}
              <div
                aria-hidden="true"
                className="absolute -left-4 -top-4 hidden h-full w-full rounded-sm border border-gold/25 sm:block"
              />

              <div className="relative overflow-hidden rounded-sm border border-border bg-espresso shadow-card">
                <img
                  src={STORY_IMAGE_PRIMARY}
                  alt="Chef preparing fine Moroccan-Mediterranean dish at L'Atelier Dar"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/65 via-transparent to-transparent"
                />
              </div>

              {/* Overlapping Inset Detail Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-4 flex items-center gap-4 rounded-sm border border-gold/30 bg-espresso/95 p-3 shadow-card backdrop-blur-md sm:absolute sm:-bottom-8 sm:-right-8 sm:mt-0 sm:w-64 sm:flex-col sm:items-stretch sm:p-2.5"
              >
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-sm sm:h-32 sm:w-full">
                  <img
                    src={STORY_IMAGE_SECONDARY}
                    alt="Seasonal Moroccan spices and artisan table spread"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:px-2 sm:py-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                    Chef&apos;s Philosophy
                  </p>
                  <p className="mt-1 font-serif text-sm italic leading-snug text-cream">
                    &ldquo;Respect the harvest, temper the spice, honor every guest.&rdquo;
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Editorial Copy & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                Our Story
              </span>
            </div>

            <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.12] text-cream sm:text-5xl">
              Rooted in Moroccan Heritage,{" "}
              <span className="italic text-gold">Refined by the Sea</span>
            </h2>

            <p className="mt-6 text-[15px] leading-relaxed text-sand/85 sm:text-base">
              Conceived by Executive Chef <strong className="font-medium text-cream">Amine El Idrissi</strong>{" "}
              after a decade leading kitchens across Marseille and Marrakech,{" "}
              <span className="italic text-cream">L&apos;Atelier Dar</span> brings together the
              generosity of a traditional Moroccan table and the precision of contemporary
              Mediterranean gastronomy.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              Every morning, our brigade selects line-caught fish from Casablanca&apos;s port,
              first-harvest saffron from Taliouine, wildflower honey from the Middle Atlas,
              and sun-ripened produce from partner family farms in Bouskoura. Each plate is
              composed to be savored slowly—accompanied by glowing brass lanterns and warm,
              unhurried hospitality.
            </p>

            {/* Stat Badges */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.55, delay: 0.15 + idx * 0.1 }}
                    className="rounded-sm border border-border bg-espresso/90 p-5 transition-colors duration-300 hover:border-gold/45"
                  >
                    <Icon className="h-4 w-4 text-gold" />
                    <p className="mt-3 font-serif text-3xl font-medium text-cream">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Signature Line */}
            <div className="mt-10 flex items-center gap-4 border-t border-border/80 pt-6">
              <div>
                <p className="font-serif text-xl italic text-gold-light">Amine El Idrissi</p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Chef-Patron &amp; Founder
                </p>
              </div>
              <span className="ml-auto hidden text-right text-[11px] uppercase tracking-[0.2em] text-sand/70 sm:block">
                Est. 2019 · Gauthier District
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
