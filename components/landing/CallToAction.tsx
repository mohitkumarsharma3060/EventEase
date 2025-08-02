// components/landing/CallToAction.tsx
"use client";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-purple-700 text-white text-center py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">
        Ready to discover amazing events?
      </h2>
      <p className="text-base md:text-lg mb-8 max-w-2xl mx-auto">
        Join thousands of event enthusiasts and never miss out on the
        experiences that matter to you.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        {/* Adjusted link to match NextAuth.js login page */}
        <Link href="/auth/login" className="w-full rounded-2xl md:w-auto">
          <button className="bg-white text-purple-700 px-6 py-3 rounded hover:bg-gray-100 transition">
            Get started
          </button>
        </Link>
        {/* Adjusted link to match your events Browse page */}
        <Link href="/events" className="w-full rounded-2xl md:w-auto">
          <button className="bg-transparent border border-white px-6 py-3 rounded hover:bg-purple-600 hover:border-purple-600 transition">
            Browse events →
          </button>
        </Link>
      </div>
    </section>
  );
}
