"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 font-extrabold text-xl tracking-tight">
          <span className="text-[#0d1b2a]">Pay</span>
          <span className="bg-[#e63946] text-white px-1.5 py-0.5 rounded-md text-lg leading-none">back</span>
          <span className="text-[#0d1b2a] font-normal text-sm opacity-60">.sg</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-500">
          <Link href="/#how-it-works" className="hover:text-[#0d1b2a] transition-colors">How It Works</Link>
          <Link href="/#pricing" className="hover:text-[#0d1b2a] transition-colors">Pricing</Link>
          <Link href="/#results" className="hover:text-[#0d1b2a] transition-colors">Results</Link>
          <Link href="/blog" className="hover:text-[#0d1b2a] transition-colors">Guides</Link>
          <Link href="/dashboard" className="hover:text-[#0d1b2a] transition-colors">My Cases</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/submit"
            className="bg-[#e63946] hover:bg-red-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-sm transition-colors"
          >
            Get My Money Back →
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-gray-700 mb-1"></span>
          <span className="block w-5 h-0.5 bg-gray-700 mb-1"></span>
          <span className="block w-5 h-0.5 bg-gray-700"></span>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 text-sm font-medium text-gray-600">
          <Link href="/#how-it-works" className="block hover:text-[#0d1b2a]" onClick={() => setOpen(false)}>How It Works</Link>
          <Link href="/#pricing" className="block hover:text-[#0d1b2a]" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/#results" className="block hover:text-[#0d1b2a]" onClick={() => setOpen(false)}>Results</Link>
          <Link href="/blog" className="block hover:text-[#0d1b2a]" onClick={() => setOpen(false)}>Guides</Link>
          <Link href="/dashboard" className="block hover:text-[#0d1b2a]" onClick={() => setOpen(false)}>My Cases</Link>
          <Link
            href="/submit"
            className="block bg-[#e63946] text-white text-center font-bold px-4 py-3 rounded-lg"
            onClick={() => setOpen(false)}
          >
            Get My Money Back →
          </Link>
        </div>
      )}
    </nav>
  );
}
