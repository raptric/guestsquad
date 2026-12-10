import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { TRAVEL_SITE } from "@/lib/travel-data";

export const metadata: Metadata = buildMetadata({
  title: "Travel & Tourism BPO & Outsourcing Services | Guest Squad",
  description:
    "Travel and tourism outsourcing services for airlines, cruise lines, tour operators and travel businesses. 24/7 reservations, customer and operations support.",
  path: "/travel",
});

const PATH = "/travel";

const INDUSTRIES = [
  {
    title: "Marine & Cruise",
    description: "Reservations, charter inquiries, passenger assistance and marine guest operations.",
    href: "/travel/services/marine-cruise",
    image: "/images/travel/marine-hero.jpg",
    alt: "Cruise ship at port with blue ocean in the background",
  },
  {
    title: "Tours & Activities",
    description: "Booking inquiries, availability, customer communication and tour coordination.",
    href: "/travel/services/tours-activities",
    image: "/images/travel/tours-hero.jpg",
    alt: "Tour guide leading a group through a historic Mediterranean village",
  },
  {
    title: "Ground Transportation",
    description: "Transfer reservations, dispatch assistance and passenger communication.",
    href: "/travel/services/ground-transportation",
    image: "/images/travel/gt-hero.jpg",
    alt: "Professional chauffeur standing beside a luxury transfer vehicle",
  },
  {
    title: "Travel Agencies",
    description: "Reservation assistance, itinerary support, customer service and booking administration.",
    href: "/travel/services/travel-agencies",
    image: "/images/travel/ta-hero.jpg",
    alt: "Travel consultant at desk reviewing itinerary with a client",
  },
  {
    title: "Airline & Aviation",
    description: "Passenger services, reservation support and non-safety-critical operational assistance.",
    href: "/travel/services/airline-operations",
    image: "/images/travel/av-hero.jpg",
    alt: "Commercial aircraft on tarmac at golden hour",
  },
];

const CAPABILITIES = [
  {
    title: "Reservations & Booking Management",
    body: "Handling inbound reservation inquiries, booking confirmations, amendments, cancellations and availability requests across your chosen channels.",
  },
  {
    title: "Passenger & Guest Support",
    body: "Direct communication with passengers, travellers and guests — inquiries, complaints, special requests and real-time assistance.",
  },
  {
    title: "After-Hours & 24/7 Coverage",
    body: "Continuous coverage beyond your in-house operating hours, including overnight, weekends and peak seasonal demand.",
  },
  {
    title: "Back-Office Operations",
    body: "Administrative processing, booking entry, itinerary management, documentation and coordination support behind the scenes.",
  },
  {
    title: "Charter & Group Sales Support",
    body: "Handling group inquiries, charter requests, multi-passenger bookings and commercial coordination for capacity-based operators.",
  },
  {
    title: "Overflow & Seasonal Scaling",
    body: "Additional capacity during high-demand periods — without recruiting, training or committing to permanent headcount.",
  },
];

const JOURNEY_STAGES = [
  {
    n: "01",
    stage: "Discovery",
    body: "Handling initial inquiries, availability questions and pre-booking communication before a reservation is made.",
  },
  {
    n: "02",
    stage: "Booking",
    body: "Confirming reservations, processing booking requests, communicating terms and managing payment queries.",
  },
  {
    n: "03",
    stage: "Pre-Travel",
    body: "Itinerary queries, documentation support, special requests and traveller communication before departure.",
  },
  {
    n: "04",
    stage: "In-Travel",
    body: "Real-time passenger support, operational communication, escalation handling and issue resolution.",
  },
  {
    n: "05",
    stage: "Post-Travel",
    body: "Follow-up communication, complaint resolution, feedback handling and booking administration after the journey.",
  },
];

const DIFFERENTIATORS = [
  {
    title: "Industry-focused training",
    body: "Teams trained on your specific products, customers, policies and operational procedures — before handling a single interaction.",
    image: "/images/travel/travel-agency-consultation.jpg",
    alt: "Travel operations team in consultation",
  },
  {
    title: "Operational continuity",
    body: "Documented workflows and internal knowledge retention reduce dependency on individual agents and protect your service quality.",
    image: "/images/travel/tours-booking-system.jpg",
    alt: "Booking management system in a travel operations environment",
  },
  {
    title: "Brand-aligned service",
    body: "Communication follows your brand voice, customer service standards and escalation protocols — your business, our people.",
    image: "/images/travel/travel-agent-headset.jpg",
    alt: "Guest Squad travel support agent on headset",
  },
];

const DELIVERY_MODELS = [
  {
    label: "Managed Operations Desk",
    sub: "Flexible, shared coverage",
    body: "A professionally managed team supporting your agreed operational workflows. Ideal for after-hours coverage, overflow handling and seasonal demand.",
    bullets: [
      "After-hours and overnight coverage",
      "Overflow support during peak periods",
      "Seasonal demand scaling",
      "Multi-channel communication",
      "24/7 availability options",
    ],
  },
  {
    label: "Dedicated Travel Teams",
    sub: "Exclusive operational resources",
    body: "Dedicated professionals working exclusively within your business processes and systems. Designed for businesses requiring consistent daily operational support.",
    bullets: [
      "Dedicated reservations agents",
      "Passenger service specialists",
      "Back-office professionals",
      "Customised working hours",
      "Managed quality and training",
    ],
  },
];

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "Discovery Call",
    body: "We discuss your operation, coverage requirements, customer profile and existing systems. No commitments — just a structured conversation.",
  },
  {
    n: "02",
    title: "Operations Brief",
    body: "We build a detailed brief covering how agents represent your brand, what they resolve independently and what they escalate.",
  },
  {
    n: "03",
    title: "Pilot Period",
    body: "We begin with a contained coverage window so you can evaluate quality before expanding. Most businesses are operational within two to four weeks.",
  },
  {
    n: "04",
    title: "Full Deployment",
    body: "Coverage expands to your agreed model. You receive regular reporting, quality monitoring and direct access to your account team.",
  },
];

const FAQS = [
  {
    q: "What types of travel businesses does Guest Squad serve?",
    a: "Guest Squad serves cruise lines, yacht charter companies, ferry operators, tour operators, activity providers, ground transportation fleets, travel agencies, destination management companies, regional airlines, charter operators and private aviation businesses.",
  },
  {
    q: "How quickly can Guest Squad start supporting our operation?",
    a: "Most clients are operationally ready within two to four weeks from their initial discovery call. The timeline depends on the complexity of your operation, the channels we are covering and how much briefing material you have available. Simpler operations can go live faster.",
  },
  {
    q: "Will agents know our brand and procedures, or work from generic scripts?",
    a: "Every engagement begins with a detailed operations brief. Agents are trained on your specific product — your routes, policies, booking rules and customer expectations — before handling any contact. Generic scripts are not how we work.",
  },
  {
    q: "Can Guest Squad handle both inbound calls and digital communication?",
    a: "Yes. We handle phone calls, email, live chat and messaging platforms depending on your existing setup. Most clients use us for multi-channel coverage.",
  },
  {
    q: "How are escalations handled?",
    a: "Agents work from a clear escalation framework defined during onboarding. Anything outside their agreed resolution scope is escalated immediately — to your team, an emergency contact, or held with a priority flag for the next available decision-maker.",
  },
  {
    q: "Is pricing published for travel services?",
    a: "Travel operations vary significantly in complexity, volume and coverage requirements. We build pricing based on your specific setup. Book a discovery call and we can provide a commercial proposal within 24 hours.",
  },
];

export default function TravelHomePage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: PATH },
          ]),
          serviceSchema({
            name: "Travel & Tourism Operations Outsourcing",
            description:
              "Managed reservations, passenger support and travel operations outsourcing for airlines, cruise lines, tour operators and travel businesses worldwide.",
            path: "/travel",
          }),
          faqSchema(FAQS),
        ]}
      />

      {/* ── Section 02 — Hero ── */}
      <section className="relative min-h-[600px] bg-ink md:min-h-[680px]">
        <Image
          src="/images/travel/travel-agent-world-map.jpg"
          alt="Travel operations professional reviewing a world map at a planning desk"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/20" />
        <div className="relative container flex min-h-[600px] items-center py-24 md:min-h-[680px]">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Your Global Travel Operations Partner
            </p>
            <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
              Travel &amp; Tourism Operations Outsourcing
            </h1>
            <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
              Travel never stops.<br className="hidden sm:block" /> Neither do we.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/70">
              Guest Squad provides managed reservations, passenger support, customer service and back-office operations for travel and tourism businesses worldwide. Our trained teams work directly within your existing systems, supporting your customers and operations around the clock.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Discuss Your Operations
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 03 — Assurance strip ── */}
      <div className="border-b border-line bg-paper">
        <div className="container">
          <div className="grid grid-cols-2 divide-x divide-line md:grid-cols-4">
            {[
              { stat: "24/7/365", label: "Coverage available" },
              { stat: "Managed Teams", label: "Trained human professionals" },
              { stat: "System Agnostic", label: "Your existing technology" },
              { stat: "Flexible Coverage", label: "Seasonal or year-round" },
            ].map((item) => (
              <div key={item.stat} className="px-6 py-6 text-center md:py-7">
                <p className="text-lg font-semibold text-ink">{item.stat}</p>
                <p className="mt-1 text-xs leading-snug text-ink-soft">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 04 — Industries ── */}
      <Section id="industries">
        <SectionHeading
          eyebrow="Industry Expertise"
          title="Specialised Operations Across Air, Land &amp; Sea"
          description="Every travel business operates differently. Our solutions are designed around the booking journeys, customer expectations and operational workflows of your industry."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.href}
              href={industry.href}
              className="group relative overflow-hidden rounded-xl bg-ink"
            >
              <div className="relative h-56">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-paper">{industry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{industry.description}</p>
                <p className="mt-4 text-xs font-medium text-gold-dark">
                  Explore solutions →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── Section 05 — Operational capabilities ── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">What We Do</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Beyond Customer Support. Built Around Your Operations.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad is not a generic contact centre. We provide operationally integrated support — trained, briefed and working within the processes that run your travel business.
            </p>
            <div className="mt-6">
              <Link
                href="/travel/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark hover:text-gold"
              >
                View all industry solutions →
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="rounded-xl border border-line bg-paper p-5">
                <h3 className="text-sm font-semibold text-ink">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Section 06 — Traveller journey ── */}
      <Section>
        <SectionHeading
          eyebrow="End-to-End Coverage"
          title="Supporting Every Stage of the Traveller Journey"
          description="From the first inquiry to post-travel follow-up, Guest Squad can support your operations at every point of the customer relationship."
          align="center"
        />
        <div className="mt-10 grid gap-0 divide-y divide-line rounded-xl border border-line bg-paper overflow-hidden sm:grid-cols-5 sm:divide-x sm:divide-y-0">
          {JOURNEY_STAGES.map((stage) => (
            <div key={stage.n} className="p-6">
              <p className="text-2xl font-light text-gold-dark">{stage.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{stage.stage}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stage.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 07 — Technology integration ── */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Seamless Integration</p>
              <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
                We work where you already work.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper/70">
                Guest Squad operates directly within your existing reservation systems, CRM, communication channels and operational workflows. No forced software migration. No additional platform to manage.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Your existing booking and reservation systems",
                  "Your brand voice and communication procedures",
                  "Your communication channels and messaging tools",
                  "Your escalation protocols and operational workflows",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-paper/70">
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-gold-dark/40 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-dark" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-64 overflow-hidden rounded-xl lg:h-80">
              <Image
                src="/images/travel/tours-booking-system.jpg"
                alt="Reservation management system interface used by travel operations team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 08 — Delivery models ── */}
      <Section surface>
        <SectionHeading
          eyebrow="How We Work"
          title="The Right Coverage for Your Operation"
          description="Choose a fully managed operations service or dedicated remote professionals — depending on your business model, volume and operational requirements."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {DELIVERY_MODELS.map((model) => (
            <div key={model.label} className="rounded-xl border border-line bg-paper p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">{model.sub}</p>
              <h3 className="mt-3 text-xl font-medium text-ink">{model.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {model.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 text-gold-dark">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href={TRAVEL_SITE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark hover:text-gold"
                >
                  Discuss this model →
                </a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 09 — Why Guest Squad ── */}
      <Section>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Operational Reliability. Without the Staffing Complexity."
          description="We handle the recruitment, training, supervision and workforce management — so you get operational capacity without building another internal department."
        />
        <div className="mt-10 flex flex-col gap-12">
          {DIFFERENTIATORS.map((item, i) => (
            <div
              key={item.title}
              className={`grid gap-8 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-last" : ""}`}
            >
              <div className="relative h-64 overflow-hidden rounded-xl lg:h-72">
                <Image src={item.image} alt={item.alt} fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            {
              title: "Quality & accountability",
              body: "Defined service levels, quality monitoring, reporting and escalation procedures built into every engagement.",
            },
            {
              title: "Flexible scalability",
              body: "Adjust coverage according to agreed requirements and seasonal demand — without committing to permanent headcount.",
            },
            {
              title: "Managed delivery",
              body: "Recruitment, training, supervision and workforce management handled by Guest Squad from day one.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 10 — How we get started ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Getting Started"
          title="From Discovery to Operational Readiness"
          description="Our onboarding process is structured to protect your brand, your customers and your operations from the first day of coverage."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.n} className="relative pl-5">
              <div className="absolute left-0 top-0 h-full w-px bg-line" />
              <div className="absolute -left-[3px] top-[3px] h-1.5 w-1.5 rounded-full bg-gold-dark" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{step.n}</p>
              <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={TRAVEL_SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Start the Conversation
          </a>
        </div>
      </Section>

      {/* ── Section 11 — FAQ ── */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Left: FAQ accordion in card */}
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">
              Travel Operations FAQs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Answers to what most travel businesses ask us before getting started.
            </p>
            <div className="mt-6">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
          {/* Right: sidebar */}
          <div className="flex flex-col gap-5">
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get Started</p>
              <h3 className="text-lg font-medium text-ink">Discuss your operations</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Tell us about your travel business, coverage requirements and existing systems. We&rsquo;ll scope the right arrangement.
              </p>
              <div className="mt-5">
                <a
                  href={TRAVEL_SITE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                >
                  Book a Discovery Call
                </a>
              </div>
              <ul className="mt-4 flex flex-col gap-1.5">
                {["Two-week pilot available", "Flexible coverage", "No lock-in"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="text-gold-dark">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-paper p-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">Our Industries</p>
              <ul className="flex flex-col gap-2">
                {INDUSTRIES.map((ind) => (
                  <li key={ind.href}>
                    <Link href={ind.href} className="text-sm text-ink-soft transition-colors hover:text-gold-dark">
                      {ind.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Section 12 — Final CTA ── */}
      <section className="relative overflow-hidden bg-ink py-20 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/travel/travel-agent-headset.jpg"
            alt=""
            fill
            aria-hidden="true"
            className="object-cover object-center"
          />
        </div>
        <div className="relative container text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Your Next Operations Partner
          </p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl lg:text-5xl">
            Keep Your Business Moving.<br className="hidden md:block" /> We&rsquo;ll Keep Your Customers Supported.
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-base leading-relaxed text-paper/65">
            Whether you need additional coverage, a managed reservations desk or a dedicated operations team, Guest Squad can build a solution around your business.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-8 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Discuss Your Operational Requirements
            </a>
          </div>
          <p className="mt-5 text-xs text-paper/35 tracking-wide">
            Flexible coverage · Managed delivery · Global support
          </p>
        </div>
      </section>
    </>
  );
}
