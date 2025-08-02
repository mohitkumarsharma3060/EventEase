// components/layout/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react"; // Import useSession and signOut

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status } = useSession(); // Get session data

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" }); // Redirect to home after sign out
  };

  return (
    <nav className="relative bg-white shadow px-6 py-4 flex items-center justify-between z-50">
      {" "}
      {/* Added z-50 */}
      {/* Logo */}
      <div className="text-xl font-bold text-purple-700">
        <Link href="/">EventEase</Link> {/* Updated name to EventEase */}
      </div>
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-6 text-sm text-black">
        <Link href="/events">Browse Events</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        {status === "authenticated" && session.user.role === "ADMIN" && (
          <Link href="/admin">Admin Panel</Link>
        )}
        {status === "authenticated" && session.user.role === "USER" && (
          <Link href="/dashboard">My Bookings</Link>
        )}
      </div>
      {/* Auth Buttons */}
      <div className="hidden md:flex gap-2">
        {status === "loading" ? (
          <div className="animate-pulse w-20 h-8 bg-gray-200 rounded"></div> // Skeleton loader
        ) : status === "authenticated" ? (
          <button
            onClick={handleSignOut}
            className="text-sm px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50 transition"
          >
            Sign out
          </button>
        ) : (
          <>
            <Link href="/auth/login">
              <button className="text-sm px-4 py-2 text-black border rounded hover:bg-gray-50 transition">
                Log in
              </button>
            </Link>
            <Link href="/auth/register">
              <button className="text-sm px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800 transition">
                Sign up
              </button>
            </Link>
          </>
        )}
      </div>
      {/* Hamburger Icon for Mobile */}
      <div className="md:hidden text-black">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full text-black bg-white shadow-md flex flex-col items-start p-4 gap-4 text-sm z-50 md:hidden">
          <Link
            href="/events"
            className="w-full p-2 hover:bg-gray-100 rounded"
            onClick={() => setIsOpen(false)}
          >
            Browse Events
          </Link>
          <Link
            href="/about"
            className="w-full p-2 hover:bg-gray-100 rounded"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="w-full p-2 hover:bg-gray-100 rounded"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
          {status === "authenticated" && session.user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="w-full p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsOpen(false)}
            >
              Admin Panel
            </Link>
          )}
          {status === "authenticated" && session.user.role === "USER" && (
            <Link
              href="/dashboard"
              className="w-full p-2 hover:bg-gray-100 rounded"
              onClick={() => setIsOpen(false)}
            >
              My Bookings
            </Link>
          )}
          {status === "authenticated" ? (
            <button
              onClick={() => {
                handleSignOut();
                setIsOpen(false);
              }}
              className="w-full text-left text-sm px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50 transition"
            >
              Sign out
            </button>
          ) : (
            <>
              <Link href="/auth/login" className="w-full">
                <button
                  className="w-full text-left text-sm px-4 py-2 text-black border rounded hover:bg-gray-50 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </button>
              </Link>
              <Link href="/auth/register" className="w-full">
                <button
                  className="w-full text-left text-sm px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-800 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Sign up
                </button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
