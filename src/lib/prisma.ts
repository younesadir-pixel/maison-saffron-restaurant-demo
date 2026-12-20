import { PrismaClient } from "@prisma/client";

declare global {
  var __latelierDarPrisma: PrismaClient | undefined;
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return false;
  if (url.includes("USER:PASSWORD@HOST")) return false;
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

export function getPrismaClient(): PrismaClient | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalThis.__latelierDarPrisma) {
    globalThis.__latelierDarPrisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }

  return globalThis.__latelierDarPrisma;
}
