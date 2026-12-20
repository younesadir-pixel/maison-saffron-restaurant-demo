"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ChefHat,
  Flame,
  Leaf,
  RefreshCw,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { MENU_CATEGORIES, type MenuCategoryLabel, type MenuItemDTO } from "@/lib/types";

type FilterOption = "All" | MenuCategoryLabel;
const FILTER_TABS: FilterOption[] = ["All", ...MENU_CATEGORIES];

function getBadgeStyle(badge: string) {
  const lower = badge.toLowerCase();
  if (lower.includes("spicy")) {
    return {
      className: "border-terracotta/50 bg-terracotta/20 text-[#F2B594]",
      icon: Flame,
    };
  }
  if (lower.includes("veg") || lower.includes("vegan")) {
    return {
      className: "border-emerald-500/35 bg-emerald-500/15 text-emerald-200",
      icon: Leaf,
    };
  }
  if (lower.includes("chef") || lower.includes("special")) {
    return {
      className: "border-gold/55 bg-gold/20 text-gold-light",
      icon: ChefHat,
    };
  }
  return {
    className: "border-cream/20 bg-obsidian/70 text-sand",
    icon: Sparkles,
  };
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [items, setItems] = useState<MenuItemDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMenu = useCallback(async (category: FilterOption) => {
    setLoading(true);
    setError(null);
    try {
      const query =
        category === "All" ? "" : `?category=${encodeURIComponent(category)}`;
      const response = await fetch(`/api/menu${query}`, { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Could not load menu items. Please try again.");
      }
      const data = (await response.json()) as { items?: MenuItemDTO[] };
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred while loading the menu."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenu(activeCategory);
  }, [activeCategory, fetchMenu]);

  return (
    <section
      id="menu"
      className="relative border-y border-border/60 bg-espresso py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 gold-hairline"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Seasonal Carte
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-4 font-serif text-3xl font-normal text-cream sm:text-5xl">
            Curated <span className="italic text-gold">Signatures</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Prepared fresh every evening using Taliouine saffron, cold-pressed argan oil,
            and coastal Moroccan harvests. All prices are in Moroccan Dirhams (MAD).
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 sm:px-6 ${
                  isActive ? "text-obsidian" : "text-sand/80 hover:text-cream"
                }`}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient shadow-glow"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Menu Grid */}
        <div className="mt-12 min-h-[340px]">
          {error ? (
            <div className="mx-auto flex max-w-md flex-col items-center rounded-sm border border-terracotta/40 bg-surface p-8 text-center">
              <AlertCircle className="h-8 w-8 text-terracotta" />
              <p className="mt-3 text-sm text-cream">{error}</p>
              <button
                type="button"
                onClick={() => fetchMenu(activeCategory)}
                className="mt-5 inline-flex items-center gap-2 rounded-sm border border-gold/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-sm border border-border bg-surface animate-pulse"
                >
                  <div className="aspect-[16/10] w-full bg-surface-elevated" />
                  <div className="space-y-3 p-6">
                    <div className="flex justify-between gap-4">
                      <div className="h-5 w-2/3 rounded bg-surface-elevated" />
                      <div className="h-5 w-16 rounded bg-surface-elevated" />
                    </div>
                    <div className="h-3.5 w-full rounded bg-surface-elevated" />
                    <div className="h-3.5 w-4/5 rounded bg-surface-elevated" />
                  </div>
                </div>
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-sm border border-border bg-surface py-16 text-center">
              <UtensilsCrossed className="h-8 w-8 text-gold/70" />
              <p className="mt-4 font-serif text-xl text-cream">
                No dishes found in this category.
              </p>
              <p className="mt-1 text-sm text-muted">
                Please choose another tab to explore our seasonal offerings.
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col overflow-hidden rounded-sm border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-card"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent"
                      />
                      {/* Category Tag */}
                      <span className="absolute left-3.5 top-3.5 rounded-sm border border-cream/15 bg-obsidian/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-sand backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl font-medium leading-snug text-cream transition-colors group-hover:text-gold-light">
                          {item.name}
                        </h3>
                        <span className="shrink-0 whitespace-nowrap font-serif text-lg font-semibold text-gold">
                          {item.price}{" "}
                          <span className="font-sans text-[11px] font-medium uppercase tracking-wider text-gold/80">
                            DH
                          </span>
                        </span>
                      </div>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>

                      {item.badges.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                          {item.badges.map((badge) => {
                            const { className, icon: BadgeIcon } = getBadgeStyle(badge);
                            return (
                              <span
                                key={badge}
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${className}`}
                              >
                                <BadgeIcon className="h-3 w-3" />
                                {badge}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Footer note under menu */}
        <p className="mt-12 text-center text-xs italic text-muted">
          Please inform our team of any allergies or dietary preferences when reserving your
          table. A 100% halal dining experience.
        </p>
      </div>
    </section>
  );
}
