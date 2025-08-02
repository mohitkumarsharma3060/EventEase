// app/api/bookings/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { BookingStatus } from "@prisma/client";
export const runtime = "nodejs";

// DELETE: Cancel a booking
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session || !session.user.id) {
    return NextResponse.json(
      { message: "Authentication required" },
      { status: 401 }
    );
  }

  try {
    const { id: bookingId } = params;
    const userId = session.user.id;

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { event: true },
    });

    if (!booking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.userId !== userId) {
      return NextResponse.json(
        { message: "Not authorized to cancel this booking" },
        { status: 403 }
      );
    }

    if (booking.status === BookingStatus.CANCELLED) {
      return NextResponse.json(
        { message: "Booking is already cancelled" },
        { status: 400 }
      );
    }

    const eventDate = new Date(booking.event.date);
    const now = new Date();

    if (eventDate.getTime() <= now.getTime()) {
      return NextResponse.json(
        { message: "Cannot cancel booking for an ongoing or completed event" },
        { status: 400 }
      );
    }

    // Perform transaction to cancel booking and decrement currentBookings
    await prisma.$transaction([
      prisma.booking.update({
        where: { id: bookingId },
        data: { status: BookingStatus.CANCELLED },
      }),
      prisma.event.update({
        where: { id: booking.eventId },
        data: {
          currentBookings: {
            decrement: booking.seats,
          },
        },
      }),
    ]);

    return NextResponse.json(
      { message: "Booking cancelled successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to cancel booking:", error);
    return NextResponse.json(
      { message: "Failed to cancel booking" },
      { status: 500 }
    );
  }
}
