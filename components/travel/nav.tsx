"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";
import { cn } from "@/lib/utils";

const SERVICE_CATEGORIES = [
  {
    label: "Marine",
    links: TRAVEL_SERVICES.filter((s) => s.category === "marine").map((s) => ({
      label: s.shortTitle,
      href: `/travel/services/${s.slug}`,
      description: s.tagline,
    })),
  },
  {
    label: "Land",
    links: TRAVEL_SERVICES.filter((s) => s.category === "land").map((s) => ({
      label: s.shortTitle,
      href: `/travel/services/${s.slug}`,
      description: s.tagline,
    })),
  },
  {
    label: "Air",
    links: TRAVEL_SERVICES.filter((s) => s.category === "air").map((s) => ({
      label: s.shortTitle,
      href: `/travel/services/${s.slug}`,
      description: s.tagline,
    })),
  },
  {
    label: "Additional Services",
    links: TRAVEL_SERVICES.filter((s) => s.category === "additional").map((s) => ({
      label: s.shortTitle,
      href: `/travel/services/${s.slug}`,
      description: s.tagline,
    })),
  },
];

const INDUSTRIES_LINKS = [
  { label: "Cruise Lines", href: "/travel/services/marine-cruise", description: "24/7 passenger communication for cruise and marine operators" },
  { label: "Tour Operators", href: "/travel/services/tours-activities", description: "Booking support and guest communication for tours and activities" },
  { label: "Ground Transport", href: "/travel/services/ground-transportation", description: "Dispatch and passenger support for transport fleets" },
  { label: "Travel Agencies & Air Ticketing", href: "/travel/services/travel-agencies", description: "Reservations, air ticketing and traveler support for travel agencies" },
  { label: "Airline & Aviation", href: "/travel/services/airline-operations", description: "Managed passenger operations and charter sales support for airlines and private aviation" },
];

const NAV_LINKS = [
  { label: "Home", href: "/travel" },
  { label: "Services", href: "/travel/services" },
  { label: "Industries", href: null },
  { label: "Insights", href: "/travel/insights" },
  { label: "About", href: "/travel/about" },
  { label: "Contact", href: "/travel/contact" },
];

export function TravelNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const industriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        servicesRef.current && !servicesRef.current.contains(target) &&
        industriesRef.current && !industriesRef.current.contains(target)
      ) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/travel"
      ? pathname === "/travel"
      : pathname.startsWith(href);

  const toggle = (key: string) =>
    setActiveDropdown((v) => (v === key ? null : key));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between md:h-20">

        {/* Logo */}
        <Link href="/travel" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <Image
            src="/brand-assets/guestsquad-logo-horizontal.svg"
            alt="Guest Squad"
            width={160}
            height={40}
            className="h-9 w-auto sm:h-10"
          />
          <span className="hidden text-xs font-semibold uppercase tracking-widest text-gold-dark sm:block">
            Travel
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">

          {/* Home */}
          <Link
            href="/travel"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel") ? "text-ink" : "text-ink-soft"
            )}
          >
            Home
          </Link>

          {/* Services dropdown */}
          <div className="relative" ref={servicesRef}>
            <button
              onClick={() => toggle("services")}
              aria-expanded={activeDropdown === "services"}
              className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-ink",
                isActive("/travel/services") ? "text-ink" : "text-ink-soft"
              )}
            >
              Services
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeDropdown === "services" && "rotate-180")} />
            </button>

            {activeDropdown === "services" && (
              <div className="absolute left-1/2 top-full mt-3 w-[680px] -translate-x-1/2 rounded-xl border border-line bg-paper shadow-lg">
                <div className="grid grid-cols-2 gap-x-6 p-5">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat.label} className="mb-4">
                      <p className="mb-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                        {cat.label}
                      </p>
                      {cat.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block rounded-lg px-3 py-2 hover:bg-surface"
                        >
                          <p className="text-sm font-medium text-ink">{link.label}</p>
                          <p className="mt-0.5 text-xs leading-snug text-ink-muted line-clamp-1">{link.description}</p>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries dropdown */}
          <div className="relative" ref={industriesRef}>
            <button
              onClick={() => toggle("industries")}
              aria-expanded={activeDropdown === "industries"}
              className="flex items-center gap-1 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              Industries
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", activeDropdown === "industries" && "rotate-180")} />
            </button>

            {activeDropdown === "industries" && (
              <div className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-xl border border-line bg-paper shadow-lg">
                <div className="p-2">
                  <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                    Industries we serve
                  </p>
                  {INDUSTRIES_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setActiveDropdown(null)}
                      className="block rounded-lg px-3 py-2.5 hover:bg-surface"
                    >
                      <p className="text-sm font-medium text-ink">{link.label}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{link.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Insights */}
          <Link
            href="/travel/insights"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel/insights") ? "text-ink" : "text-ink-soft"
            )}
          >
            Insights
          </Link>

          {/* About */}
          <Link
            href="/travel/about"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel/about") ? "text-ink" : "text-ink-soft"
            )}
          >
            About
          </Link>

          {/* Contact */}
          <Link
            href="/travel/contact"
            className={cn(
              "text-sm font-medium transition-colors hover:text-ink",
              isActive("/travel/contact") ? "text-ink" : "text-ink-soft"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href={TRAVEL_SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Book a Call
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          className="text-ink md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-line bg-paper md:hidden">
          <nav className="container flex flex-col gap-1 py-4">
            <Link href="/travel" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">
              Home
            </Link>

            <div>
              <p className="px-2 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">Services</p>
              {TRAVEL_SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  href={`/travel/services/${s.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-3 py-2 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink"
                >
                  {s.shortTitle}
                </Link>
              ))}
            </div>

            <div>
              <p className="px-2 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">Industries</p>
              {INDUSTRIES_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded px-3 py-2 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link href="/travel/insights" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">Insights</Link>
            <Link href="/travel/about" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">About</Link>
            <Link href="/travel/contact" onClick={() => setMenuOpen(false)} className="rounded px-2 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink">Contact</Link>

            <div className="mt-2 px-2">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center rounded-md bg-gold-dark text-sm font-medium text-paper"
              >
                Book a Call
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
