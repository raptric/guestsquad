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
              Managed Hospitality Operations
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 OTA Inbox Management for Hotels and Vacation Rentals
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              Outsource Booking.com, Expedia, Airbnb and Vrbo guest messaging to hospitality-trained human agents who work within your existing systems, follow your property policies and respond under your property&apos;s brand.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">
              From pre-booking questions and reservation changes to late arrivals and in-stay requests, Guest Squad manages your OTA guest conversations during agreed coverage hours while your team retains control of operational decisions.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {["Booking.com", "Expedia", "Airbnb", "Vrbo"].map((p) => (
                <span key={p} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink-soft">
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="ota_inbox_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              24/7, after-hours and overflow coverage available.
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

      {/* SERVICE DEFINITION */}
      <Section surface id="what-is-ota-inbox-management">
        <SectionHeading
          title="What Is OTA Inbox Management?"
          description="OTA inbox management is the ongoing monitoring, answering and coordination of guest conversations received through online travel agencies such as Booking.com, Expedia, Airbnb and Vrbo."
        />
        <div className="mt-4 max-w-3xl">
          <p className="text-base leading-relaxed text-ink-soft">
            Guest Squad provides this as a managed human service. Our hospitality-trained agents respond on behalf of your property, handle authorized guest requests and escalate matters that require your team&apos;s approval or physical intervention.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            The service can support existing front-desk teams, centralized reservations desks and vacation rental operations during agreed coverage hours. OTA inbox management covers conversations originating through online travel agencies. Direct SMS, WhatsApp, email and website chat can be supported through our separate{" "}
            <Link href="/services/guest-messaging" className="text-gold-dark underline underline-offset-2 hover:text-gold">
              direct guest messaging service
            </Link>.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            OTA inbox management is available as a standalone service or as part of a broader{" "}
            <Link href="/services/hotel-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">hotel answering</Link>,{" "}
            <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">vacation rental support</Link>{" "}
            or{" "}
            <Link href="/services/central-reservations" className="text-gold-dark underline underline-offset-2 hover:text-gold">centralized reservations</Link>{" "}
            arrangement.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Human-managed communication", body: "Hospitality-trained agents handle conversations rather than relying solely on automated replies." },
            { label: "Your property brand", body: "Replies follow your approved tone, guest policies and communication procedures." },
            { label: "Your existing systems", body: "Agents work within authorized OTA extranets, PMS platforms or compatible unified inboxes." },
            { label: "Your operational control", body: "Your team retains authority over financial decisions, policy exceptions and on-site operations." },
          ].map((card) => (
            <div key={card.label} className="rounded-lg border border-line bg-paper p-6">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-dark/10 text-gold-dark">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3 className="text-sm font-semibold text-ink">{card.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* COMMERCIAL BENEFITS */}
      <Section id="benefits">
        <SectionHeading
          eyebrow="Why Properties Choose Us"
          title="Keep Your OTA Guest Conversations Covered"
          description="Unanswered OTA messages create additional work for property teams and can delay booking decisions, arrival coordination and guest assistance. Guest Squad provides an extension of your hospitality operations team, covering guest conversations during the hours you need support."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Reduce front-desk interruptions", body: "Let your reception team focus on guests at the property while remote agents handle agreed OTA messaging responsibilities." },
            { title: "Support booking inquiries", body: "Respond to questions about room types, availability, amenities, rates and property policies using approved information." },
            { title: "Cover evenings, nights and weekends", body: "Maintain guest communication when your on-site team is unavailable or operating with reduced staffing." },
            { title: "Maintain consistent guest communication", body: "Apply property-specific policies and approved procedures across different booking platforms." },
            { title: "Coordinate operational exceptions", body: "Route requests requiring refunds, compensation, management decisions or local intervention to the appropriate contact." },
            { title: "Support multiple properties", body: "Manage OTA guest conversations across a portfolio while maintaining separate property policies and escalation contacts." },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* OTA PLATFORMS */}
      <Section surface id="platforms">
        <SectionHeading
          eyebrow="Platform Coverage"
          title="OTA Inbox Management Across Your Booking Platforms"
          description="Guest Squad supports guest conversations across major online travel agencies using authorized access and platform-supported communication workflows. Available actions depend on the platform, your existing systems and the permissions agreed during onboarding."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              platform: "Booking.com Inbox Management",
              label: "B.",
              labelColor: "#003580",
              body: "Our agents monitor and respond to Booking.com guest conversations, including pre-booking questions, arrival information, property policies and permitted reservation requests.",
              items: ["Room and amenity inquiries", "Check-in and check-out information", "Parking and accessibility questions", "Reservation modification requests", "Cancellation policy explanations", "Special requests and arrival coordination"],
              note: "Requests outside approved authority are escalated to your team.",
            },
            {
              platform: "Expedia Guest Messaging",
              label: "E.",
              labelColor: "#1B6EC2",
              body: "Guest Squad supports Expedia guest conversations through authorized Partner Central access or compatible messaging systems.",
              items: ["Reservation inquiries", "Arrival and departure information", "Property policy questions", "Permitted booking changes", "Guest requests and operational escalations"],
              note: "Financial disputes, compensation and restricted account actions remain subject to agreed approval procedures.",
            },
            {
              platform: "Airbnb Inbox Management",
              label: "A.",
              labelColor: "#FF5A5F",
              body: "Our agents support Airbnb hosts and professional vacation rental operators by responding to inquiries, coordinating arrival information and assisting guests throughout their stays.",
              items: ["Pre-booking questions", "House rules and property information", "Check-in instructions", "Guest access assistance", "In-stay requests and escalations", "Review responses when included in scope"],
              note: "Airbnb response standards may influence platform performance and Superhost eligibility. Guest Squad does not guarantee Superhost status or search ranking improvements.",
              href: "/services/airbnb-guest-support",
              linkLabel: "Airbnb guest support",
            },
            {
              platform: "Vrbo Inbox Management",
              label: "V.",
              labelColor: "#1D7CBC",
              body: "Guest Squad supports Vrbo guest inquiries and reservation-related conversations using property-specific information and approved procedures.",
              items: ["Property and availability inquiries", "Arrival coordination", "House rules and amenities", "Reservation requests", "Cancellation policy explanations", "In-stay guest assistance"],
              note: "Hotels.com and other OTA channels may be supported where compatible access and operating procedures are agreed.",
            },
          ].map((p) => (
            <div key={p.platform} className="rounded-lg border border-line bg-paper p-6">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-bold text-white"
                  style={{ backgroundColor: p.labelColor }}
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

      {/* EXISTING SYSTEMS */}
      <Section id="systems">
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Existing Systems</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              We Work Within Your Existing OTA and PMS Systems
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad is a managed operations service, not another messaging software platform. Agents use authorized access to your existing OTA inboxes, property management systems and supported unified messaging tools. Available workflows are confirmed during onboarding.
            </p>
            <div className="mt-6 flex flex-col gap-5">
              {[
                {
                  title: "Native OTA extranets",
                  body: "Where authorized, agents work within the property-facing messaging environments provided by Booking.com, Expedia, Airbnb and Vrbo.",
                },
                {
                  title: "Property management systems",
                  body: "Where compatible, agents manage OTA guest conversations through your existing PMS and its supported messaging functions — including Cloudbeds, Mews, Guesty, Hostaway, Hospitable and ResNexus.",
                },
                {
                  title: "Unified guest messaging inboxes",
                  body: "If your property already consolidates OTA messages into a shared inbox, agents can work within that environment where access and functionality permit.",
                },
                {
                  title: "AI-assisted messaging workflows",
                  body: "Guest Squad can complement existing automation by handling agreed conversations and exceptions that require human review or intervention.",
                  href: "/services/ai-human-escalation",
                  linkLabel: "AI human escalation support",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                  {"href" in item && item.href && (
                    <Link href={item.href} className="mt-1.5 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {item.linkLabel} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-lg border border-line bg-surface p-5">
              <h3 className="text-sm font-semibold text-ink">Authorized access and guest information</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Agents access agreed OTA and PMS environments using property-authorized credentials or access arrangements established during onboarding. Guest interactions are handled according to your approved operating procedures. Agents do not store guest payment details or sensitive identity documents, and do not take actions outside the authority agreed in your property brief.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* GUEST JOURNEY */}
      <Section surface id="guest-journey">
        <SectionHeading
          eyebrow="Guest Journey"
          title="From Pre-Booking Inquiries to Post-Stay Communication"
          description="Our OTA inbox management service supports guest conversations throughout the reservation lifecycle."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { stage: "Before booking", body: "Respond to approved questions about availability, rates, amenities, policies and property suitability." },
            { stage: "After booking", body: "Assist with reservation information, permitted changes, special requests and arrival preparation.", href: "/services/reservation-support", linkLabel: "Reservation support" },
            { stage: "Arrival and check-in", body: "Provide approved arrival instructions, coordinate late arrivals and assist with guest access inquiries." },
            { stage: "During the stay", body: "Respond to property questions, record guest requests and coordinate housekeeping or maintenance escalations with the local team." },
            { stage: "After departure", body: "Handle agreed follow-up messages and review responses where included in the service scope." },
          ].map((s, i) => (
            <div key={s.stage} className="relative rounded-lg border border-line bg-paper p-5">
              <span className="text-2xl font-medium text-gold-dark/30">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.stage}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              {"href" in s && s.href && (
                <Link href={s.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {s.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* OPERATIONAL SCOPE */}
      <Section id="handle-escalate">
        <SectionHeading
          eyebrow="Operational Scope"
          title="What Our Agents Handle and What Your Team Controls"
          description="Guest Squad follows the authority limits agreed with your property. Requests outside those limits are documented and escalated rather than resolved through unauthorized commitments."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-emerald-900">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M2.5 7l3 3L11.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              What our agents handle
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "Pre-booking inquiries",
                "Approved rate and availability information",
                "Property and amenity questions",
                "Check-in and check-out instructions",
                "Permitted reservation modifications",
                "Cancellation policy explanations",
                "Guest access assistance under approved procedures",
                "Guest requests and issue logging",
                "Review responses when included in scope",
                "Coordination with designated property contacts",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-emerald-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/60 p-6">
            <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-red-900">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-700">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M7 3v4m0 2.5V10M13 7A6 6 0 111 7a6 6 0 0112 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </span>
              What we escalate
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "Refund and compensation decisions",
                "Cancellation disputes",
                "Chargebacks and financial exceptions",
                "Unauthorized discounts or rate changes",
                "Conflicting availability or reservation records",
                "OTA account restrictions",
                "Serious guest complaints",
                "Security and safety concerns",
                "Matters requiring physical intervention",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-red-800">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* backward-compat anchors */}
      <span id="scope" aria-hidden="true" />
      <span id="response-times" aria-hidden="true" />

      {/* COVERAGE MODELS */}
      <Section surface id="coverage">
        <SectionHeading
          eyebrow="Coverage Options"
          title="OTA Inbox Coverage That Fits Your Operations"
          description="All coverage schedules, staffing arrangements and response objectives are agreed before service commencement."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "24/7 OTA inbox management",
              body: "Continuous human coverage for agreed guest messaging responsibilities across your supported OTA channels.",
            },
            {
              title: "After-hours OTA messaging",
              body: "Evening, overnight, weekend and other scheduled coverage when your internal team is unavailable.",
              href: "/services/after-hours-support",
              linkLabel: "After-hours support",
            },
            {
              title: "OTA inbox overflow support",
              body: "Additional guest messaging capacity during busy periods, seasonal demand or temporary staffing gaps.",
            },
            {
              title: "Dedicated hospitality staffing",
              body: "Assigned staffing arrangements for operators requiring additional capacity or more specialized workflows, subject to an agreed proposal.",
              href: "/services/dedicated-staffing",
              linkLabel: "Dedicated hospitality staffing",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              {"href" in card && card.href && (
                <Link href={card.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {card.linkLabel} →
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-lg border border-line bg-paper p-6">
          <h3 className="text-sm font-semibold text-ink">Agreed response windows</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            OTA message response objectives are agreed during onboarding based on your supported platforms, coverage hours and expected message workload. Urgent requests follow your property&apos;s approved escalation procedures.
          </p>
        </div>
      </Section>

      {/* PROPERTY TYPES */}
      <Section id="by-property-type">
        <SectionHeading
          eyebrow="Who We Support"
          title="OTA Inbox Management for Different Hospitality Businesses"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Independent and boutique hotels",
              body: "Extend your existing front-desk team with remote Booking.com, Expedia and other OTA guest messaging coverage.",
              href: "/services/hotel-answering-service",
              linkLabel: "Hotel answering service",
            },
            {
              title: "Hotel groups and portfolios",
              body: "Centralize guest messaging responsibilities across multiple properties while maintaining each property's individual policies, permitted actions and escalation contacts.",
              href: "/services/central-reservations",
              linkLabel: "Central reservations desk",
            },
            {
              title: "Vacation rental operators",
              body: "Support Airbnb, Vrbo and Booking.com guest conversations across multiple listings without outsourcing your entire property management operation.",
              href: "/services/vacation-rental-answering-service",
              linkLabel: "Vacation rental answering service",
            },
            {
              title: "Serviced apartments and extended-stay properties",
              body: "Support reservation questions, arrival instructions and ongoing guest communication during agreed coverage hours.",
            },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              {"href" in card && card.href && (
                <Link href={card.href} className="mt-3 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {card.linkLabel} →
                </Link>
              )}
            </div>
          ))}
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

      {/* REPORTING */}
      <Section id="handover">
        <div className="grid gap-12 lg:grid-cols-[1fr_420px] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Reporting &amp; Accountability</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
              Every Conversation Has an Operational Outcome
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad records agreed interaction outcomes and escalation details so your property team can maintain continuity across shifts.
            </p>
            <div className="mt-6 flex flex-col gap-5">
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
                      <p className="mt-0.5 text-sm text-ink truncate">{row.request}</p>
                    </div>
                    <div className="shrink-0">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                        row.resolved
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${row.resolved ? "bg-emerald-500" : "bg-amber-500"}`} />
                        {row.outcome}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* HUMAN VS SOFTWARE */}
      <Section surface id="human-vs-software">
        <SectionHeading
          eyebrow="Human Service vs Software"
          title="Human-Managed OTA Messaging, Not Another Software Platform"
          description="A unified inbox brings guest messages together. An outsourced OTA inbox management service provides people to monitor those conversations, respond to guests and coordinate operational exceptions. Guest Squad works within compatible existing tools rather than requiring your property to replace its software."
        />
        <div className="mt-10 overflow-x-auto rounded-lg border border-line bg-paper">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="px-5 py-3 font-semibold text-ink">Capability</th>
                <th className="px-5 py-3 font-semibold text-ink">Messaging software alone</th>
                <th className="px-5 py-3 font-semibold text-ink text-gold-dark">Guest Squad managed service</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Centralized conversations", "Depends on software", "Uses compatible existing tools"],
                ["Human guest replies", "Requires internal staffing", "Managed by hospitality-trained agents"],
                ["Property-specific procedures", "Configured rules and workflows", "Agents follow approved property briefs"],
                ["Operational exceptions", "Routing or automation", "Human handling and escalation"],
                ["Overnight staffing", "Not inherently included", "Available under agreed coverage"],
                ["Shift handover", "Depends on platform features", "Agreed operational handover"],
                ["Existing software", "May require adoption or integration", "Works within compatible systems"],
              ].map(([cap, software, gs], i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="px-5 py-3 font-medium text-ink">{cap}</td>
                  <td className="px-5 py-3 text-ink-soft">{software}</td>
                  <td className="px-5 py-3 text-ink-soft">{gs}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
      <Section id="pricing">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Pricing</p>
            <h2 className="mt-3 text-2xl font-medium text-ink">OTA Inbox Management Service Pricing</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing is based on the operational coverage required by your property, including supported booking channels, anticipated message volume, number of properties, coverage hours and permitted responsibilities. We provide a written coverage proposal based on your requirements.
            </p>
            <div className="mt-6">
              <CoverageReviewButton variant="gold" size="default" ctaLocation="ota_inbox_pricing">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Month-to-month agreements with 30 days&apos; notice.</p>
            </div>
          </div>
          <div className="rounded-lg border border-line bg-paper p-7">
            <h3 className="mb-4 text-sm font-semibold text-ink">Pricing factors</h3>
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

      {/* FAQ */}
      <Section id="faq">
        <SectionHeading
          eyebrow="FAQs"
          title="Frequently Asked Questions About OTA Inbox Management"
        />
        <div className="mt-8 max-w-3xl">
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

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
            <p className="text-xs text-paper/50">Hospitality-trained human agents. Your systems. Your policies. Your property brand.</p>
          </div>
        }
      />
    </>
  );
}
