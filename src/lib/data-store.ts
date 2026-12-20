import crypto from "crypto";
import { MenuCategory, ReservationStatus } from "@prisma/client";
import { getPrismaClient } from "./prisma";
import { INITIAL_MENU_ITEMS, INITIAL_RESERVATIONS } from "./seed-data";
import type {
  MenuCategoryLabel,
  MenuItemDTO,
  ReservationDTO,
  ReservationStatusType,
  StorageSource,
} from "./types";
import type { CreateReservationInput } from "./validation";

const enumToCategoryLabel: Record<MenuCategory, MenuCategoryLabel> = {
  STARTERS: "Starters",
  MAINS: "Mains",
  DESSERTS: "Desserts",
  DRINKS: "Drinks",
};

const categoryLabelToEnum: Record<MenuCategoryLabel, MenuCategory> = {
  Starters: MenuCategory.STARTERS,
  Mains: MenuCategory.MAINS,
  Desserts: MenuCategory.DESSERTS,
  Drinks: MenuCategory.DRINKS,
};

interface DemoStoreState {
  menu: MenuItemDTO[];
  reservations: ReservationDTO[];
}

declare global {
  var __latelierDarDemoStore: DemoStoreState | undefined;
}

function getDemoStore(): DemoStoreState {
  if (!globalThis.__latelierDarDemoStore) {
    globalThis.__latelierDarDemoStore = {
      menu: structuredClone(INITIAL_MENU_ITEMS),
      reservations: structuredClone(INITIAL_RESERVATIONS),
    };
  }
  return globalThis.__latelierDarDemoStore;
}

function generateConfirmationCode(): string {
  const digits = crypto.randomInt(1000, 9999);
  return `LAD-${digits}`;
}

export async function listMenuItems(category?: MenuCategoryLabel): Promise<{
  items: MenuItemDTO[];
  source: StorageSource;
}> {
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const records = await prisma.menuItem.findMany({
        where: {
          available: true,
          ...(category ? { category: categoryLabelToEnum[category] } : {}),
        },
        orderBy: [{ category: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
      });

      if (records.length > 0 || category) {
        return {
          items: records.map((item) => ({
            id: item.id,
            slug: item.slug,
            name: item.name,
            description: item.description,
            price: item.price,
            category: enumToCategoryLabel[item.category],
            imageUrl: item.imageUrl,
            badges: item.badges,
            featured: item.featured,
            available: item.available,
            sortOrder: item.sortOrder,
          })),
          source: "postgresql",
        };
      }
    } catch (error) {
      console.warn(
        "[L'Atelier Dar] PostgreSQL unavailable for menu read; serving demo menu:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const store = getDemoStore();
  const filtered = category
    ? store.menu.filter((item) => item.available && item.category === category)
    : store.menu.filter((item) => item.available);

  return {
    items: filtered,
    source: "demo",
  };
}

export async function createReservationRecord(input: CreateReservationInput): Promise<{
  reservation: ReservationDTO;
  source: StorageSource;
}> {
  const prisma = getPrismaClient();
  const normalizedNotes = input.notes && input.notes.trim().length > 0 ? input.notes.trim() : null;

  if (prisma) {
    try {
      let confirmationCode = generateConfirmationCode();
      for (let attempt = 0; attempt < 5; attempt++) {
        const existing = await prisma.reservation.findUnique({
          where: { confirmationCode },
          select: { id: true },
        });
        if (!existing) break;
        confirmationCode = generateConfirmationCode();
      }

      const created = await prisma.reservation.create({
        data: {
          confirmationCode,
          name: input.name,
          email: input.email,
          phone: input.phone,
          date: input.date,
          time: input.time,
          guests: input.guests,
          notes: normalizedNotes,
          status: ReservationStatus.pending,
        },
      });

      return {
        reservation: {
          id: created.id,
          confirmationCode: created.confirmationCode,
          name: created.name,
          email: created.email,
          phone: created.phone,
          date: created.date,
          time: created.time,
          guests: created.guests,
          notes: created.notes,
          status: created.status,
          createdAt: created.createdAt.toISOString(),
          updatedAt: created.updatedAt.toISOString(),
        },
        source: "postgresql",
      };
    } catch (error) {
      console.warn(
        "[L'Atelier Dar] PostgreSQL unavailable for reservation write; using demo store:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const store = getDemoStore();
  const now = new Date().toISOString();
  let confirmationCode = generateConfirmationCode();
  while (store.reservations.some((r) => r.confirmationCode === confirmationCode)) {
    confirmationCode = generateConfirmationCode();
  }

  const created: ReservationDTO = {
    id: `res-${crypto.randomUUID()}`,
    confirmationCode,
    name: input.name,
    email: input.email,
    phone: input.phone,
    date: input.date,
    time: input.time,
    guests: input.guests,
    notes: normalizedNotes,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  store.reservations.unshift(created);
  return {
    reservation: created,
    source: "demo",
  };
}

export async function listReservations(status?: ReservationStatusType): Promise<{
  reservations: ReservationDTO[];
  source: StorageSource;
}> {
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const records = await prisma.reservation.findMany({
        where: status ? { status: status as ReservationStatus } : undefined,
        orderBy: [{ createdAt: "desc" }],
      });

      return {
        reservations: records.map((r) => ({
          id: r.id,
          confirmationCode: r.confirmationCode,
          name: r.name,
          email: r.email,
          phone: r.phone,
          date: r.date,
          time: r.time,
          guests: r.guests,
          notes: r.notes,
          status: r.status,
          createdAt: r.createdAt.toISOString(),
          updatedAt: r.updatedAt.toISOString(),
        })),
        source: "postgresql",
      };
    } catch (error) {
      console.warn(
        "[L'Atelier Dar] PostgreSQL unavailable for reservations list; using demo store:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const store = getDemoStore();
  const list = status
    ? store.reservations.filter((r) => r.status === status)
    : store.reservations;

  return {
    reservations: [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ),
    source: "demo",
  };
}

export async function updateReservationStatus(
  id: string,
  status: ReservationStatusType
): Promise<{
  reservation: ReservationDTO | null;
  source: StorageSource;
}> {
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const existing = await prisma.reservation.findUnique({ where: { id } });
      if (!existing) {
        return { reservation: null, source: "postgresql" };
      }

      const updated = await prisma.reservation.update({
        where: { id },
        data: { status: status as ReservationStatus },
      });

      return {
        reservation: {
          id: updated.id,
          confirmationCode: updated.confirmationCode,
          name: updated.name,
          email: updated.email,
          phone: updated.phone,
          date: updated.date,
          time: updated.time,
          guests: updated.guests,
          notes: updated.notes,
          status: updated.status,
          createdAt: updated.createdAt.toISOString(),
          updatedAt: updated.updatedAt.toISOString(),
        },
        source: "postgresql",
      };
    } catch (error) {
      console.warn(
        "[L'Atelier Dar] PostgreSQL unavailable for reservation update; using demo store:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const store = getDemoStore();
  const index = store.reservations.findIndex((r) => r.id === id);
  if (index === -1) {
    return { reservation: null, source: "demo" };
  }

  const updated: ReservationDTO = {
    ...store.reservations[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  store.reservations[index] = updated;
  return { reservation: updated, source: "demo" };
}

export async function deleteReservationRecord(id: string): Promise<{
  deleted: boolean;
  source: StorageSource;
}> {
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const existing = await prisma.reservation.findUnique({ where: { id } });
      if (!existing) {
        return { deleted: false, source: "postgresql" };
      }
      await prisma.reservation.delete({ where: { id } });
      return { deleted: true, source: "postgresql" };
    } catch (error) {
      console.warn(
        "[L'Atelier Dar] PostgreSQL unavailable for reservation delete; using demo store:",
        error instanceof Error ? error.message : error
      );
    }
  }

  const store = getDemoStore();
  const initialLength = store.reservations.length;
  store.reservations = store.reservations.filter((r) => r.id !== id);
  return {
    deleted: store.reservations.length < initialLength,
    source: "demo",
  };
}
