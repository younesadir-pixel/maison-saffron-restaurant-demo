"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/seed-data";

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative border-t border-border/60 bg-espresso py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Guest Voices
            </span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="mt-4 font-serif text-3xl font-normal text-cream sm:text-5xl">
            Moments <span className="italic text-gold">Remembered</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className="relative flex flex-col justify-between rounded-sm border border-border bg-surface p-8 transition-colors duration-300 hover:border-gold/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-gold/30" />
                </div>

                <blockquote className="mt-6 font-serif text-[17px] italic leading-relaxed text-cream/95">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 border-t border-border/70 pt-5">
                <p className="font-medium text-cream">{review.author}</p>
                <p className="mt-0.5 text-xs text-muted">
                  {review.role} · {review.origin}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/80">
                  {review.dateLabel}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
