import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/airline-operations";

export const metadata: Metadata = buildMetadata({
  title: "Airline & Aviation Operations Support | Guest Squad Travel",
  description:
    "Passenger communication, flight inquiry support, and operations assistance for regional airlines, charter operators, and aviation businesses. 24/7 human coverage.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Passenger calls about check-in procedures, baggage allowances, and flight documentation",
  "Charter flight inquiries arriving outside sales hours that need a prompt response",
  "Disruption communication when flights are delayed, cancelled, or rerouted",
  "Rebooking requests from passengers during irregular operations",
  "Cargo and freight inquiry calls that fall outside the operations team&apos;s hours",
  "Corporate account travel inquiries and group booking requests on evenings and weekends",
];

const WHAT_WE_HANDLE = [
  {
    title: "Passenger inquiry support",
    body: "Check-in queries, baggage questions, travel documentation, and pre-flight information handled from your operations brief.",
  },
  {
    title: "Charter & private aviation inquiries",
    body: "Charter availability, pricing inquiries, and route questions qualified and passed to your sales team with full notes.",
  },
  {
    title: "Disruption communication",
    body: "During delays, cancellations, or diversions — passenger communication managed from a prepared brief with consistent, calm messaging.",
  },
  {
    title: "Rebooking assistance",
    body: "Rebooking requests and alternative flight options handled within your permitted scope, with clear escalation for exceptions.",
  },
  {
    title: "Corporate & group booking support",
    body: "Corporate travel programme inquiries, group seat requests, and account-based booking support managed to your SLAs.",
  },
  {
    title: "Cargo & freight inquiry handling",
    body: "Cargo booking inquiries, freight documentation questions, and shipment status calls handled outside your operations team&apos;s hours.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "After Hours",
    description: "Cover the hours your ground operations team is off. Passenger inquiries, charter calls, and disruption questions answered.",
  },
  {
    name: "Overflow",
    description: "Your team handles normal volume. We step in during disruptions, peak travel periods, or promotional pushes.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock passenger communication, inquiry handling, and operations support.",
  },
];

const FAQS = [
  {
    q: "What aviation businesses does Guest Squad support?",
    a: "We support regional airlines, domestic carriers, charter operators, private aviation companies, helicopter operators, and aviation businesses with passenger communication needs. We do not currently support major international airline contact centres at scale.",
  },
  {
    q: "Can agents handle calls during flight disruptions?",
    a: "Yes. During disruptions, agents operate from a prepared communication brief — passenger messaging, holding responses, rebooking scope, and escalation paths — so your passengers receive consistent communication while your operations team manages the disruption.",
  },
  {
    q: "Will agents know our routes, fleet, and policies?",
    a: "Every engagement begins with a thorough operations brief covering your routes, fleet, check-in policies, baggage rules, and common passenger scenarios. Agents are tested before going live.",
  },
  {
    q: "Can Guest Squad handle both inbound calls and email inquiries?",
    a: "Yes. Most aviation clients use Guest Squad for multi-channel coverage — phone, email, and in some cases live chat — depending on their passenger communication setup.",
  },
  {
    q: "How does escalation to our operations team work?",
    a: "Escalation paths are defined during setup. Agents know exactly when to escalate, to whom, and how — whether that is an on-call operations manager, your duty officer, or a specific department.",
  },
  {
    q: "How is pricing structured for an airline or aviation business?",
    a: "Pricing is based on call and inquiry volume, coverage hours, and brief complexity. Book a discovery call and we can provide a figure within 24 hours.",
  },
];

export default function AirlineOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-airline-operations" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Airline & Aviation Operations Support",
            description:
              "Passenger communication, flight inquiry support, and operations assistance for regional airlines, charter operators, and aviation businesses.",
            path: PATH,
            audienceTypes: ["Regional airlines", "Charter operators", "Private aviation companies", "Aviation businesses"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Airline Operations", path: PATH },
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
              { name: "Airline Operations", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Airline &amp; Aviation
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Passenger Operations Support for Airlines &amp; Aviation Businesses
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Passenger inquiries, disruption communication, charter bookings, and operations support — handled by trained agents around the clock so your team can focus on flying.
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

      {/* AEO */}
      <Section compact>
        <div className="max-w-2xl rounded-xl border border-line bg-surface px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">What this service covers</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Airline &amp; Aviation Operations Support means trained agents handle your passenger calls, flight inquiries, disruption communication, and rebooking requests — from your systems, in your name — so no passenger is ever left without a response, even at 2am during an irregular operation.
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
        <SectionHeading eyebrow="What Guest Squad handles" title="Every passenger touchpoint covered." />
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
        <SectionHeading eyebrow="Coverage options" title="Coverage for every flight window." align="center" />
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
            Every passenger, covered.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would handle your passenger communication and operations support around the clock.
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
