import { MenuCategory, PrismaClient, ReservationStatus } from "@prisma/client";
import { INITIAL_MENU_ITEMS, INITIAL_RESERVATIONS } from "../src/lib/seed-data";

const prisma = new PrismaClient();

const categoryToEnum: Record<string, MenuCategory> = {
  Starters: MenuCategory.STARTERS,
  Mains: MenuCategory.MAINS,
  Desserts: MenuCategory.DESSERTS,
  Drinks: MenuCategory.DRINKS,
};

async function main() {
  console.log("Seeding L'Atelier Dar database...");

  for (const item of INITIAL_MENU_ITEMS) {
    await prisma.menuItem.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        description: item.description,
        price: item.price,
        category: categoryToEnum[item.category],
        imageUrl: item.imageUrl,
        badges: item.badges,
        featured: item.featured,
        available: item.available,
        sortOrder: item.sortOrder,
      },
      create: {
        slug: item.slug,
        name: item.name,
        description: item.description,
        price: item.price,
        category: categoryToEnum[item.category],
        imageUrl: item.imageUrl,
        badges: item.badges,
        featured: item.featured,
        available: item.available,
        sortOrder: item.sortOrder,
      },
    });
  }

  for (const reservation of INITIAL_RESERVATIONS) {
    await prisma.reservation.upsert({
      where: { confirmationCode: reservation.confirmationCode },
      update: {},
      create: {
        confirmationCode: reservation.confirmationCode,
        name: reservation.name,
        email: reservation.email,
        phone: reservation.phone,
        date: reservation.date,
        time: reservation.time,
        guests: reservation.guests,
        notes: reservation.notes,
        status: reservation.status as ReservationStatus,
      },
    });
  }

  console.log(
    `Seed complete: ${INITIAL_MENU_ITEMS.length} menu items and ${INITIAL_RESERVATIONS.length} sample reservations.`
  );
}

main()
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
