"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { TIME_SLOTS, createReservationSchema } from "@/lib/validation";
import type { ReservationDTO } from "@/lib/types";

function getDefaultTomorrow(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayIso(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
}

export default function ReservationSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    date: getDefaultTomorrow(),
    time: "20:30",
    guests: "2",
    notes: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<{
    confirmationId: string;
    reservation: ReservationDTO;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const parsed = createReservationSchema.safeParse({
      name: form.name,
      email: form.email,
      phone: form.phone,
      date: form.date,
      time: form.time,
      guests: Number(form.guests),
      notes: form.notes,
    });

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        confirmationId?: string;
        reservation?: ReservationDTO;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ?? "We could not save your reservation. Please try again."
        );
        return;
      }

      if (payload.confirmationId && payload.reservation) {
        setConfirmed({
          confirmationId: payload.confirmationId,
          reservation: payload.reservation,
        });
      }
    } catch {
      setServerError(
        "Network error while submitting your reservation. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!confirmed) return;
    try {
      await navigator.clipboard.writeText(confirmed.confirmationId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  const resetForm = () => {
    setConfirmed(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      date: getDefaultTomorrow(),
      time: "20:30",
      guests: "2",
      notes: "",
    });
    setFieldErrors({});
    setServerError(null);
  };

  const inputBaseClass =
    "w-full rounded-sm border bg-obsidian/90 px-4 py-3 text-sm text-cream placeholder:text-muted/65 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40";

  return (
    <section
      id="reservations"
      className="relative overflow-hidden border-t border-border/60 bg-obsidian py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column — Hospitality Context */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                Reservations
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-normal leading-[1.12] text-cream sm:text-5xl">
              Your Table <span className="italic text-gold">Awaits</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-sand/85">
              Join us for lunch under dappled courtyard light or an intimate candlelit
              dinner. Reservations submitted here are saved directly to our dining room
              ledger and receive an instant booking reference.
            </p>

            <div className="mt-10 space-y-5 border-t border-border pt-8">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/30 bg-gold/10 text-gold">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                    Service Hours
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Tue – Sun · Lunch 12:30 – 15:00
                    <br />
                    Tue – Sun · Dinner 19:00 – 23:30 (Closed Mondays)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/30 bg-gold/10 text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                    Location
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    24 Rue Jean Jaurès, Quartier Gauthier
                    <br />
                    Casablanca 20250, Morocco · Valet Parking
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/30 bg-gold/10 text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                    Private Dining &amp; Concierge
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    +212 5 22 48 91 00 · concierge@latelierdar.ma
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Interactive Reservation Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-espresso p-6 shadow-card sm:p-10">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px gold-hairline"
              />

              <AnimatePresence mode="wait">
                {confirmed ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="py-6 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                      Reservation Request Received
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-cream">
                      Merci, {confirmed.reservation.name.split(" ")[0]}.
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                      Your table request is now pending review by our maître d&apos;. Please
                      keep your booking reference below for check-in or updates.
                    </p>

                    {/* Booking Reference Box */}
                    <div className="mx-auto mt-7 flex max-w-sm items-center justify-between rounded-sm border border-gold/40 bg-obsidian px-5 py-4">
                      <div className="text-left">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                          Booking Reference
                        </span>
                        <p className="mt-0.5 font-mono text-2xl font-semibold tracking-wider text-gold">
                          {confirmed.confirmationId}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-3 py-2 text-xs font-medium text-cream transition-colors hover:border-gold hover:text-gold"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    {/* Details Summary */}
                    <dl className="mx-auto mt-7 grid max-w-md grid-cols-3 gap-3 rounded-sm border border-border bg-surface/60 p-4 text-center text-xs">
                      <div>
                        <dt className="uppercase tracking-[0.16em] text-muted">Date</dt>
                        <dd className="mt-1 font-medium text-cream">
                          {confirmed.reservation.date}
                        </dd>
                      </div>
                      <div className="border-x border-border/80">
                        <dt className="uppercase tracking-[0.16em] text-muted">Time</dt>
                        <dd className="mt-1 font-medium text-cream">
                          {confirmed.reservation.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="uppercase tracking-[0.16em] text-muted">Guests</dt>
                        <dd className="mt-1 font-medium text-cream">
                          {confirmed.reservation.guests}{" "}
                          {confirmed.reservation.guests === 1 ? "Guest" : "Guests"}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 inline-flex items-center justify-center rounded-sm border border-gold/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      Make Another Reservation
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="mb-6">
                      <h3 className="font-serif text-2xl text-cream">Book a Table</h3>
                      <p className="mt-1 text-xs text-muted">
                        All fields marked with * are required. For parties over 16, call our
                        concierge.
                      </p>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-sm border border-terracotta/50 bg-terracotta/15 p-4 text-sm text-[#F5C1A5]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          Full Name *
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Salma Benjelloun"
                          value={form.name}
                          onChange={(e) => handleFieldChange("name", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.name ? "border-terracotta" : "border-border"
                          }`}
                        />
                        {fieldErrors.name && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-email"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          Email Address *
                        </label>
                        <input
                          id="res-email"
                          type="email"
                          autoComplete="email"
                          placeholder="salma@example.com"
                          value={form.email}
                          onChange={(e) => handleFieldChange("email", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.email ? "border-terracotta" : "border-border"
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Phone & Guests */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-phone"
                          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+212 6 00 00 00 00"
                          value={form.phone}
                          onChange={(e) => handleFieldChange("phone", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.phone ? "border-terracotta" : "border-border"
                          }`}
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-guests"
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          <Users className="h-3.5 w-3.5 text-gold" />
                          Number of Guests *
                        </label>
                        <select
                          id="res-guests"
                          value={form.guests}
                          onChange={(e) => handleFieldChange("guests", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.guests ? "border-terracotta" : "border-border"
                          }`}
                        >
                          {Array.from({ length: 12 }).map((_, i) => {
                            const count = i + 1;
                            return (
                              <option key={count} value={count} className="bg-obsidian">
                                {count} {count === 1 ? "Guest" : "Guests"}
                              </option>
                            );
                          })}
                          <option value="14" className="bg-obsidian">
                            14 Guests (Private Table)
                          </option>
                          <option value="16" className="bg-obsidian">
                            16 Guests (Private Salon)
                          </option>
                        </select>
                        {fieldErrors.guests && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.guests}</p>
                        )}
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          Date *
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          min={getTodayIso()}
                          value={form.date}
                          onChange={(e) => handleFieldChange("date", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.date ? "border-terracotta" : "border-border"
                          }`}
                        />
                        {fieldErrors.date && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.date}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-time"
                          className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                        >
                          <Clock className="h-3.5 w-3.5 text-gold" />
                          Seating Time *
                        </label>
                        <select
                          id="res-time"
                          value={form.time}
                          onChange={(e) => handleFieldChange("time", e.target.value)}
                          className={`${inputBaseClass} ${
                            fieldErrors.time ? "border-terracotta" : "border-border"
                          }`}
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot} className="bg-obsidian">
                              {slot}
                            </option>
                          ))}
                        </select>
                        {fieldErrors.time && (
                          <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.time}</p>
                        )}
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label
                        htmlFor="res-notes"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
                      >
                        Special Requests / Dietary Notes
                      </label>
                      <textarea
                        id="res-notes"
                        rows={3}
                        placeholder="Anniversary celebration, corner table preference, food allergies..."
                        value={form.notes}
                        onChange={(e) => handleFieldChange("notes", e.target.value)}
                        className={`${inputBaseClass} resize-none ${
                          fieldErrors.notes ? "border-terracotta" : "border-border"
                        }`}
                      />
                      {fieldErrors.notes && (
                        <p className="mt-1.5 text-xs text-[#F2B594]">{fieldErrors.notes}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2.5 rounded-sm bg-gold-gradient px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Confirming Request...
                        </>
                      ) : (
                        "Request Table Reservation"
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
