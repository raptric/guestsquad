import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/ground-transportation";

export const metadata: Metadata = buildMetadata({
  title: "Ground Transportation Operations Support | Guest Squad Travel",
  description:
    "Dispatch support, booking management, and passenger communication for car services, shuttle operators, transfer companies, and limousine fleets. 24/7 human coverage.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Early morning airport transfers booked at midnight with no agent available",
  "Passengers calling about driver status and estimated arrival times",
  "Last-minute booking requests and same-day changes that need immediate confirmation",
  "Corporate account clients expecting 24/7 booking access outside business hours",
  "Driver communication breakdowns requiring passenger contact and rebooking",
  "Wedding, event, and private hire inquiries arriving on weekends",
];

const WHAT_WE_HANDLE = [
  {
    title: "Booking & reservation management",
    body: "New bookings, modifications, and cancellations managed from your dispatch system or CRM — in your name, with your rates.",
  },
  {
    title: "Passenger communication",
    body: "Arrival time updates, driver confirmation, pickup point clarification, and delay notifications handled proactively.",
  },
  {
    title: "Dispatch support",
    body: "When drivers are uncontactable, running late, or routes change — passenger and driver communication coordinated through your dispatch process.",
  },
  {
    title: "Corporate account handling",
    body: "Account-based booking requests, executive travel arrangements, and business account inquiries managed to your contracted SLAs.",
  },
  {
    title: "Event & group transfer coordination",
    body: "Multi-vehicle group booking coordination, wedding transfer management, and event logistics communication.",
  },
  {
    title: "Airport & port transfer support",
    body: "Flight delay monitoring responses, terminal pickup changes, and international arrival coordination handled from a prepared brief.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "After Hours",
    description: "Cover the hours your dispatch team is off. Late night bookings, early morning inquiries, and weekend requests answered.",
  },
  {
    name: "Overflow",
    description: "Your team handles normal volume. We pick up when call queues grow during peak demand or large events.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock dispatch support, booking management, and passenger communication.",
  },
];

const FAQS = [
  {
    q: "What ground transportation businesses does Guest Squad support?",
    a: "We support private car services, executive transport companies, shuttle operators, airport transfer businesses, limousine fleets, minibus operators, and corporate transport providers. Any ground transport business with passenger communication needs.",
  },
  {
    q: "Can agents access our dispatch or booking system directly?",
    a: "Yes. We access your dispatch or booking platform directly to create, modify, and confirm bookings in real time.",
  },
  {
    q: "How does Guest Squad handle driver communication breakdowns?",
    a: "If a driver is unreachable and a passenger is waiting, our agents follow your escalation brief — attempting alternative contact, communicating with the passenger, and escalating to your duty manager if required.",
  },
  {
    q: "Can you handle corporate account bookings to specific SLAs?",
    a: "Yes. We brief on your account structure, booking rules, and contracted response standards and manage corporate bookings accordingly.",
  },
  {
    q: "Will agents know our fleet, service areas, and pricing?",
    a: "Every engagement begins with a detailed operations brief covering your fleet, pricing, service zones, policies, and common questions.",
  },
  {
    q: "How is pricing calculated for a ground transport operation?",
    a: "Pricing is based on call and booking volume, coverage hours, and brief complexity. Book a discovery call for a figure within 24 hours.",
  },
];

export default function GroundTransportationPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-ground-transportation" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Ground Transportation Operations Support",
            description:
              "Dispatch support, booking management, and passenger communication for car services, shuttle operators, transfer companies, and limousine fleets.",
            path: PATH,
            audienceTypes: ["Car services", "Shuttle operators", "Transfer companies", "Limousine fleets", "Corporate transport providers"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Ground Transportation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      {/* Hero */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container">
          <div className="mb-6 text-paper/50">
            <Breadcrumbs
              items={[
              { name: "Home", path: "/" },
              { name: "Travel", path: "/travel" },
              { name: "Ground Transportation", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Ground Transportation
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Operations Support for Ground Transportation Businesses
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Dispatch coordination, booking management, and passenger communication — handled 24/7 by trained agents so your operation never has a coverage gap.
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
          </div>
        </div>
      </section>

      {/* AEO definition */}
      <Section compact>
        <div className="max-w-2xl rounded-xl border border-line bg-surface px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">What this service covers</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Ground Transportation Operations Support means trained agents handle your bookings, dispatch communications, and passenger calls — from your systems, in your name — around the clock, so drivers are covered, passengers are informed, and no booking is ever missed.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The situations this service covers."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SITUATIONS.map((s) => (
            <li key={s} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
              <span className="text-sm leading-relaxed text-ink-soft">{s}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* What we handle */}
      <Section>
        <SectionHeading
          eyebrow="What Guest Squad handles"
          title="Every passenger touchpoint, covered."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_HANDLE.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="text-base font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Coverage options */}
      <Section surface>
        <SectionHeading
          eyebrow="Coverage options"
          title="Coverage for every shift."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {COVERAGE_OPTIONS.map((opt) => (
            <div key={opt.name} className="rounded-xl border border-line bg-paper p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-dark">{opt.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{opt.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Cover every trip, every hour.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would manage your bookings and passenger communication around the clock.
          </p>
          <div className="mt-6">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
