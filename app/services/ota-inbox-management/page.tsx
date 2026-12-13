export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

export const metadata: Metadata = buildMetadata({
  title: "OTA Inbox Management Service | Guest Squad",
  description:
    "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
  path: "/services/ota-inbox-management",
  ogImage: `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
  ogImageAlt: "Guest Squad OTA inbox management — hospitality-trained agents managing OTA guest messaging 24/7.",
});

const PATH = "/services/ota-inbox-management";

const FAQS = [
  {
    q: "Can I outsource OTA inbox management?",
    a: "Yes. Guest Squad provides hospitality-trained human agents who manage agreed OTA guest conversations using approved property information and procedures.",
  },
  {
    q: "Which OTA platforms do you support?",
    a: "Booking.com, Expedia, Airbnb and Vrbo are supported, with additional channels subject to compatible access and agreed workflows.",
  },
  {
    q: "Is 24/7 OTA inbox coverage available?",
    a: "Yes. Coverage can be arranged around the clock, after hours or during agreed overflow periods.",
  },
  {
    q: "Can I purchase OTA inbox management as a standalone service?",
    a: "Yes. Standalone OTA inbox coverage and broader hospitality guest operations arrangements are both available.",
  },
  {
    q: "Do I need to change my PMS?",
    a: "Not necessarily. Guest Squad works within compatible existing systems. Available workflows are confirmed during onboarding.",
  },
  {
    q: "Can agents modify reservations or cancel bookings?",
    a: "Agents handle authorized reservation requests within agreed policies and system permissions. Exceptions and financial decisions are escalated.",
  },
  {
    q: "Will agents respond under my property's brand?",
    a: "Yes. Agents follow approved brand communication guidelines, property information and guest policies.",
  },
  {
    q: "Can you manage multiple properties or listings?",
    a: "Yes. Coverage can be arranged across multiple properties with separate policies and escalation contacts.",
  },
  {
    q: "Can Guest Squad work alongside AI messaging tools?",
    a: "Yes, where compatible workflows are agreed. Human agents can handle designated conversations and operational exceptions.",
  },
  {
    q: "How much does OTA inbox management cost?",
    a: "Pricing depends on coverage hours, message workload, supported platforms, property count and operational responsibilities.",
  },
];

export default function OtaInboxManagementPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="ota-inbox-management" />
      <JsonLd
        data={[
          serviceSchema({
            name: "OTA Inbox Management Service",
            description:
              "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
            path: PATH,
            audienceTypes: ["Hotel", "LodgingBusiness", "VacationRental"],
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "OTA Inbox Management Service | Guest Squad",
            description:
              "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "OTA Inbox Management", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "OTA Inbox Management", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Managed OTA Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 OTA Inbox Management for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Outsource Booking.com, Expedia, Airbnb and Vrbo guest messaging to hospitality-trained human agents who work within your existing systems, follow your property policies and respond under your brand.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
              Available as standalone OTA inbox coverage or as part of a broader hospitality guest operations service.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "24/7, after-hours and overflow coverage",
                "Pre-booking and reservation inquiries",
                "Arrival coordination and in-stay support",
                "Documented escalations and handovers",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-ink-soft">
                  <span className="font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="ota_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">Your systems. Your policies. Our people.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-hero.webp"
              alt="Hospitality-trained agent managing OTA inbox messages for hotels and vacation rentals"
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* REASSURANCE STRIP */}
      <section className="border-b border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
                label: "Hospitality-Trained Human Agents",
                note: "No bots, no automated menus",
              },
              {
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9",
                label: "Your Property Brand and Policies",
                note: "Agents follow your approved procedures",
              },
              {
                icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
                label: "Existing OTA and PMS Systems",
                note: "No new software required",
              },
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                label: "Defined Escalation Procedures",
                note: "Agreed handovers and follow-up",
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-gold-dark">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-paper">{item.label}</p>
                  <p className="mt-0.5 text-xs text-paper/55">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
          {/* OTA platform strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Supported platforms</p>
            {[
              { label: "Booking.com", color: "#003580" },
              { label: "Expedia", color: "#FFC72C" },
              { label: "Airbnb", color: "#FF5A5F" },
              { label: "Vrbo", color: "#1A5276" },
            ].map((p) => (
              <span key={p.label} className="flex items-center gap-1.5 text-sm text-paper/80">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                {p.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE DEFINITION */}
      <Section surface id="what-is-ota-inbox-management">
        <SectionHeading
          eyebrow="The Service"
          title="Human-Managed OTA Inbox Management"
        />
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">
          OTA inbox management is the monitoring, answering and coordination of guest conversations received through online travel agencies. Guest Squad provides outsourced OTA inbox management through hospitality-trained human agents who respond on behalf of hotels and vacation rental operators using approved property information, policies and escalation procedures.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
          OTA inbox management covers guest conversations originating through booking platforms. Direct SMS, WhatsApp, email and live chat can be supported through our separate{" "}
          <Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            guest messaging service
          </Link>
          .
        </p>
      </Section>

      {/* CAPABILITIES */}
      <Section id="scope">
        <SectionHeading
          eyebrow="What We Handle"
          title="What Our OTA Inbox Management Service Includes"
          description="From pre-booking inquiries to arrival coordination, in-stay requests and operational escalations."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
              label: "Pre-Booking Inquiries",
              body: "Respond to questions about availability, room types, amenities, rates and property policies using approved information.",
            },
            {
              icon: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1z",
              label: "Reservation Requests",
              body: "Handle reservation inquiries, permitted modifications, cancellation policy questions and special requests within agreed authority.",
              href: "/services/reservation-support",
              linkLabel: "Hotel reservation support",
            },
            {
              icon: "M3 9l7-7 7 7v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9z",
              label: "Arrival Coordination",
              body: "Provide approved check-in instructions, coordinate late arrivals and assist with guest access inquiries.",
            },
            {
              icon: "M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h6m-6 3h4",
              label: "In-Stay Guest Support",
              body: "Answer property questions, record guest requests and coordinate housekeeping or maintenance escalations with designated local teams.",
            },
            {
              icon: "M9 17v-2m3 2v-4m3 4v-6M5 17v-2M3 7h14M3 11h14",
              label: "Post-Stay Communication",
              body: "Manage agreed follow-up inquiries and review responses where included in the service scope.",
            },
            {
              icon: "M15 17H5a2 2 0 01-2-2V6a2 2 0 012-2h3l2-2 2 2h3a2 2 0 012 2v9a2 2 0 01-2 2zM9 11l2 2 4-4",
              label: "Operational Escalation",
              body: "Document requests requiring management approval or local intervention and route them through agreed escalation procedures.",
            },
          ].map((cap) => (
            <div key={cap.label} className="rounded-lg border border-line bg-paper p-5 md:p-6">
              <span className="text-gold-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={cap.icon} />
                </svg>
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{cap.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              {"href" in cap && cap.href && (
                <Link href={cap.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {cap.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* SYSTEMS */}
      <Section surface id="systems">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Systems Compatibility</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              We Work Within Your Existing OTA and PMS Systems
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Guest Squad is a managed human service, not another messaging software platform. Our agents operate within authorized OTA extranets, compatible property management systems and existing unified guest inboxes. Your property does not necessarily need to change its software.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {[
                {
                  label: "Native OTA extranets",
                  body: "Authorized access to supported property-facing OTA messaging environments.",
                },
                {
                  label: "Property management systems",
                  body: "Compatible workflows using systems such as Cloudbeds, Mews, Guesty, Hostaway, Hospitable and ResNexus, subject to confirmation during onboarding.",
                },
                {
                  label: "Unified guest messaging inboxes",
                  body: "Agents can work within compatible existing centralized inboxes.",
                },
                {
                  label: "AI-assisted workflows",
                  body: null,
                  bodyEl: (
                    <>
                      Human agents can handle designated conversations and exceptions alongside existing messaging automation.{" "}
                      <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                        AI-human escalation →
                      </Link>
                    </>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 rounded-lg border border-line bg-paper px-4 py-3.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                      {item.bodyEl ?? item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Agents follow property-approved account access arrangements, permitted actions and guest information handling procedures.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-systems.webp"
              alt="Agent working at a reservations workstation managing OTA messaging systems"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section id="platforms">
        <SectionHeading
          eyebrow="Platform Coverage"
          title="OTA Inbox Management Across Your Booking Platforms"
          description="Manage hotel OTA messaging and vacation rental guest conversations across major booking platforms using authorized access and property-specific operating procedures."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              badge: { letter: "B.", color: "#003580" },
              label: "Booking.com Inbox Management",
              body: "Support Booking.com guest conversations including room inquiries, arrival instructions, reservation modification requests, special requests and cancellation policy questions. Requests outside agreed authority are escalated.",
              href: null,
            },
            {
              badge: { letter: "E.", color: "#1a6faf" },
              label: "Expedia Guest Messaging",
              body: "Manage Expedia guest inquiries through authorized Partner Central access or compatible messaging systems, including reservation information, permitted booking changes, arrival coordination and operational requests.",
              href: null,
            },
            {
              badge: { letter: "A.", color: "#FF5A5F" },
              label: "Airbnb Inbox Management",
              body: "Support Airbnb inquiries, house rules, arrival instructions, guest access, in-stay requests and agreed review responses. Coverage supports your communication processes.",
              href: "/services/airbnb-guest-support",
              linkLabel: "Airbnb guest support",
            },
            {
              badge: { letter: "V.", color: "#1A5276" },
              label: "Vrbo Inbox Management",
              body: "Manage property inquiries, reservation questions, arrival coordination, cancellation policy explanations and in-stay guest requests across supported Vrbo listings.",
              href: null,
            },
          ].map((p) => (
            <div key={p.label} className="rounded-lg border border-line bg-paper p-5 md:p-6">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded text-[11px] font-bold text-white"
                style={{ backgroundColor: p.badge.color }}
              >
                {p.badge.letter}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-ink">{p.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              {p.href && (
                <Link href={p.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {p.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Hotels.com and other channels may be supported where compatible access and operating procedures are agreed.
        </p>
      </Section>

      {/* ESCALATION */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Scope"
          title="We Handle the Conversation. You Retain Control."
          description="Guest Squad follows the authority limits agreed with your property. Our agents handle routine guest requests and escalate decisions requiring additional approval."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Handled by our agents</p>
            <ul className="flex flex-col gap-2.5">
              {[
                "Pre-booking inquiries and property information",
                "Approved rates and availability information",
                "Permitted reservation modifications",
                "Cancellation policy explanations",
                "Arrival instructions and guest access assistance",
                "Routine guest requests and follow-up",
                "Agreed review responses",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Escalated to your team</p>
            <ul className="flex flex-col gap-2.5">
              {[
                "Refunds, compensation and chargebacks",
                "Cancellation disputes and unauthorized rate changes",
                "Conflicting reservation or availability records",
                "OTA account restrictions",
                "Serious complaints and security concerns",
                "Matters requiring physical intervention",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-xs text-ink-muted">
              Non-urgent unresolved requests are recorded for follow-up. Urgent requests follow approved escalation procedures, including secondary contacts where agreed.
            </p>
          </div>
        </div>
      </Section>

      {/* COVERAGE / PROPERTY TYPES */}
      <Section id="coverage">
        <SectionHeading
          eyebrow="Coverage Options"
          title="OTA Inbox Coverage That Fits Your Operations"
        />
        <div className="mt-8 grid gap-8 sm:grid-cols-2" id="by-property-type">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Who we support</p>
            {[
              {
                label: "Independent and boutique hotels",
                body: "Extend your existing front desk with remote Booking.com, Expedia and other OTA guest messaging coverage.",
                href: "/services/hotel-answering-service",
                linkLabel: "Hotel answering service",
              },
              {
                label: "Hotel groups and portfolios",
                body: "Centralize OTA guest communication while maintaining separate property policies and escalation contacts.",
                href: "/services/central-reservations",
                linkLabel: "Central reservations",
              },
              {
                label: "Vacation rental operators",
                body: "Manage Airbnb, Vrbo and other OTA conversations across multiple listings without outsourcing your entire property management operation.",
                href: "/services/vacation-rental-answering-service",
                linkLabel: "Vacation rental answering service",
              },
              {
                label: "Serviced apartments",
                body: "Support reservation inquiries, arrival instructions and guest communication during agreed hours.",
                href: null,
              },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-line bg-paper px-4 py-4">
                <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                {item.href && (
                  <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Coverage options</p>
            {[
              {
                label: "24/7 OTA inbox management",
                body: "Continuous human coverage for agreed OTA responsibilities.",
                href: null,
              },
              {
                label: "After-hours OTA messaging",
                body: "Evening, overnight and weekend coverage.",
                href: "/services/after-hours-support",
                linkLabel: "After-hours support",
              },
              {
                label: "OTA inbox overflow support",
                body: "Additional capacity during busy periods and seasonal demand.",
                href: null,
              },
              {
                label: "Dedicated hospitality staffing",
                body: "Assigned staffing arrangements for more specialized operational requirements.",
                href: "/services/dedicated-staffing",
                linkLabel: "Dedicated staffing",
              },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-line bg-paper px-4 py-4">
                <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                {item.href && (
                  <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Response times strip */}
        <div className="mt-6 rounded-lg border border-line bg-surface px-5 py-4" id="response-times">
          <p className="text-sm text-ink-soft">
            <span className="font-semibold text-ink">OTA response objectives</span> are agreed during onboarding based on supported platforms, coverage hours and anticipated workload.
          </p>
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-10 md:py-12">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get a Coverage Quote</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">24/7, after-hours or overflow OTA coverage.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Scoped, priced and confirmed in writing.</p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="ota_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* ONBOARDING */}
      <Section surface id="onboarding">
        <SectionHeading
          eyebrow="Getting Started"
          title="From Onboarding to Managed Coverage"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Define coverage", body: "Review your properties, OTA channels, message workload and required hours." },
            { step: "02", title: "Build your property brief", body: "Document policies, brand voice, approved responses and escalation contacts." },
            { step: "03", title: "Configure access", body: "Establish authorized system access and permitted workflows." },
            { step: "04", title: "Begin coverage", body: "Manage guest conversations, record outcomes and coordinate operational exceptions." },
          ].map((s) => (
            <div key={s.step} className="rounded-lg border border-line bg-paper px-5 py-5">
              <p className="text-xs font-medium text-ink-muted">{s.step}</p>
              <p className="mt-2 text-sm font-semibold text-ink">{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-lg border border-line bg-paper px-6 py-5">
          <h3 className="text-sm font-semibold text-ink">Operational accountability</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Quality review procedures, response objectives, interaction records and shift handover requirements are agreed during onboarding.
          </p>
        </div>

        {/* Illustrative handover panel */}
        <div className="mt-6" id="handover">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Example — illustrative OTA inbox handover</p>
          <div className="overflow-hidden rounded-lg border border-line">
            <div className="grid grid-cols-[2rem_1fr_6rem] items-center gap-x-4 border-b border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
              <span>OTA</span>
              <span>Request summary</span>
              <span className="text-right">Outcome</span>
            </div>
            {[
              {
                badge: { letter: "B.", color: "#003580" },
                request: "Guest asking about early check-in at 11am for anniversary stay",
                outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" },
              },
              {
                badge: { letter: "A.", color: "#FF5A5F" },
                request: "Requesting extra towels and pillow — in-stay request night 2",
                outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" },
              },
              {
                badge: { letter: "E.", color: "#1a6faf" },
                request: "Cancellation request citing change of travel plans, seeks refund",
                outcome: { label: "Escalated", cls: "text-amber-700 bg-amber-50" },
              },
              {
                badge: { letter: "V.", color: "#1A5276" },
                request: "Query about parking availability and self check-in code",
                outcome: { label: "Resolved", cls: "text-emerald-700 bg-emerald-50" },
              },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-[2rem_1fr_6rem] items-center gap-x-4 border-b border-line px-4 py-3 last:border-b-0">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white"
                  style={{ backgroundColor: row.badge.color }}
                >
                  {row.badge.letter}
                </span>
                <p className="truncate text-sm text-ink-soft">{row.request}</p>
                <span className={`justify-self-end whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${row.outcome.cls}`}>
                  {row.outcome.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">OTA Inbox Management Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing depends on your OTA platform mix, property count, expected message workload, coverage hours and operational responsibilities. We provide a written coverage proposal based on your requirements.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s included</p>
              <ul className="flex flex-col gap-2">
                {[
                  "Hospitality-trained human agents",
                  "Agreed OTA channels and coverage hours",
                  "Property-specific operating procedures",
                  "Guest request handling and escalation",
                  "Interaction records and shift handovers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-4 flex flex-col gap-3">
              <p className="text-xs text-ink-muted">Month-to-month · 30 days&apos; notice</p>
              <CoverageReviewButton variant="gold" ctaLocation="ota_price_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="text-xs text-ink-muted">✓ Agreed scope · ✓ No automatic continuation · ✓ Flexible coverage</p>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-surface p-7">
            <p className="mb-3 text-sm font-semibold text-ink">What shapes your pricing:</p>
            <ul className="flex flex-col gap-2.5">
              {[
                "Number of properties or listings",
                "Supported booking platforms",
                "Expected messaging volume",
                "Coverage schedule",
                "Staffing requirements",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface id="faq">
        <SectionHeading
          title="Frequently Asked Questions About OTA Inbox Management"
        />
        <div className="mt-8 max-w-3xl">
          <FaqAccordion items={FAQS} defaultOpenCount={1} />
        </div>
      </Section>

      {/* RESOURCES */}
      <Section id="guides">
        <SectionHeading
          eyebrow="Resources"
          title="Related Services and Resources"
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            {
              label: "Booking.com Message Support",
              description: "How to manage Booking.com guest messages effectively.",
              href: "/resources/booking-com-message-support",
            },
            {
              label: "Hotel Guest Messaging SOP Template",
              description: "A starting framework for guest messaging operating procedures.",
              href: "/resources/hotel-guest-messaging-sop-template",
            },
          ].map((resource) => (
            <Link
              key={resource.label}
              href={resource.href}
              className="group rounded-lg border border-line bg-paper px-5 py-5 transition-colors hover:border-gold-dark/40"
            >
              <p className="text-sm font-semibold text-ink group-hover:text-gold-dark">{resource.label} →</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{resource.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-xs text-ink-muted">Related services:</span>
          {[
            { label: "Hotel Answering Service", href: "/services/hotel-answering-service" },
            { label: "Guest Messaging", href: "/services/guest-messaging" },
            { label: "After-Hours Support", href: "/services/after-hours-support" },
            { label: "Reservation Support", href: "/services/reservation-support" },
            { label: "Vacation Rental Answering", href: "/services/vacation-rental-answering-service" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="text-xs text-gold-dark underline underline-offset-2 hover:text-gold"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="Get Your OTA Inboxes Covered"
        description="Keep guest conversations moving across Booking.com, Expedia, Airbnb and Vrbo with hospitality-trained human agents working within your existing operations."
      />
    </>
  );
}
