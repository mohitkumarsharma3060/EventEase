// app/api/attendees/[eventId]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
export const runtime = "nodejs";

// GET: Fetch attendees for a specific event (Admin only)
export async function GET(
  request: Request,
  { params }: { params: { eventId: string } }
) {
  const session = await auth();

  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const { eventId } = params;

    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: {
        id: true,
        title: true,
        date: true,
        location: true,
        bookings: {
          select: {
            id: true,
            seats: true,
            bookingDate: true,
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    interface Attendee {
        bookingId: string;
        userName: string;
        userEmail: string;
        seatsBooked: number;
        bookingDate: string;
    }

    interface Booking {
        id: string;
        seats: number;
        bookingDate: Date;
        user: {
            name: string | null;
            email: string;
        };
    }

    const attendees: Attendee[] = event.bookings.map((booking: Booking): Attendee => ({
        bookingId: booking.id,
        userName: booking.user.name || "N/A",
        userEmail: booking.user.email,
        seatsBooked: booking.seats,
        bookingDate: booking.bookingDate.toISOString(),
    }));

    return NextResponse.json({
      id: event.id,
      title: event.title,
      date: event.date.toISOString(),
      location: event.location,
      attendees,
    });
  } catch (error) {
    console.error("Failed to fetch event attendees:", error);
    return NextResponse.json(
      { message: "Failed to fetch event attendees" },
      { status: 500 }
    );
  }
}
