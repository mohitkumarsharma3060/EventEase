// components/landing/PopularEvents.tsx
"use client";
import Link from "next/link";
import Image from "next/image";

export default function PopularEvents() {
  // NOTE: In a real application, this data would be fetched from your API (e.g., /api/events)
  // For now, it uses static dummy data.
  const events = [
    {
      title: "Summer Music Festival 2024",
      date: "25-Aug-2024",
      category: "Music",
      seats: 46,
      image: "/images/Hero.png", // Ensure this image exists in public/images
    },
    {
      title: "Tech Innovation Summit",
      date: "30-Aug-2024",
      category: "Tech",
      seats: 12,
      image: "/images/3.jpg", // Ensure this image exists in public/images
    },
    {
      title: "Entrepreneurship Workshop",
      date: "02-Sep-2024",
      category: "Business",
      seats: 8,
      image: "/images/di.jpeg", // Ensure this image exists in public/images
    },
  ];

  return (
    <section className="py-16 px-4 bg-white text-center">
      <h2 className="text-2xl md:text-3xl text-black font-bold mb-2">
        Popular Events This Week
      </h2>
      <p className="text-gray-600 mb-10">
        Don&nbsp;t miss out on these trending events
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {events.map((event, idx) => (
          <div key={idx} className="rounded-xl overflow-hidden shadow-lg group">
            <div className="relative w-full h-80">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-xl"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 text-white p-4 flex flex-col justify-end backdrop-blur-sm">
                <h3 className="font-semibold text-lg">{event.title}</h3>
                <p className="text-sm">
                  {event.date} · {event.category}
                </p>
                <p className="text-sm">Available: {event.seats} seats</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Adjusted link to match your events Browse page */}
      <Link href="/events" className="w-full md:w-auto">
        <button className="mt-10 px-6 py-3 bg-purple-700 hover:bg-purple-800 text-white rounded-lg transition">
          View All Events
        </button>
      </Link>
    </section>
  );
}
