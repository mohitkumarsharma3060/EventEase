// components/layout/Footer.tsx
"use client";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-600 text-sm py-6 px-4 border-t">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <p>© 2025 Koders. All rights reserved.</p> {/* Updated company name */}
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="/about" className="hover:text-purple-700">
            About
          </a>
          <a href="/contact" className="hover:text-purple-700">
            Contact
          </a>
          <a href="/privacy" className="hover:text-purple-700">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
