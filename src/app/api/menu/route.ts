import { NextRequest, NextResponse } from "next/server";
import { listMenuItems } from "@/lib/data-store";
import { menuCategoryQuerySchema } from "@/lib/validation";
import type { MenuCategoryLabel } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const rawCategory = request.nextUrl.searchParams.get("category")?.trim();
    let categoryFilter: MenuCategoryLabel | undefined;

    if (rawCategory && rawCategory.toLowerCase() !== "all") {
      // Normalize case-insensitive input (e.g. "starters" -> "Starters")
      const normalized =
        rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1).toLowerCase();
      const parsed = menuCategoryQuerySchema.safeParse(normalized);

      if (!parsed.success || parsed.data === "All") {
        return NextResponse.json(
          {
            error: "Invalid category filter. Use All, Starters, Mains, Desserts, or Drinks.",
          },
          { status: 400 }
        );
      }
      categoryFilter = parsed.data;
    }

    const { items, source } = await listMenuItems(categoryFilter);

    return NextResponse.json({
      items,
      count: items.length,
      category: categoryFilter ?? "All",
      source,
    });
  } catch (error) {
    console.error("[GET /api/menu] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to load the menu right now. Please try again." },
      { status: 500 }
    );
  }
}
