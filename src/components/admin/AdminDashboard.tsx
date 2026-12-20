"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Database,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type { ReservationDTO, ReservationStatusType, StorageSource } from "@/lib/types";

type StatusFilter = "all" | ReservationStatusType;

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
];

const STATUS_STYLES: Record<ReservationStatusType, string> = {
  pending: "border-gold/50 bg-gold/15 text-gold-light",
  confirmed: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  cancelled: "border-terracotta/45 bg-terracotta/15 text-[#F2B594]",
};

export default function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [demoPasswordHint, setDemoPasswordHint] = useState(false);

  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [reservations, setReservations] = useState<ReservationDTO[]>([]);
  const [source, setSource] = useState<StorageSource>("demo");
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((current) => (current?.text === text ? null : current));
    }, 3200);
  }, []);

  const loadReservations = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const response = await fetch("/api/reservations", { cache: "no-store" });
      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!response.ok) {
        throw new Error("Could not fetch reservations.");
      }
      const data = (await response.json()) as {
        reservations: ReservationDTO[];
        source: StorageSource;
      };
      setReservations(Array.isArray(data.reservations) ? data.reservations : []);
      setSource(data.source ?? "demo");
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : "Failed to load reservations."
      );
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function checkAuth() {
      try {
        const response = await fetch("/api/admin/auth", { cache: "no-store" });
        const data = (await response.json()) as {
          authenticated: boolean;
          demoPasswordHint?: boolean;
        };
        if (!active) return;
        setAuthenticated(Boolean(data.authenticated));
        setDemoPasswordHint(Boolean(data.demoPasswordHint));
        if (data.authenticated) {
          await loadReservations();
        }
      } catch {
        if (active) setAuthenticated(false);
      } finally {
        if (active) setAuthChecked(true);
      }
    }
    checkAuth();
    return () => {
      active = false;
    };
  }, [loadReservations]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setLoginError(data.error ?? "Invalid password.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
      await loadReservations();
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setReservations([]);
  };

  const handleStatusUpdate = async (id: string, status: ReservationStatusType) => {
    setBusyId(id);
    try {
      const response = await fetch(`/api/reservations/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json()) as {
        reservation?: ReservationDTO;
        error?: string;
      };
      if (!response.ok || !data.reservation) {
        throw new Error(data.error ?? "Unable to update status.");
      }
      setReservations((prev) =>
        prev.map((item) => (item.id === id ? data.reservation! : item))
      );
      showToast("success", `Reservation marked as ${status}.`);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to update reservation."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string, code: string) => {
    const confirmed = window.confirm(
      `Permanently delete reservation ${code}? This action cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(id);
    try {
      const response = await fetch(`/api/reservations/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "Unable to delete reservation.");
      }
      setReservations((prev) => prev.filter((item) => item.id !== id));
      showToast("success", `Reservation ${code} deleted.`);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Failed to delete reservation."
      );
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    return reservations.reduce(
      (acc, r) => {
        acc.total += 1;
        acc[r.status] += 1;
        if (r.status !== "cancelled") acc.guests += r.guests;
        return acc;
      },
      { total: 0, pending: 0, confirmed: 0, cancelled: 0, guests: 0 }
    );
  }, [reservations]);

  const filteredReservations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return reservations.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.confirmationCode.toLowerCase().includes(query)
      );
    });
  }, [reservations, statusFilter, searchQuery]);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian text-cream">
        <Loader2 className="h-7 w-7 animate-spin text-gold" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-6 py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,157,92,0.12)_0%,rgba(18,16,14,0)_55%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative w-full max-w-md rounded-sm border border-gold/25 bg-espresso p-8 shadow-card sm:p-10"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
            <Lock className="h-5 w-5" />
          </div>

          <div className="mt-6 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
              L&apos;Atelier Dar · Owner Portal
            </p>
            <h1 className="mt-2 font-serif text-3xl text-cream">Admin Sign In</h1>
            <p className="mt-2 text-sm text-muted">
              Enter your administrator password or PIN to manage reservations.
            </p>
          </div>

          {demoPasswordHint && (
            <div className="mt-5 rounded-sm border border-gold/30 bg-gold/10 px-4 py-3 text-center text-xs text-gold-light">
              Demo mode active: <code className="font-mono font-semibold">ADMIN_PASSWORD</code>{" "}
              is not set, so the default PIN is{" "}
              <code className="font-mono font-semibold">2026</code>.
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-sm border border-terracotta/50 bg-terracotta/15 px-3.5 py-2.5 text-xs text-[#F5C1A5]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-sand"
              >
                Password / PIN
              </label>
              <input
                id="admin-password"
                type="password"
                autoFocus
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-sm border border-border bg-obsidian px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold-gradient px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-all hover:shadow-glow disabled:opacity-70"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Unlock Dashboard"
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-border pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to L&apos;Atelier Dar
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-cream">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-obsidian/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-espresso text-sand transition-colors hover:border-gold hover:text-gold"
              aria-label="Back to restaurant website"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-serif text-xl text-cream sm:text-2xl">
                L&apos;Atelier <span className="italic text-gold">Dar</span>{" "}
                <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-muted">
                  / Reservations
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
                source === "postgresql"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-gold/40 bg-gold/10 text-gold-light"
              }`}
            >
              <Database className="h-3 w-3" />
              {source === "postgresql" ? "PostgreSQL Connected" : "Demo Fallback Store"}
            </span>

            <button
              type="button"
              onClick={loadReservations}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-espresso px-3 py-2 text-xs font-medium text-sand transition-colors hover:border-gold hover:text-gold disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-espresso px-3 py-2 text-xs font-medium text-sand transition-colors hover:border-terracotta hover:text-[#F2B594]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {/* Toast notification */}
        {toast && (
          <div
            role="status"
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-sm border px-4 py-3 text-xs font-medium shadow-card backdrop-blur-md ${
              toast.type === "success"
                ? "border-emerald-500/40 bg-obsidian/95 text-emerald-300"
                : "border-terracotta/50 bg-obsidian/95 text-[#F2B594]"
            }`}
          >
            {toast.type === "success" ? (
              <Check className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {toast.text}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            { label: "Total Bookings", value: counts.total, accent: "text-cream" },
            { label: "Pending", value: counts.pending, accent: "text-gold-light" },
            { label: "Confirmed", value: counts.confirmed, accent: "text-emerald-300" },
            { label: "Cancelled", value: counts.cancelled, accent: "text-[#F2B594]" },
            { label: "Active Covers", value: counts.guests, accent: "text-gold" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-sm border border-border bg-espresso p-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                {stat.label}
              </p>
              <p className={`mt-2 font-serif text-3xl font-medium ${stat.accent}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 rounded-sm border border-border bg-espresso p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {STATUS_FILTERS.map((filter) => {
              const active = statusFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setStatusFilter(filter.value)}
                  className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "bg-gold-gradient text-obsidian"
                      : "border border-border bg-obsidian text-sand hover:border-gold/50 hover:text-cream"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, or ID..."
              className="w-full rounded-sm border border-border bg-obsidian py-2 pl-9 pr-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Reservations List */}
        <div className="mt-6">
          {listError ? (
            <div className="flex flex-col items-center rounded-sm border border-terracotta/40 bg-espresso p-10 text-center">
              <AlertCircle className="h-8 w-8 text-terracotta" />
              <p className="mt-3 text-sm text-cream">{listError}</p>
              <button
                type="button"
                onClick={loadReservations}
                className="mt-4 rounded-sm border border-gold/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold hover:bg-gold hover:text-obsidian"
              >
                Retry
              </button>
            </div>
          ) : loadingList && reservations.length === 0 ? (
            <div className="flex items-center justify-center rounded-sm border border-border bg-espresso py-20">
              <Loader2 className="h-6 w-6 animate-spin text-gold" />
            </div>
          ) : filteredReservations.length === 0 ? (
            <div className="rounded-sm border border-border bg-espresso py-16 text-center">
              <Calendar className="mx-auto h-8 w-8 text-gold/60" />
              <p className="mt-4 font-serif text-xl text-cream">No reservations match your filter.</p>
              <p className="mt-1 text-sm text-muted">
                New bookings submitted from the website will appear here instantly.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReservations.map((booking) => {
                const isBusy = busyId === booking.id;
                return (
                  <article
                    key={booking.id}
                    className="rounded-sm border border-border bg-espresso p-5 transition-colors hover:border-gold/35 sm:p-6"
                  >
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      {/* Guest Details */}
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-sm border border-border bg-obsidian px-2.5 py-1 font-mono text-xs font-semibold text-gold">
                            {booking.confirmationCode}
                          </span>
                          <h2 className="font-serif text-xl text-cream">{booking.name}</h2>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${STATUS_STYLES[booking.status]}`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-sand/85">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-gold" />
                            {booking.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-gold" />
                            {booking.time}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-gold" />
                            {booking.guests} {booking.guests === 1 ? "Guest" : "Guests"}
                          </span>
                          <a
                            href={`mailto:${booking.email}`}
                            className="inline-flex items-center gap-1.5 text-muted hover:text-gold"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {booking.email}
                          </a>
                          <a
                            href={`tel:${booking.phone}`}
                            className="inline-flex items-center gap-1.5 text-muted hover:text-gold"
                          >
                            <Phone className="h-3.5 w-3.5" />
                            {booking.phone}
                          </a>
                        </div>

                        {booking.notes && (
                          <p className="rounded-sm border-l-2 border-gold/50 bg-obsidian/60 px-3 py-2 text-xs italic text-sand/80">
                            &ldquo;{booking.notes}&rdquo;
                          </p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                        {booking.status !== "confirmed" && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleStatusUpdate(booking.id, "confirmed")}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25 disabled:opacity-50"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Confirm
                          </button>
                        )}
                        {booking.status !== "cancelled" && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleStatusUpdate(booking.id, "cancelled")}
                            className="inline-flex items-center gap-1.5 rounded-sm border border-terracotta/45 bg-terracotta/15 px-3.5 py-2 text-xs font-semibold text-[#F2B594] transition-colors hover:bg-terracotta/25 disabled:opacity-50"
                          >
                            <X className="h-3.5 w-3.5" />
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(booking.id, booking.confirmationCode)}
                          aria-label={`Delete reservation ${booking.confirmationCode}`}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-obsidian px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-terracotta/60 hover:text-[#F2B594] disabled:opacity-50"
                        >
                          {isBusy ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
