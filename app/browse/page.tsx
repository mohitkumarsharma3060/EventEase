"use client";
import { useState } from "react";
import { FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

type EventType = {
  id: number;
  title: string;
  date: string;
  time: string;
  category: string;
  location: string;
  locationType: string;
  seats: number;
  price: number;
  image: string;
};

const events: EventType[] = [
  {
    id: 1,
    title: "Summer Music Festival 2024",
    date: "25-Aug-2024",
    time: "19:00",
    category: "Music",
    location: "Madison Square Garden, NYC",
    locationType: "In-Person",
    seats: 45,
    price: 89,
    image: "/images/Hero.png",
  },
  {
    id: 2,
    title: "Tech Innovation Summit",
    date: "30-Aug-2024",
    time: "14:00",
    category: "Tech",
    location: "Online Event",
    locationType: "Online",
    seats: 12,
    price: 45,
    image: "/images/3.jpg",
  },
  {
    id: 3,
    title: "Entrepreneurship Workshop",
    date: "02-Sep-2024",
    time: "10:00",
    category: "Business",
    location: "WeWork Times Square, NYC",
    locationType: "In-Person",
    seats: 8,
    price: 75,
    image: "/images/di.jpeg",
  },
  {
    id: 4,
    title: "Photography Masterclass",
    date: "05-Sep-2024",
    time: "13:00",
    category: "Art",
    location: "Brooklyn Art Center, NYC",
    locationType: "In-Person",
    seats: 7,
    price: 95,
    image: "/images/2.jpg",
  },
];

const categories = ["All", "Music", "Tech", "Business", "Art", "Sports"];
const locationTypes = ["All", "Online", "In-Person"];

export default function BrowseEvents() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [locationType, setLocationType] = useState("All");

  const filtered = events.filter((e) => {
    return (
      (category === "All" || e.category === category) &&
      (locationType === "All" || e.locationType === locationType) &&
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      <div className="min-h-screen px-4 py-10 bg-white">
        <div className="text-center mb-10">
          <h1 className="text-3xl text-black font-bold">Browse Events</h1>
          <p className="text-gray-600 mt-2">
            Discover amazing events happening near you. Filter by category,
            location, and date.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] text-black  gap-6 max-w-7xl mx-auto">
          {/* Filters */}
          <aside className="border rounded  p-4 space-y-6">
            <div>
              <h2 className="font-semibold   mb-2">Search Events</h2>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title..."
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <h2 className="font-semibold mb-2">Category</h2>
              <ul className="space-y-1 text-sm">
                {categories.map((c) => (
                  <li key={c}>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="category"
                        value={c}
                        checked={category === c}
                        onChange={() => setCategory(c)}
                      />
                      {c}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold mb-2">Location Type</h2>
              <ul className="space-y-1 text-sm">
                {locationTypes.map((l) => (
                  <li key={l}>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="location"
                        value={l}
                        checked={locationType === l}
                        onChange={() => setLocationType(l)}
                      />
                      {l}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setLocationType("All");
              }}
              className="mt-4 w-full bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100"
            >
              Clear All Filters
            </button>
          </aside>

          {/* Events */}
          <section>
            <p className="text-sm mb-4">Showing {filtered.length} events</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filtered.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded shadow hover:shadow-md transition overflow-hidden relative"
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    width={400}
                    height={208}
                    className="w-full h-52 object-cover"
                    style={{ objectFit: "cover" }}
                    priority
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-purple-600 text-white px-2 py-1 text-xs rounded">
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-gray-200 text-xs px-2 py-1 rounded">
                      Completed
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{event.title}</h3>
                    <p className="text-sm text-gray-600">
                      {event.date} at {event.time}
                    </p>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <FaMapMarkerAlt className="text-purple-600" />
                      {event.location}
                    </p>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <FaUsers className="text-purple-600" />
                      {event.seats} seats available
                    </p>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="font-bold">${event.price}</span>
                      <Link href={`/events/${event.id}`}>
                        <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded hover:bg-purple-700">
                          View Details
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
