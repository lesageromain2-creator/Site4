"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";

const NAV_LINKS = [
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Événements", href: "/evenements" },
  { label: "Club lecture", href: "/club-lecture" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 ${
        scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary shadow-sm">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="font-heading text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
            {process.env.NEXT_PUBLIC_SITE_NAME || "Librairie des Canuts"}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-white/90 hover:text-accent transition-colors text-sm font-semibold uppercase tracking-wider"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/club-lecture"
            className="bg-accent text-primary px-6 py-2.5 rounded-full text-sm font-bold hover:bg-accent/90 transition-colors"
          >
            Rejoindre le club
          </Link>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-white p-2"
          aria-label="Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden bg-primary/98 backdrop-blur-md border-t border-white/10 px-4 py-6 space-y-4">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-white/95 hover:text-accent text-lg font-semibold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/club-lecture"
            onClick={() => setOpen(false)}
            className="block bg-accent text-primary px-6 py-3 rounded-full text-center font-bold mt-4"
          >
            Rejoindre le club
          </Link>
        </nav>
      )}
    </header>
  );
}

