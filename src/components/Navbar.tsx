"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/hygienekonzept", label: "Hygienekonzept" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/team", label: "Team" },
  { href: "/patenschaft", label: "Unsere Patenschaft" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-plant-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-plant-500 to-plant-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-plant-300 transition-shadow duration-300">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-plant-400 rounded-full animate-pulse-slow" />
            </div>
            <div>
              <span
                className={`text-lg font-bold tracking-tight ${
                  scrolled ? "text-plant-800" : "text-white"
                } transition-colors duration-300`}
              >
                Hausärzte
              </span>
              <span
                className={`block text-xs font-medium ${
                  scrolled ? "text-plant-600" : "text-plant-200"
                } tracking-widest uppercase transition-colors duration-300`}
              >
                Karlstrasse
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-plant-50 hover:text-plant-700 ${
                  scrolled ? "text-gray-700" : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.doctolib.de"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 px-5 py-2.5 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-full text-sm font-semibold shadow-lg shadow-plant-200 hover:shadow-plant-300 hover:from-plant-600 hover:to-plant-700 transition-all duration-300 transform hover:scale-105"
            >
              Termin buchen
            </a>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg hover:bg-plant-50 transition-colors"
            aria-label="Menü"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  open
                    ? "rotate-45 translate-y-2 bg-plant-700"
                    : scrolled
                    ? "bg-gray-700"
                    : "bg-white"
                }`}
              />
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  open ? "opacity-0" : scrolled ? "bg-gray-700" : "bg-white"
                }`}
              />
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  open
                    ? "-rotate-45 -translate-y-2 bg-plant-700"
                    : scrolled
                    ? "bg-gray-700"
                    : "bg-white"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-plant-100 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-gray-700 rounded-lg hover:bg-plant-50 hover:text-plant-700 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://www.doctolib.de"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-3 px-4 py-3 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-xl text-center font-semibold"
          >
            Termin online buchen
          </a>
        </div>
      </div>
    </header>
  );
}
