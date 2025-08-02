// app/dashboard/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/utils"; // For date formatting
import { EventStatus } from "@prisma/client"; // Import EventStatus enum if not already done

interface Booking {
  id: string;
  seats: number;
  bookingDate: string; // ISO string
  status: "CONFIRMED" | "CANCELLED";
  event: {
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    location: string;
    status: EventStatus; // Event status from the backend
  };
}

export default function UserDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelMessage, setCancelMessage] = useState<string | null>(null);

  useEffect(() => {
    if (status === "loading") return;

    if (!session || session.user.role !== "USER") {
      // Ensure only regular users access dashboard
      router.push("/");
      return;
    }

    fetchBookings();
  }, [session, status, router]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/bookings");
      if (!res.ok) {
        throw new Error("Failed to fetch bookings");
      }
      const data: Booking[] = await res.json();
      setBookings(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string, eventDate: string) => {
    // Client-side check for cancellation (redundant with backend, but improves UX)
    const eventDateTime = new Date(eventDate);
    const now = new Date();
    if (eventDateTime.getTime() <= now.getTime()) {
      setCancelMessage(
        "Cannot cancel booking: Event has already started or completed."
      );
      return;
    }

    if (!confirm("Are you sure you want to cancel this booking?")) return;

    try {
      setCancelMessage(null);
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to cancel booking");
      }
      setCancelMessage("Booking cancelled successfully!");
      await fetchBookings(); // Re-fetch bookings to update list
    } catch (err: unknown) {
      if (err instanceof Error) {
        setCancelMessage(`Error: ${err.message}`);
      } else {
        setCancelMessage("An unknown error occurred");
      }
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading your bookings...
      </div>
    );
  }

  if (!session || session.user.role !== "USER") {
    return null; // Redirect handled by useEffect
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        My Bookings
      </h1>

      {cancelMessage && (
        <div
          className={`mb-4 p-3 rounded-md ${
            cancelMessage.includes("successful")
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {cancelMessage}
        </div>
      )}

      {bookings.length === 0 ? (
        <p className="text-center text-gray-700">
          You have no bookings yet.{" "}
          <Link href="/events" className="text-purple-700 hover:underline">
            Browse events
          </Link>{" "}
          to get started!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => {
            const eventDate = new Date(booking.event.date);
            const now = new Date();
            const canCancel =
              booking.status === "CONFIRMED" &&
              eventDate.getTime() > now.getTime(); // [cite: 20]

            return (
              <div
                key={booking.id}
                className="bg-white rounded-lg shadow-md overflow-hidden p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {booking.event.title}
                </h2>
                <p className="text-gray-600 text-sm mb-1">
                  Booked: {booking.seats} seat{booking.seats > 1 ? "s" : ""}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  On: {formatDate(new Date(booking.bookingDate))}
                </p>
                <p className="text-gray-600 text-sm mb-2">
                  Event: {formatDate(eventDate)} &bull;{" "}
                  {booking.event.startTime} - {booking.event.endTime} &bull;{" "}
                  {booking.event.location}
                </p>

                <div className="flex justify-between items-center text-sm font-medium">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold
                    ${
                      booking.status === "CONFIRMED"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    Booking Status: {booking.status}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold
                    ${
                      booking.event.status === "UPCOMING"
                        ? "bg-blue-100 text-blue-800"
                        : booking.event.status === "ONGOING"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    Event Status: {booking.event.status}
                  </span>
                </div>

                {canCancel && (
                  <button
                    onClick={() =>
                      handleCancelBooking(booking.id, booking.event.date)
                    }
                    className="mt-4 w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                  >
                    Cancel Booking
                  </button>
                )}
                {!canCancel &&
                  booking.status === "CONFIRMED" &&
                  eventDate.getTime() <= now.getTime() && (
                    <p className="mt-4 text-red-500 text-sm">
                      Cannot cancel: Event has started or completed.
                    </p>
                  )}
                {!canCancel && booking.status === "CANCELLED" && (
                  <p className="mt-4 text-red-500 text-sm">
                    This booking has been cancelled.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
