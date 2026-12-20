import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteReservationRecord, updateReservationStatus } from "@/lib/data-store";
import { updateReservationStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the admin dashboard." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    if (!id || id.trim().length === 0) {
      return NextResponse.json({ error: "Reservation ID is required." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = updateReservationStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid status value." },
        { status: 400 }
      );
    }

    const { reservation, source } = await updateReservationStatus(id, parsed.data.status);
    if (!reservation) {
      return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    }

    return NextResponse.json({
      message: `Reservation marked as ${reservation.status}.`,
      reservation,
      source,
    });
  } catch (error) {
    console.error("[PATCH /api/reservations/[id]] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to update reservation status." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the admin dashboard." },
        { status: 401 }
      );
    }

    const { id } = await context.params;
    if (!id || id.trim().length === 0) {
      return NextResponse.json({ error: "Reservation ID is required." }, { status: 400 });
    }

    const { deleted, source } = await deleteReservationRecord(id);
    if (!deleted) {
      return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    }

    return NextResponse.json({
      message: "Reservation deleted successfully.",
      id,
      source,
    });
  } catch (error) {
    console.error("[DELETE /api/reservations/[id]] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to delete reservation." },
      { status: 500 }
    );
  }
}
