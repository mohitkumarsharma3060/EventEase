// components/landing/WhyChoose.tsx
"use client";

import { FaSearch, FaTicketAlt, FaCalendarAlt } from "react-icons/fa";

export default function WhyChoose() {
  const features = [
    {
      icon: <FaSearch size={24} />,
      title: "Easy Discovery",
      description:
        "Filter events by category, location, and date to find exactly what you’re looking for.",
    },
    {
      icon: <FaTicketAlt size={24} />,
      title: "Instant Booking",
      description:
        "Book up to 2 seats per event with instant confirmation and secure payment.",
    },
    {
      icon: <FaCalendarAlt size={24} />,
      title: "Manage Bookings",
      description:
        "View all your bookings in one place and cancel if needed before the event starts.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl text-black font-bold mb-4">
          Why Choose EventEase?
        </h2>{" "}
        {/* Updated name to EventEase */}
        <p className="text-gray-600 mb-12">
          Everything you need to discover, book, and manage your event
          experiences
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="bg-purple-700 text-white p-4 rounded mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-black mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
