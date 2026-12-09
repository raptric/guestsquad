import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/marine-cruise";

export const metadata: Metadata = buildMetadata({
  title: "Marine & Cruise Outsourcing Services | Guest Squad",
  description:
    "Outsource reservations, charter sales and 24/7 customer support for yacht charter, boat rental and cruise businesses with Guest Squad.",
  path: PATH,
  noindex: true,
});

const FAQS = [
  {
    q: "What types of marine businesses can Guest Squad support?",
    a: "Our services are designed for yacht charter companies, boat rental operators, cruise lines, expedition operators, ferry services and marine tourism businesses.",
  },
  {
    q: "Can Guest Squad handle yacht charter sales inquiries?",
    a: "Yes. Our agents can qualify charter inquiries, check availability, provide approved quotations and follow up with prospective customers according to your sales procedures.",
  },
  {
    q: "Can your agents work within our reservation system?",
    a: "Yes. Subject to platform access and onboarding, our agents work directly within your existing reservation and charter management systems, following your approved procedures.",
  },
  {
    q: "How do you handle weather cancellations and itinerary changes?",
    a: "Our agents communicate operator-approved updates, assist with permitted rebooking and refund requests, and escalate exceptions to your designated operations team.",
  },
  {
    q: "Can we outsource only after-hours or peak-season support?",
    a: "Yes. We offer after-hours, weekend, overflow, seasonal and full 24/7 coverage, depending on your operational requirements.",
  },
  {
    q: "Will your agents understand our vessels and charter products?",
    a: "Agents receive business-specific training covering your fleet, routes, charter products, passenger policies, booking procedures and communication standards.",
  },
  {
    q: "How much does marine and cruise outsourcing cost?",
    a: "Pricing depends on coverage hours, contact volumes, operational responsibilities and staffing requirements. We offer both fully managed services and dedicated staffing models.",
  },
  {
    q: "Can we start with a pilot program?",
    a: "Yes. A two-week pilot can be structured around an agreed service scope, coverage window and operational requirements.",
  },
];

export default function MarineCruisePage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-marine-cruise" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Marine & Cruise Outsourcing Services",
            description:
              "Outsource reservations, charter sales and 24/7 customer support for yacht charter, boat rental and cruise businesses.",
            path: PATH,
            audienceTypes: ["Yacht charter companies", "Cruise lines", "Boat rental operators", "Ferry operators"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Marine & Cruise", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: "Marine & Cruise", path: PATH }]} />

      {/* Hero */}
      <section className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Marine &amp; Cruise Outsourcing
            </p>
            <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
              Marine &amp; Cruise Reservations and Customer Support Outsourcing
            </h1>
            <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
              You deliver exceptional voyages. We handle the operations behind them.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
              Professional reservations, charter sales support and 24/7 customer communication for yacht charter companies, boat operators and cruise businesses.
            </p>
            <div className="mt-8">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Book a Discovery Call
              </a>
            </div>
            <p className="mt-4 text-xs text-paper/40">24/7 coverage · Flexible staffing · Your brand</p>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/marine-hero.jpg"
              alt="Premium yacht sailing in open blue water"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Value proposition strip */}
      <section className="border-b border-line bg-surface">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-line py-6">
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">24/7</p>
              <p className="text-xs text-ink-soft">Reservations &amp; passenger support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Trained support specialists</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">Seasonal &amp; year-round coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service introduction */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/marine-introduction.jpg"
              alt="Marine reservations professional working in a modern waterfront office"
              width={560}
              height={480}
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Remote Operations Partner</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              More Reservations. Smoother Voyages.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              From a private yacht charter inquiry to a passenger preparing for their next cruise, every interaction matters.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad manages your reservations, customer communication and back-office workflows, allowing your team to focus on delivering exceptional experiences at sea.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Capture charter and booking inquiries around the clock",
                "Deliver consistent, high-touch customer service",
                "Manage seasonal demand without expanding in-house staffing",
                "Work directly within your existing systems and workflows",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink-soft">
                  <svg className="h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeOpacity="0.4" />
                    <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Core service offerings */}
      <Section surface>
        <SectionHeading
          eyebrow="Our Solutions"
          title="Marine Reservations, Sales & Customer Operations"
          description="Specialized customer-facing and back-office support across the entire passenger and charter booking journey."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "marine-reservations.jpg", alt: "Marine reservations specialist reviewing booking availability on a computer", title: "Reservations & Booking Management", body: "Availability checks, pricing inquiries, reservations, booking confirmations and amendments across your fleet or sailing schedule." },
            { img: "marine-charter-sales.jpg", alt: "Yacht charter representative discussing charter options with prospective customers", title: "Charter Sales & Lead Management", body: "Respond to private, group and corporate charter inquiries, qualify leads, prepare approved quotations and follow up with prospective customers to support booking conversion." },
            { img: "marine-customer-support.jpg", alt: "Professional customer support specialist working in a premium office environment", title: "24/7 Passenger & Guest Support", body: "Professional phone, email, live chat and WhatsApp support for passenger inquiries, cabin preferences, dietary requirements, accessibility requests and special arrangements." },
            { img: "marine-embarkation.jpg", alt: "Passengers preparing to board a cruise ship or passenger vessel", title: "Pre-Departure & Embarkation Support", body: "Departure reminders, boarding information, transfer coordination, documentation guidance and arrival instructions." },
            { img: "marine-excursions.jpg", alt: "Cruise passengers enjoying a coastal shore excursion", title: "Excursions, Upgrades & Add-On Sales", body: "Support shore excursion reservations, cabin upgrades, onboard packages and supplementary services according to your approved sales procedures." },
            { img: "marine-back-office.jpg", alt: "Marine operations coordinator working with a computer and telephone", title: "Disruptions & Back-Office Operations", body: "Handle operator-approved weather updates, itinerary changes, cancellation requests, rebooking assistance, CRM administration and operational escalations." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-paper">
              <div className="overflow-hidden">
                <Image
                  src={`/images/travel/${card.img}`}
                  alt={card.alt}
                  width={380}
                  height={237}
                  className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Who we support */}
      <Section>
        <SectionHeading
          eyebrow="Who We Support"
          title="Built for Businesses on the Water"
          description="From independent charter fleets to international passenger operators, we provide flexible operational support tailored to your business."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            { img: "industry-yacht-charter.jpg", alt: "Luxury yacht anchored in clear blue water", title: "Yacht Charter Companies", body: "Private yacht charters, yacht brokers, luxury charter businesses and fleet operators." },
            { img: "industry-boat-rental.jpg", alt: "Recreational boats at a premium marina", title: "Boat Rental & Marine Tourism", body: "Boat hire companies, sailing tours, fishing charters and water-based activity providers." },
            { img: "industry-cruise.jpg", alt: "Cruise ship sailing through a scenic coastal landscape", title: "Cruise & Expedition Operators", body: "Ocean cruises, river cruises, boutique cruise businesses and expedition voyages." },
            { img: "industry-ferry.jpg", alt: "Modern passenger ferry sailing across open water", title: "Ferry & Passenger Transport", body: "Scheduled ferry services, water taxis and passenger vessel operators." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src={`/images/travel/${card.img}`}
                alt={card.alt}
                width={560}
                height={260}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Seamless Integration */}
      <section className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Seamless Integration</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Your Fleet. Your Systems. Our People.</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Our team works within your existing reservation platforms, charter management tools, CRM and communication channels, following your approved processes.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              We adapt to your operational environment without requiring unnecessary technology migration.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              For larger cruise and passenger transport operators, our teams can be trained on proprietary reservation systems and enterprise customer service platforms.
            </p>
            <p className="mt-6 text-xs text-paper/35">Platform support is subject to onboarding, training and access requirements.</p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="grid grid-cols-2 gap-3">
              {["Booking Manager", "NauSYS", "FareHarbor", "Bókun", "Checkfront", "Rezdy"].map((p) => (
                <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-4 text-sm font-medium text-paper/80">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flexible Service Models */}
      <Section surface>
        <SectionHeading
          eyebrow="Flexible Service Models"
          title="Scale With Your Sailing Season"
          description="Choose fully managed operational coverage or build a dedicated remote team around your business requirements."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Operations",
              body: "An outsourced reservations and customer support desk managed by Guest Squad.",
              bullets: [
                "After-hours and weekend coverage",
                "Peak-season and overflow support",
                "Full 24/7 operations",
                "Business-specific agent training",
                "Team supervision and quality oversight",
                "Flexible coverage based on operational requirements",
              ],
              link: null,
            },
            {
              title: "Dedicated Remote Staffing",
              body: "Dedicated professionals working as an extension of your marine operations team.",
              bullets: [
                "Charter reservations specialists",
                "Passenger service agents",
                "Sales support coordinators",
                "Booking administrators",
                "Customer experience specialists",
                "Back-office operations staff",
              ],
              link: { href: "/travel/services/dedicated-staffing", label: "Explore Dedicated Staffing" },
            },
          ].map((model) => (
            <div key={model.title} className="rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {model.bullets.map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
              {model.link && (
                <a href={model.link.href} className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  {model.link.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Getting Started */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="From Onboarding to Live Marine Operations"
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { n: "01", title: "Understand Your Operations", body: "We review your fleet, routes, services, reservation systems, operating policies and coverage requirements." },
            { n: "02", title: "Configure & Train", body: "We document your workflows, communication standards and escalation rules, then train your support team on your business." },
            { n: "03", title: "Launch & Manage", body: "We begin handling customer inquiries, reservations and agreed operational responsibilities, with ongoing supervision and quality oversight." },
          ].map((step) => (
            <div key={step.n} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-2xl font-semibold text-gold-dark">{step.n}</p>
              <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Marine &amp; Cruise Operations FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Let&rsquo;s discuss your marine operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your fleet, reservation volumes, peak seasons and coverage requirements. We&rsquo;ll scope the right arrangement for your business.
            </p>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week pilot available · ✓ Flexible coverage · ✓ Month-to-month service</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <a href="/travel/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Travel Staffing</a>
                <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Tours &amp; Activities</a>
                <a href="/travel/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">AI Human Escalation</a>
                <a href="/travel/services/destination-management" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Destination Management</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Let&rsquo;s Grow Your Operations</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Keep Your Business Moving. Onshore and Offshore.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Focus on your fleet and passenger experience while Guest Squad manages the customer operations behind every voyage.
          </p>
          <div className="mt-8">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
          </div>
          <p className="mt-3 text-xs text-paper/40">Ask about our two-week pilot program.</p>
        </div>
      </section>
    </>
  );
}
