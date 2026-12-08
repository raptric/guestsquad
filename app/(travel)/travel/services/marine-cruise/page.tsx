import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/marine-cruise";

export const metadata: Metadata = buildMetadata({
  title: "Marine & Cruise Guest Operations Support | Guest Squad Travel",
  description:
    "24/7 reservations, shore excursion inquiries, and passenger communication for cruise lines, ferry operators, and marine tourism companies. Human agents who understand your operation.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Passengers calling about embarkation times, documents, and check-in procedures",
  "Shore excursion booking requests and availability inquiries outside office hours",
  "Cabin upgrade and special request calls that arrive after your team has finished",
  "Booking changes, cancellations, and refund inquiries during peak season",
  "Charter and private voyage inquiries left unanswered on weekends",
  "Emergency guest contact during itinerary disruptions or weather events",
];

const WHAT_WE_HANDLE = [
  {
    title: "Reservation & booking calls",
    body: "Availability, pricing inquiries, booking confirmations, and changes — handled from your systems, in your name.",
  },
  {
    title: "Passenger pre-departure support",
    body: "Embarkation logistics, documentation questions, transfer arrangements, and arrival instructions for passengers.",
  },
  {
    title: "Shore excursion coordination",
    body: "Availability, booking, and itinerary questions for pre-departure and on-board excursion requests.",
  },
  {
    title: "Special request handling",
    body: "Cabin preferences, dietary requirements, accessibility needs, and celebration arrangements logged and confirmed.",
  },
  {
    title: "Charter & group inquiry management",
    body: "Charter voyage inquiries, group pricing requests, and corporate booking conversations — responded to and qualified before passing to your sales team.",
  },
  {
    title: "Disruption communication",
    body: "During itinerary changes, weather disruptions, or port diversions — passenger communication managed from a prepared brief.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "After Hours",
    description: "Cover the hours your team is off. Evening calls, early morning bookings, and weekend inquiries — all answered.",
  },
  {
    name: "Overflow",
    description: "Your team handles normal volume. We pick up when call queues grow during peak season or promotional pushes.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock coverage for passenger communication, reservations, and operations support.",
  },
];

const FAQS = [
  {
    q: "What marine and cruise businesses does Guest Squad support?",
    a: "We support cruise lines, ferry operators, yacht charter companies, river cruise operators, marine tourism companies, and expedition voyage businesses. If your operation involves passengers and guest communication, we can cover it.",
  },
  {
    q: "Can agents handle shore excursion bookings inside our booking system?",
    a: "Yes. We brief our agents on your booking platform and train them to handle excursion availability, booking, and modification within the same system your team uses.",
  },
  {
    q: "How do agents handle calls during itinerary disruptions?",
    a: "During known disruptions, we operate from a prepared communication brief — passenger messaging, holding responses, and escalation paths — so your guests receive consistent, calm communication even when situations are fluid.",
  },
  {
    q: "Will agents know the terminology for our routes and product?",
    a: "Every engagement begins with a thorough operations brief. Agents are trained on your specific routes, vessel or fleet names, terminology, and passenger profile before they handle a single call.",
  },
  {
    q: "How quickly can Guest Squad start covering our operation?",
    a: "Most clients are live within two to four weeks. The timeline depends on the complexity of your operation and how much briefing material is available.",
  },
  {
    q: "What does coverage cost for a marine or cruise operation?",
    a: "Pricing is based on call volume, coverage hours, and the complexity of the brief. Book a discovery call and we can provide a figure within 24 hours.",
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
            name: "Marine & Cruise Guest Operations Support",
            description:
              "24/7 reservations, shore excursion inquiries, and passenger communication for cruise lines, ferry operators, and marine tourism companies.",
            path: PATH,
            audienceTypes: ["Cruise lines", "Ferry operators", "Yacht charter companies", "Marine tourism operators"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Marine & Cruise", path: PATH },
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
              { name: "Marine & Cruise", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Marine &amp; Cruise
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Guest Operations Support for Cruise Lines &amp; Marine Operators
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Reservations, passenger inquiries, shore excursion support, and guest communication — handled around the clock by agents who understand your operation.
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
            Marine &amp; Cruise Guest Operations Support means a trained human team handles your passenger calls, booking inquiries, shore excursion requests, and guest communication — in your name, from your systems — so your operation never has a coverage gap, whatever time zone your passengers are in.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The situations this service covers."
          description="Marine and cruise operations have guest communication needs that fall outside traditional office hours. These are the moments Guest Squad fills."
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
          title="Passenger communication, start to finish."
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
          title="Coverage that fits your operation."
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
          <SectionHeading eyebrow="FAQ" title="Common questions about marine &amp; cruise support." />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Cover every passenger inquiry.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and we&apos;ll walk you through how Guest Squad would cover your marine or cruise operation.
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
