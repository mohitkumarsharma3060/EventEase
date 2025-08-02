// app/admin/attendees/[id]/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Attendee {
  bookingId: string;
  userName: string;
  userEmail: string;
  seatsBooked: number;
  bookingDate: string; // ISO string
}

interface EventDetails {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: Attendee[];
}

export default function EventAttendeesPage({
  params,
}: {
  params: { id: string };
}) {
  const { id: eventId } = params;
  const { data: session, status } = useSession();
  const router = useRouter();
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "loading") return;

    if (!session || session.user.role !== "ADMIN") {
      router.push("/");
      return;
    }

    const fetchAttendees = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/attendees/${eventId}`);
        if (!res.ok) {
          throw new Error("Failed to fetch attendees");
        }
        const data: EventDetails = await res.json();
        setEventDetails(data);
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

    fetchAttendees();
  }, [eventId, session, status, router]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading attendees...
      </div>
    );
  }

  if (!session || session.user.role !== "ADMIN") {
    return null; // Redirect handled by useEffect
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error}
      </div>
    );
  }

  if (!eventDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        No event details found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <Link
        href="/admin"
        className="text-purple-600 hover:underline mb-4 block"
      >
        ← Back to Admin Panel
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Attendees for {eventDetails.title}
      </h1>
      <p className="text-gray-600 mb-6">
        Date: {new Date(eventDetails.date).toLocaleDateString()} | Location:{" "}
        {eventDetails.location}
      </p>

      {eventDetails.attendees.length === 0 ? (
        <p>No attendees found for this event yet.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  User Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  User Email
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Seats Booked
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Booking Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {eventDetails.attendees.map((attendee) => (
                <tr key={attendee.bookingId}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {attendee.userName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {attendee.userEmail}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {attendee.seatsBooked}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(attendee.bookingDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
