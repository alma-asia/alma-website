"use client";

import Image from "next/image";
import { useState } from "react";

const links = ["Products", "Services", "Brands", "About", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-24">
        <div className="flex items-center gap-3">
          <div style={{ width: 100, height: 100, position: "relative", flexShrink: 0 }}>
            <Image src="/logo.png" alt="ALMA Technology" fill style={{ objectFit: "contain" }} />
          </div>
          <span className="text-sm font-semibold text-gray-900 hidden sm:block">ALMA Technology Sdn. Bhd.</span>
        </div>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo("Contact"); }}
          className="hidden md:inline-flex text-sm font-medium bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-700 transition-colors"
        >
          Get in Touch
        </a>

        {/* Mobile burger */}
        <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} className="text-left text-sm text-gray-700">
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
