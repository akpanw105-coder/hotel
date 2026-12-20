"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/dining", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-warm-white/95 backdrop-blur-sm border-b border-espresso/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="font-display text-2xl lg:text-[26px] font-medium tracking-tight text-espresso leading-none">
            Ekorinim House
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-taupe mt-1">
            Calabar · Cross River
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  active
                    ? "text-espresso font-medium border-b border-espresso pb-0.5"
                    : "text-espresso/80 hover:text-espresso"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/booking"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded hover:bg-espresso/90 transition-colors"
          >
            Book Direct
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden p-2 text-espresso border border-espresso/15 rounded"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-espresso/10 bg-warm-white px-6 py-5 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-base text-espresso border-b border-espresso/10"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setOpen(false)}
            className="block w-full text-center py-3 bg-espresso text-warm-white text-xs uppercase tracking-wider font-medium rounded mt-2"
          >
            Check Availability &amp; Book
          </Link>
        </div>
      )}
    </header>
  );
}
