import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";
import { SITE } from "@/lib/site-data";

export function TravelFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/brand-assets/guestsquad-logo-horizontal.svg"
                alt="Guest Squad"
                width={140}
                height={28}
                className="h-7 w-auto"
              />
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                Travel
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              Managed operations and customer support for the global travel and tourism industry.
            </p>
            <div className="mt-4">
              <a
                href="https://www.linkedin.com/company/guest-squad/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Guest Squad on LinkedIn"
                className="inline-flex items-center justify-center rounded-md border border-line p-2 text-ink-muted hover:border-gold-dark hover:text-gold-dark transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Industries
            </p>
            <ul className="flex flex-col gap-2.5">
              {TRAVEL_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/travel/services/${s.slug}`}
                    className="text-sm text-ink-soft hover:text-ink"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Solutions
            </p>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Reservations Support", href: "/travel/services" },
                { label: "Passenger Services", href: "/travel/services" },
                { label: "Managed Operations", href: "/travel/services" },
                { label: "Dedicated Staffing", href: "/travel/services" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-ink-soft hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Company
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/about" className="text-sm text-ink-soft hover:text-ink">
                  About Guest Squad
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-ink-soft hover:text-ink">
                  Hospitality Solutions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ink-soft hover:text-ink">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-sm text-ink-soft hover:text-ink">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-ink-soft">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-ink-soft">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
