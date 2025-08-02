// app/api/events/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { Event } from "@prisma/client";
import { generateEventId, getEventStatus } from "@/lib/utils";

export const runtime = "nodejs";

// Define the interface outside of the function
import type { EventStatus } from "@prisma/client";
interface EventWithStatus extends Event {
  status: EventStatus;
}

// GET: Fetch all events (can be filtered or for admin view)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const location = searchParams.get("location");
    const dateRange = searchParams.get("dateRange");

    const where: import("@prisma/client").Prisma.EventWhereInput = {};

    if (category) {
      where.category = category;
    }
    if (location) {
      where.location = location;
    }

    if (dateRange) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (dateRange === "upcoming") {
        where.date = { gt: today };
      } else if (dateRange === "today") {
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        where.date = { gte: today, lt: tomorrow };
      } else if (dateRange === "past") {
        where.date = { lt: today };
      }
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: {
        date: "asc",
      },
    });

    const eventsWithStatus: EventWithStatus[] = events.map(
      (event): EventWithStatus => ({
        ...event,
        status: getEventStatus(new Date(event.date)),
      })
    );

    return NextResponse.json(eventsWithStatus);
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return NextResponse.json(
      { message: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

// POST: Create a new event (Admin only)
export async function POST(request: Request) {
  try {
    const session = await auth();

    // Add null check for session
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
    }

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

    // Generate custom Event ID
    const eventId = generateEventId();
    const eventDate = new Date(date);

    const newEvent = await prisma.event.create({
      data: {
        eventId,
        title,
        description,
        category,
        location,
        date: eventDate,
        startTime,
        endTime,
        capacity: Number(capacity),
        currentBookings: 0,
        status: getEventStatus(eventDate),
      },
    });

    return NextResponse.json(newEvent, { status: 201 });
  } catch (error) {
    console.error("Failed to create event:", error);
    return NextResponse.json(
      { message: "Failed to create event" },
      { status: 500 }
    );
  }
}
