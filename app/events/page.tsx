// app/events/page.tsx
"use client";

import { useState, useEffect } from "react";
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

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [filterCategory, setFilterCategory] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterDateRange, setFilterDateRange] = useState(""); // "upcoming", "today", "past"

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (filterCategory) params.append("category", filterCategory);
        if (filterLocation) params.append("location", filterLocation);
        if (filterDateRange) params.append("dateRange", filterDateRange);

        const res = await fetch(`/api/events?${params.toString()}`);
        if (!res.ok) {
          throw new Error("Failed to fetch events");
        }
        const data: Event[] = await res.json();
        setEvents(data);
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

    fetchEvents();
  }, [filterCategory, filterLocation, filterDateRange]);

  const allCategories = ["Music", "Tech", "Business", "Art", "Sports", "Other"]; // Example categories
  const allLocations = ["Online", "New York", "London", "Delhi", "Mumbai"]; // Example locations

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Explore Events
      </h1>

      {/* Filter Section */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="categoryFilter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Category
          </label>
          <select
            id="categoryFilter"
            className="w-full p-2 border text-black border-gray-300 rounded-md"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="locationFilter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Location
          </label>
          <select
            id="locationFilter"
            className="w-full p-2 border text-black border-gray-300 rounded-md"
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            {allLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="dateRangeFilter"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Date Range
          </label>
          <select
            id="dateRangeFilter"
            className="w-full p-2 border text-black border-gray-300 rounded-md"
            value={filterDateRange}
            onChange={(e) => setFilterDateRange(e.target.value)}
          >
            <option value="">All Dates</option>
            <option value="upcoming">Upcoming</option>
            <option value="today">Today</option>
            <option value="past">Completed</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-700">Loading events...</p>
      ) : error ? (
        <p className="text-center text-red-600">Error: {error}</p>
      ) : events.length === 0 ? (
        <p className="text-center text-gray-700">
          No events found matching your criteria.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Link key={event.id} href={`/events/${event.id}`} className="block">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {event.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-1">
                    {formatDate(new Date(event.date))} &bull; {event.startTime}{" "}
                    - {event.endTime}
                  </p>
                  <p className="text-gray-600 text-sm mb-2">
                    {event.location} &bull; {event.category}
                  </p>
                  <p className="text-gray-700 mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-800">
                      Available: {event.capacity - event.currentBookings} /{" "}
                      {event.capacity} seats
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold
                      ${
                        event.status === "UPCOMING"
                          ? "bg-blue-100 text-blue-800"
                          : event.status === "ONGOING"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
