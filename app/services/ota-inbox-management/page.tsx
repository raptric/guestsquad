export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";

const PATH = "/services/ota-inbox-management";

export const metadata: Metadata = buildMetadata({
  title: "OTA Inbox Management Service | Guest Squad",
  description:
    "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
  path: PATH,
  ogImage: `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
  ogImageAlt: "24/7 OTA Inbox Management for Hotels and Vacation Rentals — Guest Squad",
});

const FAQS: FaqItem[] = [
  { q: "Can I outsource OTA inbox management?", a: "Yes. Guest Squad provides hospitality-trained agents who monitor and respond to agreed OTA guest conversations using approved property information and operating procedures." },
  { q: "Which OTA platforms does Guest Squad support?", a: "Guest Squad supports Booking.com, Expedia, Airbnb and Vrbo. Additional channels may be supported where access and compatible workflows are agreed." },
  { q: "Is 24/7 OTA guest messaging available?", a: "Yes. Coverage can be arranged around the clock, after hours or during agreed overflow periods." },
  { q: "Can you manage my Booking.com and Expedia inboxes?", a: "Yes. Agents can manage agreed guest conversations using authorized OTA access or compatible existing messaging systems." },
  { q: "Do I need to change my PMS?", a: "Not necessarily. Guest Squad works within compatible existing PMS and OTA messaging environments. Available workflows are confirmed during onboarding." },
  { q: "Can agents modify reservations or cancel bookings?", a: "Agents can handle authorized reservation requests within agreed policies and system permissions. Exceptions and financial decisions are escalated." },
  { q: "Will agents respond under my property's brand?", a: "Yes. Agents follow your approved brand communication guidelines, property information and guest policies." },
  { q: "Can you manage multiple properties?", a: "Yes. Coverage can be arranged for multiple properties or listings, with separate property information, procedures and escalation contacts." },
  { q: "Can Guest Squad work alongside AI messaging tools?", a: "Yes, where compatible workflows are agreed. Human agents can manage designated conversations and exceptions requiring human assistance." },
  { q: "Is OTA inbox management the same as OTA distribution management?", a: "No. OTA inbox management focuses on guest communication and related operational requests. Distribution management typically includes rates, inventory, listing administration and channel strategy." },
  { q: "Do you respond to guest reviews?", a: "Review responses may be included in the agreed service scope using approved property guidelines." },
  { q: "How much does outsourced OTA inbox management cost?", a: "Pricing depends on coverage hours, message workload, property count, supported channels and operational responsibilities. Guest Squad provides a tailored coverage proposal." },
];

export default function OtaInboxManagementPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="ota-inbox-management" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            "name": "OTA Inbox Management",
            "serviceType": "Managed OTA Inbox Management Service",
            "category": "Hospitality guest communication",
            "description": "Guest Squad provides outsourced OTA inbox management through hospitality-trained human agents who monitor and respond to guest conversations on Booking.com, Expedia, Airbnb and Vrbo, using each property's approved policies, existing systems and escalation procedures.",
            "url": `${SITE.url}${PATH}`,
            "provider": { "@id": `${SITE.url}/#organization` },
            "brand": { "@id": `${SITE.url}/#organization` },
            "areaServed": "Worldwide",
            "audience": [
              { "@type": "BusinessAudience", "audienceType": "Independent Hotel" },
              { "@type": "BusinessAudience", "audienceType": "Hotel Group" },
              { "@type": "BusinessAudience", "audienceType": "Serviced Apartment Operator" },
              { "@type": "BusinessAudience", "audienceType": "Vacation Rental Operator" },
            ],
            "availableChannel": {
              "@type": "ServiceChannel",
              "name": "Get a Coverage Quote",
              "serviceUrl": `${SITE.url}/contact`,
            },
            "mainEntityOfPage": { "@id": `${SITE.url}${PATH}#webpage` },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            "url": `${SITE.url}${PATH}`,
            "name": "OTA Inbox Management Service | Guest Squad",
            "description": "Outsource OTA inbox management to hospitality-trained human agents. 24/7 Booking.com, Expedia, Airbnb and Vrbo guest messaging support.",
            "inLanguage": "en",
            "dateModified": "2026-12-13",
            "isPartOf": { "@id": `${SITE.url}/#website` },
            "about": { "@id": `${SITE.url}${PATH}#service` },
            "mainEntity": { "@id": `${SITE.url}${PATH}#service` },
            "breadcrumb": { "@id": `${SITE.url}${PATH}#breadcrumb` },
            "primaryImageOfPage": {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              "url": `${SITE.url}/brand-assets/ota-inbox-management-og.jpg`,
              "width": 1200,
              "height": 630,
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": FAQS.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": { "@type": "Answer", "text": faq.a },
            })),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "OTA Inbox Management", path: PATH },
          ]),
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
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Live Human Agents · Managed OTA Inbox Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 OTA Inbox Management for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Outsource Booking.com, Expedia, Airbnb and Vrbo guest messaging to hospitality-trained human agents who work within your existing systems, follow your property policies and respond under your property&apos;s brand.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">
              OTA inbox management is available as a standalone service or as part of a broader{" "}
              <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">hotel answering</Link>,{" "}
              <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">vacation rental support</Link>{" "}
              or{" "}
              <Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">centralized reservations</Link>{" "}
              arrangement.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {[
                "24/7, after-hours and overflow OTA coverage",
                "Pre-booking, in-stay and post-stay support",
                "Guest requests, coordination and escalation",
                "Interaction records and shift handovers",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="mt-0.5 shrink-0 font-semibold text-gold-dark">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="ota_inbox_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Flexible coverage. Property-specific procedures. Written proposal before onboarding.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-hero.webp"
              alt="Hospitality operations specialist managing OTA guest conversations at a workstation."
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
              { icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", label: "Your Brand and Policies", note: "Agents reply using your approved property information and tone" },
              { icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Your Existing Systems", note: "Agents work in authorized OTA extranets and compatible PMS tools" },
              { icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", label: "Defined Escalation Paths", note: "Requests outside agreed permissions go to designated contacts" },
              { icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Operational Accountability", note: "Interactions, escalations and handovers are documented" },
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
        </div>
      </section>

      {/* PLATFORM TRUST STRIP */}
      <section className="border-b border-line bg-paper">
        <div className="container py-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">OTA platforms supported</p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Booking.com", color: "#003580" },
              { label: "Expedia", color: "#1B6EC2" },
              { label: "Airbnb", color: "#FF5A5F" },
              { label: "Vrbo", color: "#1D7CBC" },
            ].map((p) => (
              <span key={p.label} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} aria-hidden="true" />
                {p.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE INTRODUCTION + SYSTEMS IMAGE */}
      <Section id="what-is-ota-inbox-management">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/images/ota-inbox-management-systems.webp"
              alt="Hospitality agent reviewing OTA guest messages across workstation displays."
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">What Is OTA Inbox Management?</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Human Agents, Your Systems, Your Property Brand
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              OTA inbox management is the ongoing monitoring, answering and coordination of guest conversations received through online travel agencies. Guest Squad provides this as a managed human service — our hospitality-trained agents respond on behalf of your property, handle authorized guest requests and escalate matters that require your team&apos;s approval or physical intervention.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Agents use authorized access to your existing OTA extranets, property management systems and compatible unified messaging tools. Guest Squad is a managed operations service, not another messaging platform. Available workflows are confirmed during onboarding.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {[
                { label: "Human-managed communication", body: "Hospitality-trained agents handle conversations rather than relying solely on automated replies." },
                { label: "Your property brand and voice", body: "Replies follow your approved tone, guest policies and communication procedures." },
                { label: "Authorized access and guest information", body: "Agents access agreed OTA and PMS environments using property-authorized arrangements. Guest interactions follow your approved procedures. Agents do not store payment details or sensitive identity documents, and do not take actions outside agreed authority." },
                { label: "Your operational control", body: "Your team retains authority over financial decisions, policy exceptions and on-site operations. Compatible PMS tools include Cloudbeds, Mews, Guesty, Hostaway, Hospitable and ResNexus." },
              ].map((item) => (
                <div key={item.label}>
                  <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              OTA inbox management covers conversations originating through online travel agencies. Direct SMS, WhatsApp, email and live chat can be supported through our separate{" "}
              <Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                direct guest messaging service
              </Link>.
            </p>
          </div>
        </div>
      </Section>

      {/* WHAT'S INCLUDED — combined benefits + guest journey */}
      <Section surface id="scope">
        <SectionHeading
          eyebrow="What We Handle"
          title="OTA Guest Communication Across the Reservation Lifecycle"
          description="Our hospitality-trained agents cover OTA guest conversations from pre-booking through to post-stay, using your property's approved information, policies and escalation procedures."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Pre-Booking Inquiries",
              body: "Respond to approved questions about availability, rates, amenities, policies and property suitability. Support booking decisions using authorized information.",
            },
            {
              label: "Reservation Requests",
              body: "Assist with reservation information, permitted changes, special requests and arrival preparation within agreed policies.",
              href: "/services/reservation-support",
              linkLabel: "Reservation support",
            },
            {
              label: "Arrival Coordination",
              body: "Provide approved arrival instructions, coordinate late arrivals and assist with guest access inquiries through authorized procedures.",
            },
            {
              label: "In-Stay Guest Support",
              body: "Respond to property questions, record guest requests and coordinate housekeeping or maintenance escalations with the designated local team.",
            },
            {
              label: "Post-Stay Communication",
              body: "Handle agreed follow-up messages, review responses and routine post-departure inquiries where included in the agreed service scope.",
            },
            {
              label: "Escalation Handling",
              body: "Document requests outside agent authority and route them to the appropriate contact. All escalations are logged with full details for shift handover.",
            },
          ].map((cap) => (
            <div key={cap.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{cap.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              {"href" in cap && cap.href && (
                <Link href={cap.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {cap.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* OTA PLATFORMS */}
      <Section id="platforms">
        <SectionHeading
          eyebrow="Platform Coverage"
          title="OTA Inbox Management Across Your Booking Platforms"
          description="Guest Squad supports guest conversations across major online travel agencies using authorized access and platform-supported communication workflows. Available actions depend on the platform, your existing systems and the permissions agreed during onboarding."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              platform: "Booking.com Inbox Management",
              label: "B.", color: "#003580",
              body: "Our agents monitor and respond to Booking.com guest conversations, including pre-booking questions, arrival information, property policies and permitted reservation requests.",
              items: ["Room and amenity inquiries", "Check-in and check-out information", "Parking and accessibility questions", "Reservation modification requests", "Cancellation policy explanations", "Special requests and arrival coordination"],
              note: "Requests outside approved authority are escalated to your team.",
            },
            {
              platform: "Expedia Guest Messaging",
              label: "E.", color: "#1B6EC2",
              body: "Guest Squad supports Expedia guest conversations through authorized Partner Central access or compatible messaging systems.",
              items: ["Reservation inquiries", "Arrival and departure information", "Property policy questions", "Permitted booking changes", "Guest requests and operational escalations"],
              note: "Financial disputes, compensation and restricted account actions remain subject to agreed approval procedures.",
            },
            {
              platform: "Airbnb Inbox Management",
              label: "A.", color: "#FF5A5F",
              body: "Our agents support Airbnb hosts and professional vacation rental operators by responding to inquiries, coordinating arrival information and assisting guests throughout their stays.",
              items: ["Pre-booking questions", "House rules and property information", "Check-in instructions", "Guest access assistance", "In-stay requests and escalations", "Review responses when included in scope"],
              note: "Airbnb response standards may influence platform performance and Superhost eligibility. Guest Squad does not guarantee Superhost status or search ranking improvements.",
              href: "/services/airbnb-guest-support",
              linkLabel: "Airbnb guest support",
            },
            {
              platform: "Vrbo Inbox Management",
              label: "V.", color: "#1D7CBC",
              body: "Guest Squad supports Vrbo guest inquiries and reservation-related conversations using property-specific information and approved procedures.",
              items: ["Property and availability inquiries", "Arrival coordination", "House rules and amenities", "Reservation requests", "Cancellation policy explanations", "In-stay guest assistance"],
              note: "Hotels.com and other OTA channels may be supported where compatible access and operating procedures are agreed.",
            },
          ].map((p) => (
            <div key={p.platform} className="rounded-lg border border-line bg-paper p-6">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-bold text-white"
                  style={{ backgroundColor: p.color }}
                  aria-hidden="true"
                >
                  {p.label}
                </span>
                <h3 className="text-sm font-semibold text-ink">{p.platform}</h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-soft">{p.body}</p>
              <ul className="mt-4 flex flex-col gap-1.5">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-0.5 shrink-0 font-semibold text-gold-dark">·</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">{p.note}</p>
              {"href" in p && p.href && (
                <Link href={p.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {p.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* OPERATIONAL BOUNDARIES */}
      <Section surface id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Boundaries"
          title="What Our Agents Handle and What Your Team Controls"
          description="Guest Squad follows the authority limits agreed with your property. Requests outside those limits are documented and escalated rather than resolved through unauthorized commitments."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-emerald-900">Handled by agents</h3>
            </div>
            <ul className="mt-3 flex flex-col gap-1.5">
              {["Pre-booking inquiries", "Approved rate and availability information", "Property and amenity questions", "Check-in and check-out instructions", "Permitted reservation modifications", "Cancellation policy explanations", "Guest access assistance under approved procedures", "Guest requests and issue logging", "Review responses when in scope", "Coordination with designated property contacts"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-emerald-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v4m0 4h.01M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-amber-900">Logged for follow-up</h3>
            </div>
            <ul className="mt-3 flex flex-col gap-1.5">
              {["Non-urgent requests requiring on-site action", "Guest feedback requiring management response", "Unresolved administrative inquiries"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-700">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 3v5m0 2.5v.5M14 8A6 6 0 112 8a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              <h3 className="text-sm font-semibold text-red-900">Escalated to your team</h3>
            </div>
            <ul className="mt-3 flex flex-col gap-1.5">
              {["Refund and compensation decisions", "Cancellation disputes and chargebacks", "Unauthorized discounts or rate changes", "OTA account restrictions", "Serious guest complaints", "Security and safety concerns", "Matters requiring physical intervention"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 rounded-lg border border-line bg-paper p-5">
          <p className="text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">When your primary contact is unavailable:</span> each property brief includes a secondary escalation contact and instructions for how agents should proceed if neither contact can be reached. Unresolved urgent requests are logged with full details and flagged clearly in the shift handover.
          </p>
        </div>
      </Section>

      {/* COVERAGE + PROPERTY TYPES — two-column */}
      <Section id="coverage">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Who We Support</p>
            <h2 className="mt-3 text-2xl font-medium leading-tight tracking-tight text-ink">
              OTA Inbox Management for Every Property Type
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {[
                {
                  label: "Independent and boutique hotels",
                  body: "Extend your existing front-desk team with remote Booking.com, Expedia and other OTA guest messaging coverage.",
                  href: "/services/hotel-answering-service",
                  linkLabel: "Hotel answering service",
                },
                {
                  label: "Hotel groups and portfolios",
                  body: "Centralize guest messaging responsibilities across multiple properties while maintaining each property's individual policies and escalation contacts.",
                  href: "/services/central-reservations",
                  linkLabel: "Central reservations desk",
                },
                {
                  label: "Vacation rental operators",
                  body: "Support Airbnb, Vrbo and Booking.com guest conversations across multiple listings.",
                  href: "/services/vacation-rental-answering-service",
                  linkLabel: "Vacation rental answering service",
                },
                {
                  label: "Serviced apartments and extended-stay properties",
                  body: "Support reservation questions, arrival instructions and ongoing guest communication during agreed coverage hours.",
                },
              ].map((pt) => (
                <div key={pt.label}>
                  <h3 className="text-sm font-semibold text-ink">{pt.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{pt.body}</p>
                  {"href" in pt && pt.href && (
                    <Link href={pt.href} className="mt-1.5 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {pt.linkLabel} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Coverage Options</p>
            <h2 className="mt-3 text-2xl font-medium leading-tight tracking-tight text-ink">
              Coverage That Fits Your Operations
            </h2>
            <div className="mt-6 flex flex-col gap-5">
              {[
                {
                  label: "24/7 OTA inbox management",
                  body: "Continuous human coverage for agreed guest messaging responsibilities across your supported OTA channels.",
                },
                {
                  label: "After-hours OTA messaging",
                  body: "Evening, overnight, weekend and other scheduled coverage when your internal team is unavailable.",
                  href: "/services/after-hours-support",
                  linkLabel: "After-hours support",
                },
                {
                  label: "OTA inbox overflow support",
                  body: "Additional guest messaging capacity during busy periods, seasonal demand or temporary staffing gaps.",
                },
                {
                  label: "Dedicated hospitality staffing",
                  body: "Assigned staffing for operators requiring additional capacity or more specialized workflows, subject to an agreed proposal.",
                  href: "/services/dedicated-staffing",
                  linkLabel: "Dedicated hospitality staffing",
                },
              ].map((card) => (
                <div key={card.label}>
                  <h3 className="text-sm font-semibold text-ink">{card.label}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                  {"href" in card && card.href && (
                    <Link href={card.href} className="mt-1.5 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {card.linkLabel} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-lg border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-ink">Agreed response windows</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                OTA message response objectives are agreed during onboarding based on your supported platforms, coverage hours and expected message workload. Urgent requests follow your property&apos;s approved escalation procedures.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ONBOARDING */}
      <Section surface id="onboarding">
        <SectionHeading
          eyebrow="How It Works"
          title="How Our Managed OTA Inbox Service Works"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", title: "Define your coverage", body: "We review your OTA channels, property portfolio, message workload, existing systems and required coverage hours." },
            { step: "02", title: "Build your property brief", body: "We document approved guest information, property rules, reservation policies, brand communication guidelines and escalation contacts." },
            { step: "03", title: "Configure authorized access", body: "We establish the permitted systems, access arrangements and workflows agents will use to manage guest conversations." },
            { step: "04", title: "Begin managed coverage", body: "Agents respond to agreed guest inquiries, document operational exceptions and provide handover information according to the approved procedures." },
          ].map((s) => (
            <div key={s.step} className="flex items-start gap-4 rounded-lg border border-line bg-paper p-5">
              <span className="shrink-0 text-2xl font-medium text-gold-dark/40">{s.step}</span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          Quality review procedures, reporting frequency and response objectives are agreed during onboarding.
        </p>
      </Section>

      {/* REPORTING + DIFFERENTIATION */}
      <Section id="handover">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Reporting &amp; Accountability</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Every Conversation Has an Operational Outcome
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad records agreed interaction outcomes and escalation details so your property team can maintain continuity across shifts.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {[
                { title: "Interaction records", body: "Document relevant conversation outcomes according to the agreed operating workflow." },
                { title: "Escalation tracking", body: "Record requests requiring management approval or local intervention." },
                { title: "Shift handover", body: "Provide agreed handover information to support continuity between remote and on-site teams." },
                { title: "Quality review", body: "Review communication against approved property information and operating procedures, according to agreed quality arrangements." },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Human Service vs Software</p>
              <h3 className="mt-3 text-lg font-medium text-ink">Managed by people, within your existing tools</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                A unified inbox brings guest messages together. An outsourced OTA inbox management service provides people to monitor those conversations, respond to guests and coordinate operational exceptions. Guest Squad works within compatible existing tools rather than requiring your property to replace its software.
              </p>
            </div>
          </div>
          <div>
            <div className="rounded-lg border border-line bg-paper overflow-hidden">
              <p className="border-b border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">OTA inbox handover</p>
              <div className="divide-y divide-line">
                {[
                  {
                    platform: "Booking.com",
                    request: "Twin room availability inquiry",
                    outcome: "Replied using approved information",
                    resolved: true,
                    color: "#003580",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="#003580" opacity="0.12"/>
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#003580" strokeWidth="1.4"/>
                        <circle cx="8" cy="12" r="2" fill="#003580"/>
                        <path d="M13 10h4M13 12h3M13 14h4" stroke="#003580" strokeWidth="1.2" strokeLinecap="round"/>
                      </svg>
                    ),
                  },
                  {
                    platform: "Airbnb",
                    request: "Wi-Fi access question",
                    outcome: "Replied with property instructions",
                    resolved: true,
                    color: "#FF5A5F",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="#FF5A5F" opacity="0.12"/>
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#FF5A5F" strokeWidth="1.4"/>
                        <path d="M12 16a1 1 0 100-2 1 1 0 000 2z" fill="#FF5A5F"/>
                        <path d="M9.5 13.5a3.5 3.5 0 015 0" stroke="#FF5A5F" strokeWidth="1.3" strokeLinecap="round"/>
                        <path d="M7 11a6 6 0 0110 0" stroke="#FF5A5F" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                    ),
                  },
                  {
                    platform: "Expedia",
                    request: "Reservation date change",
                    outcome: "Handled within permitted policy",
                    resolved: true,
                    color: "#1B6EC2",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="#1B6EC2" opacity="0.12"/>
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#1B6EC2" strokeWidth="1.4"/>
                        <rect x="6" y="9" width="12" height="2" rx="1" fill="#1B6EC2" opacity="0.5"/>
                        <path d="M6 13h8" stroke="#1B6EC2" strokeWidth="1.2" strokeLinecap="round"/>
                        <path d="M15 13l2-2 2 2" stroke="#1B6EC2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ),
                  },
                  {
                    platform: "Vrbo",
                    request: "Cancellation dispute",
                    outcome: "Escalated to property manager",
                    resolved: false,
                    color: "#1D7CBC",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" fill="#1D7CBC" opacity="0.12"/>
                        <rect x="2" y="5" width="20" height="14" rx="2" stroke="#1D7CBC" strokeWidth="1.4"/>
                        <path d="M12 9v3m0 2.5V15" stroke="#1D7CBC" strokeWidth="1.5" strokeLinecap="round"/>
                        <circle cx="12" cy="12" r="5" stroke="#1D7CBC" strokeWidth="1.2"/>
                      </svg>
                    ),
                  },
                ].map((row) => (
                  <div key={row.platform} className="flex items-center gap-4 px-5 py-4">
                    <div className="shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface">
                      {row.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-ink-muted">{row.platform}</p>
                      <p className="mt-0.5 truncate text-sm text-ink">{row.request}</p>
                    </div>
                    <span className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                      row.resolved
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${row.resolved ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {row.resolved ? "Resolved" : "Escalated"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* MID-PAGE CTA */}
      <section className="border-y border-line bg-ink">
        <div className="container py-12 md:py-14">
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get Your OTA Inboxes Covered</p>
              <p className="mt-2 text-xl font-medium text-paper md:text-2xl">Consistent guest communication across every booking platform.</p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/65">Tell us about your properties, supported platforms and coverage requirements.</p>
            </div>
            <div className="shrink-0">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="ota_inbox_mid_cta">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <Section surface id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">OTA Inbox Management Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing is based on the operational coverage required by your property, including supported booking channels, anticipated message volume, number of properties, coverage hours and permitted responsibilities. We provide a written coverage proposal based on your requirements.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">What&apos;s Included</h3>
              <ul className="flex flex-col gap-2">
                {[
                  "Agreed OTA platforms and messaging channels",
                  "Hospitality-trained human agents",
                  "Property-specific operating procedures",
                  "Guest request handling and escalation",
                  "Interaction records and shift handovers",
                  "Agreed coverage hours",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="font-semibold text-gold-dark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="ota_inbox_pricing">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Month-to-month agreements with 30 days&apos; notice.</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="mb-3 text-sm font-semibold text-ink">What Shapes Your Pricing</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Number of properties or listings",
                  "OTA platform mix",
                  "Expected guest message workload",
                  "Coverage hours and schedules",
                  "Required staffing model",
                  "Reservation and escalation responsibilities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="mb-3 text-sm font-semibold text-ink">Getting Started</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                Tell us about your properties, current OTA platforms and coverage requirements. We will review the requirements and prepare a coverage proposal.
              </p>
              <div className="mt-4">
                <CoverageReviewButton variant="gold" size="sm" ctaLocation="ota_inbox_getting_started">
                  Get a Coverage Quote
                </CoverageReviewButton>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHeading
          eyebrow="FAQs"
          title="Frequently Asked Questions About OTA Inbox Management"
        />
        <div className="mt-8 max-w-3xl">
          <FaqAccordion items={FAQS} defaultOpenCount={1} />
        </div>
      </Section>

      {/* RESOURCES */}
      <Section surface id="guides">
        <SectionHeading
          eyebrow="Resources"
          title="OTA Guest Messaging Guides and Resources"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              label: "Booking.com Message Support Guide",
              note: "How to manage Booking.com guest messages and handle inbox operations effectively.",
              href: "/resources/booking-com-message-support",
            },
            {
              label: "Hotel Guest Messaging SOP Template",
              note: "Document your property's approved responses, escalation contacts and communication procedures.",
              href: "/resources/hotel-guest-messaging-sop-template",
            },
          ].map((r) => (
            <Link key={r.label} href={r.href} className="group rounded-lg border border-line bg-paper p-5 transition-colors hover:border-gold-dark/40">
              <p className="text-sm font-semibold text-ink group-hover:text-gold-dark">{r.label} →</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{r.note}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* backward-compat anchors */}
      <span id="scope-compat" aria-hidden="true" />
      <span id="response-times" aria-hidden="true" />

      {/* FINAL CTA */}
      <CtaSection
        title="Get Your OTA Inboxes Covered"
        description="Give your guests consistent communication across Booking.com, Expedia, Airbnb and Vrbo without requiring your internal team to monitor every conversation around the clock. Tell us about your properties, supported platforms and coverage requirements."
        primaryCta="Get a Coverage Quote"
        ctaElement={
          <div className="flex flex-col items-center gap-3">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="ota_inbox_final_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
            <p className="text-xs text-paper/50">Hospitality-trained human agents. Your systems. Your policies. Your brand.</p>
          </div>
        }
      />
    </>
  );
}
