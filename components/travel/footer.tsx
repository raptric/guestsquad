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
              Guest operations support for travel and tourism businesses. Bookings, guest communication, and operations support — human, 24/7.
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
              Services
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
              Company
            </p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/travel" className="text-sm text-ink-soft hover:text-ink">
                  Travel Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-ink-soft hover:text-ink">
                  About Guest Squad
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-ink-soft hover:text-ink">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-ink-soft hover:text-ink">
                  Hospitality Site
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Get Started
            </p>
            <p className="mb-4 text-sm leading-relaxed text-ink-soft">
              Book a discovery call to see how Guest Squad can support your travel operation.
            </p>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Call
            </a>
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
