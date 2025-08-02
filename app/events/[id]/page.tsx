// app/events/[id]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatDate } from "@/lib/utils"; // For date formatting

interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string; // ISO string
  startTime: string;
  endTime: string;
  capacity: number;
  currentBookings: number;
  status: "UPCOMING" | "ONGOING" | "COMPLETED";
}

export default function EventDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id: eventId } = params;
  const { status: authStatus } = useSession();
  const router = useRouter();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [seatsToBook, setSeatsToBook] = useState(1);
  const [bookingMessage, setBookingMessage] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/events/${eventId}`);
        if (!res.ok) {
          throw new Error("Failed to fetch event details");
        }
        const data: Event = await res.json();
        setEvent(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  const handleBooking = async () => {
    if (authStatus !== "authenticated") {
      router.push("/auth/login"); // Redirect to login if not authenticated
      return;
    }

    if (!event) return;

    if (seatsToBook <= 0 || seatsToBook > 2) {
      // Users can book up to 2 seats
      setBookingMessage("You can book between 1 and 2 seats per event.");
      return;
    }

    if (event.currentBookings + seatsToBook > event.capacity) {
      setBookingMessage("Not enough seats available for this booking.");
      return;
    }

    setIsBooking(true);
    setBookingMessage(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId: event.id, seats: seatsToBook }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Booking failed");
      }

      setBookingMessage("Booking successful! Redirecting to your bookings...");
      // Optionally update event state to reflect new currentBookings
      setEvent((prevEvent) =>
        prevEvent
          ? {
              ...prevEvent,
              currentBookings: prevEvent.currentBookings + seatsToBook,
            }
          : null
      );
      setTimeout(() => {
        router.push("/dashboard"); // Redirect to user dashboard after successful booking
      }, 2000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setBookingMessage(`Error: ${err.message}`);
      } else {
        setBookingMessage("An unknown error occurred.");
      }
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading event details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error}
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Event not found.
      </div>
    );
  }

  const availableSeats = event.capacity - event.currentBookings;

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <Link
        href="/events"
        className="text-purple-600 hover:underline mb-6 self-start ml-8"
      >
        ← Back to all Events
      </Link>
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>
        <p className="text-gray-600 text-md mb-2">
          {formatDate(new Date(event.date))} &bull; {event.startTime} -{" "}
          {event.endTime}
        </p>
        <p className="text-gray-600 text-md mb-4">
          {event.location} &bull; {event.category}
        </p>
        <p className="text-gray-700 text-lg mb-6">{event.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="font-semibold text-gray-800">Capacity</h3>
            <p className="text-2xl text-purple-700">{event.capacity}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-md">
            <h3 className="font-semibold text-gray-800">Available Seats</h3>
            <p className="text-2xl text-green-700">{availableSeats}</p>
          </div>
        </div>

        <div className="flex justify-between items-center text-sm font-medium mb-6">
          <span
            className={`px-3 py-1 rounded-full text-md font-semibold
            ${
              event.status === "UPCOMING"
                ? "bg-blue-100 text-blue-800"
                : event.status === "ONGOING"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            Status: {event.status}
          </span>
          {event.status === "COMPLETED" && (
            <p className="text-red-600 font-semibold">Booking Closed</p>
          )}
        </div>

        {event.status !== "COMPLETED" && ( // Only allow booking if event is not completed
          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Book Your Seats
            </h2>
            {authStatus === "unauthenticated" ? (
              <p className="text-gray-600">
                Please{" "}
                <Link
                  href="/auth/login"
                  className="text-purple-700 hover:underline"
                >
                  log in
                </Link>{" "}
                to book tickets.
              </p>
            ) : availableSeats <= 0 ? (
              <p className="text-red-600 font-semibold">
                This event is at full capacity. No seats available.
              </p>
            ) : (
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <label htmlFor="seats" className="text-gray-700">
                    Number of Seats (Max 2):
                  </label>
                  <input
                    type="number"
                    id="seats"
                    min="1"
                    max={Math.min(2, availableSeats)} // Max 2 seats or available seats, whichever is less
                    value={seatsToBook}
                    onChange={(e) => setSeatsToBook(Number(e.target.value))}
                    className="w-20 p-2 border border-gray-300 rounded-md text-center"
                    disabled={isBooking}
                  />
                </div>
                <button
                  onClick={handleBooking}
                  className="px-6 py-3 bg-purple-700 text-white rounded-lg shadow hover:bg-purple-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isBooking || availableSeats <= 0}
                >
                  {isBooking ? "Booking..." : "Book Now"}
                </button>
                {bookingMessage && (
                  <p
                    className={`mt-4 ${
                      bookingMessage.includes("successful")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {bookingMessage}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
