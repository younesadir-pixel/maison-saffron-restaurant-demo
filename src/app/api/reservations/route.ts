import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createReservationRecord, listReservations } from "@/lib/data-store";
import { RESERVATION_STATUSES, type ReservationStatusType } from "@/lib/types";
import { createReservationSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const authenticated = await isAdminAuthenticated();
    if (!authenticated) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the admin dashboard." },
        { status: 401 }
      );
    }

    const rawStatus = request.nextUrl.searchParams.get("status")?.trim().toLowerCase();
    let statusFilter: ReservationStatusType | undefined;

    if (rawStatus && rawStatus !== "all") {
      if (!RESERVATION_STATUSES.includes(rawStatus as ReservationStatusType)) {
        return NextResponse.json(
          { error: "Invalid status filter. Use all, pending, confirmed, or cancelled." },
          { status: 400 }
        );
      }
      statusFilter = rawStatus as ReservationStatusType;
    }

    const { reservations, source } = await listReservations(statusFilter);
    return NextResponse.json({
      reservations,
      count: reservations.length,
      source,
    });
  } catch (error) {
    console.error("[GET /api/reservations] Unexpected error:", error);
    return NextResponse.json(
      { error: "Unable to load reservations right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload. Please provide reservation details as JSON." },
        { status: 400 }
      );
    }

    const parsed = createReservationSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { reservation, source } = await createReservationRecord(parsed.data);

    return NextResponse.json(
      {
        message: "Your table request has been received.",
        confirmationId: reservation.confirmationCode,
        reservation,
        source,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/reservations] Unexpected error:", error);
    return NextResponse.json(
      { error: "We could not complete your reservation right now. Please try again." },
      { status: 500 }
    );
  }
}
