// app/api/bookings/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { BookingStatus } from "@prisma/client";
export const runtime = "nodejs";

// Custom middleware function for logging (can be integrated directly or called as a separate function)
async function logBooking(userId: string, eventId: string, seats: number) {
  const timestamp = new Date().toISOString();
  console.log(
    `[BOOKING LOG] User ID: ${userId}, Event ID: ${eventId}, Seats: ${seats}, Timestamp: ${timestamp}`
  );
  // In a real application, you might save this log to a dedicated logging service or database table.
}

// POST: Create a new booking
export async function POST(request: Request) {
  const session = await auth();

  if (!session || !session.user.id) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  try {
    const { eventId, seats } = await request.json();
    const userId = session.user.id;

    if (!eventId || !seats || typeof seats !== "number" || seats <= 0) {
      return NextResponse.json(
        { message: "Invalid booking data" },
        { status: 400 }
      );
    }

    if (seats > 2) {
      return NextResponse.json(
        { message: "You can book a maximum of 2 seats per event" },
        { status: 400 }
      );
    }

    const event = await prisma.event.findUnique({
      where: { id: eventId },
    });

    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    if (event.currentBookings + seats > event.capacity) {
      return NextResponse.json(
        { message: "Event is at full capacity or not enough seats available" },
        { status: 400 }
      );
    }

    // Prevent booking for completed events
    const eventDate = new Date(event.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize to start of day
    eventDate.setHours(0, 0, 0, 0);

    if (eventDate.getTime() < today.getTime()) {
      return NextResponse.json(
        { message: "Cannot book for a completed event" },
        { status: 400 }
      );
    }

    // Check if user already has bookings for this event
    const existingBookingsCount = await prisma.booking.count({
      where: {
        userId: userId,
        eventId: eventId,
        status: BookingStatus.CONFIRMED, // Only count confirmed bookings
      },
    });

    if (existingBookingsCount > 0) {
      return NextResponse.json(
        {
          message:
            "You already have a booking for this event. You can only book once.",
        },
        { status: 400 }
      );
    }

    // Perform the booking and update event's currentBookings in a transaction
    // This helps ensure atomicity for concurrent bookings.
    const [newBooking] = await prisma.$transaction([
      prisma.booking.create({
        data: {
          userId,
          eventId,
          seats,
          status: BookingStatus.CONFIRMED,
        },
      }),
      prisma.event.update({
        where: { id: eventId },
        data: {
          currentBookings: {
            increment: seats,
          },
        },
      }),
    ]);

    // Log the booking using the custom middleware logic
    await logBooking(userId, eventId, seats);

    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { message: "Failed to create booking" },
      { status: 500 }
    );
  }
}

// GET: Fetch user's bookings
export async function GET() {
  const session = await auth();

  if (!session || !session.user.id) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  try {
    const userId = session.user.id;
    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        event: {
          select: {
            title: true,
            date: true,
            startTime: true,
            endTime: true,
            location: true,
            status: true, // Include event status
          },
        },
      },
      orderBy: {
        bookingDate: "desc",
      },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Failed to fetch user bookings:", error);
    return NextResponse.json(
      { message: "Failed to fetch user bookings" },
      { status: 500 }
    );
  }
}
