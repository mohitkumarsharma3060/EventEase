// app/api/events/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
export const runtime = "nodejs";
import { getEventStatus } from "@/lib/utils";

// GET: Fetch a single event by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const event = await prisma.event.findUnique({
      where: { id },
    });

    if (!event) {
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    }

    // Dynamically add status
    const eventWithStatus = {
      ...event,
      status: getEventStatus(new Date(event.date)),
    };

    return NextResponse.json(eventWithStatus);
  } catch (error) {
    console.error("Failed to fetch event:", error);
    return NextResponse.json(
      { message: "Failed to fetch event" },
      { status: 500 }
    );
  }
}

// PUT/PATCH: Update an event (Admin only)
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const { id } = params;
    const {
      title,
      description,
      category,
      location,
      date,
      startTime,
      endTime,
      capacity,
    } = await request.json();

    if (
      !title ||
      !description ||
      !category ||
      !location ||
      !date ||
      !startTime ||
      !endTime ||
      !capacity
    ) {
      return NextResponse.json(
        { message: "Missing required event fields" },
        { status: 400 }
      );
    }

    const updatedEvent = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        category,
        location,
        date: new Date(date),
        startTime,
        endTime,
        capacity: Number(capacity),
        status: getEventStatus(new Date(date)), // Update status based on new date
      },
    });

    return NextResponse.json(updatedEvent);
  } catch (error) {
    console.error("Failed to update event:", error);
    return NextResponse.json(
      { message: "Failed to update event" },
      { status: 500 }
    );
  }
}

// DELETE: Delete an event (Admin only)
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth();

  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const { id } = params;
    await prisma.event.delete({
      where: { id },
    });
    return NextResponse.json(
      { message: "Event deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to delete event:", error);
    return NextResponse.json(
      { message: "Failed to delete event" },
      { status: 500 }
    );
  }
}
