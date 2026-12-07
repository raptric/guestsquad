"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { TRAVEL_NAV_CATEGORIES, TRAVEL_SITE } from "@/lib/travel-data";
import { cn } from "@/lib/utils";

export function TravelNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/travel" className="flex items-center gap-2.5">
          <img
            src="/brand-assets/guestsquad-logo-horizontal.svg"
            alt="Guest Squad"
            className="h-7 w-auto"
          />
          <span className="hidden text-xs font-semibold uppercase tracking-widest text-gold-dark sm:block">
            Travel
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/travel"
            className={cn(
              "rounded-md px-3 py-2 text-sm transition-colors",
              isActive("/travel") && pathname === "/travel"
                ? "font-medium text-ink"
                : "text-ink-soft hover:text-ink"
            )}
          >
            Home
          </Link>

          {/* Services mega-dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setServicesOpen((v) => !v)}
              className={cn(
                "flex items-center gap-1 rounded-md px-3 py-2 text-sm transition-colors",
                isActive("/travel/services") ? "font-medium text-ink" : "text-ink-soft hover:text-ink"
              )}
            >
              Services <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", servicesOpen && "rotate-180")} />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full mt-2 w-[720px] -translate-x-1/2 rounded-xl border border-line bg-paper shadow-lg">
                <div className="grid grid-cols-2 gap-6 p-6">
                  {TRAVEL_NAV_CATEGORIES.map((cat) => (
                    <div key={cat.label}>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        {cat.label}
                      </p>
                      <ul className="flex flex-col gap-1">
                        {cat.services.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/travel/services/${s.slug}`}
                              className={cn(
                                "block rounded-md px-2.5 py-1.5 text-sm transition-colors",
                                isActive(`/travel/services/${s.slug}`)
                                  ? "bg-surface font-medium text-ink"
                                  : "text-ink-soft hover:bg-surface hover:text-ink"
                              )}
                            >
                              {s.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/travel/contact"
            className={cn(
              "rounded-md px-3 py-2 text-sm transition-colors",
              isActive("/travel/contact") ? "font-medium text-ink" : "text-ink-soft hover:text-ink"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={TRAVEL_SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Book a Call
          </a>
          <Link
            href="/"
            className="text-xs text-ink-muted hover:text-ink-soft"
          >
            ← Hospitality
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="rounded-md p-2 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-paper md:hidden">
          <div className="container py-4">
            <nav className="flex flex-col gap-1">
              <Link href="/travel" className="rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-surface">
                Home
              </Link>
              <div className="mt-2 mb-1 px-3 text-xs font-semibold uppercase tracking-widest text-ink-muted">
                Services
              </div>
              {TRAVEL_SERVICES_FLAT.map((s) => (
                <Link
                  key={s.slug}
                  href={`/travel/services/${s.slug}`}
                  className="rounded-md px-3 py-2 text-sm text-ink-soft hover:bg-surface hover:text-ink"
                >
                  {s.shortTitle}
                </Link>
              ))}
              <div className="mt-3 border-t border-line pt-3">
                <a
                  href={TRAVEL_SITE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper"
                >
                  Book a Call
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

import { TRAVEL_SERVICES } from "@/lib/travel-data";
const TRAVEL_SERVICES_FLAT = TRAVEL_SERVICES;
