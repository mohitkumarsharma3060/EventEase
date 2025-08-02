// components/landing/Hero.tsx
"use client";
import Link from "next/link";
// Ensure you have an image at public/images/Hero.png

export default function Hero() {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center text-white"
      style={{
        backgroundImage: "url('/images/Hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-60 z-10"></div>

      <div className="relative z-20 text-center px-4 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Discover Amazing Events Near You
        </h1>
        <p className="text-base md:text-lg mb-6">
          From concerts and workshops to conferences and networking events, find
          and book tickets to experiences that inspire you.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          {/* Adjusted link to match your events Browse page */}
          <Link href="/events" className="w-full md:w-auto">
            <button className="px-6 py-3 bg-purple-700 hover:bg-purple-800 rounded text-white transition">
              Browse Events
            </button>
          </Link>
          <Link href="/about" className="w-full md:w-auto">
            <button className="px-6 py-3 bg-white text-purple-700 hover:bg-purple-100 rounded transition">
              Learn more →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
