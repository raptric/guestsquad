import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/destination-management";

export const metadata: Metadata = buildMetadata({
  title: "Destination Management Operations Support | Guest Squad Travel",
  description:
    "Supplier coordination, group arrival communication, and guest assistance for destination management companies. Human agents who understand on-ground operations.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Group arrivals requiring real-time communication with multiple suppliers simultaneously",
  "Client calls during programme delivery when your on-ground team cannot step away",
  "Supplier confirmation follow-ups that fall through the cracks during busy periods",
  "Itinerary amendment requests arriving from overseas clients in different time zones",
  "Emergency guest assistance when a programme participant needs immediate support",
  "Venue and activity inquiries from new clients arriving outside business hours",
];

const WHAT_WE_HANDLE = [
  {
    title: "Group arrival coordination",
    body: "Guest communication, transfer confirmation, and welcome logistics managed from your itinerary brief as groups arrive in-destination.",
  },
  {
    title: "Supplier liaison & confirmation",
    body: "Follow-up calls and emails to restaurants, venues, activity providers, and transport suppliers to confirm bookings and chase responses.",
  },
  {
    title: "Client & delegate communication",
    body: "Programme updates, schedule changes, and logistics notifications communicated to clients and delegates on your behalf.",
  },
  {
    title: "Itinerary amendment management",
    body: "Last-minute itinerary changes coordinated across suppliers and communicated to affected participants from a single point of contact.",
  },
  {
    title: "Emergency guest assistance",
    body: "Guest emergencies triaged and escalated through your defined protocol — medical, security, or logistical — with the client kept informed throughout.",
  },
  {
    title: "New business inquiry handling",
    body: "Inbound destination inquiries, RFP requests, and event briefs captured and qualified before passing to your sales team.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "Programme Coverage",
    description: "Coverage during active programme delivery — arrival days, event days, and high-contact periods.",
  },
  {
    name: "After Hours",
    description: "Cover the hours your operations team is off. Supplier follow-ups, client calls, and emergencies answered.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock operations support for DMCs running continuous or multi-time-zone programmes.",
  },
];

const FAQS = [
  {
    q: "What destination management companies does Guest Squad support?",
    a: "We support inbound DMCs, event destination management companies, incentive travel operators, association conference organisers using DMC services, and corporate event companies with on-ground operations.",
  },
  {
    q: "Can agents coordinate with our suppliers on the ground?",
    a: "Yes. With your supplier contact list and brief, agents make outbound calls and send messages to confirm, amend, or chase responses from your venue, transport, and activity suppliers.",
  },
  {
    q: "How does Guest Squad handle communication during active group programmes?",
    a: "During delivery, agents operate from your programme brief — group contact lists, itinerary, emergency contacts, and supplier details — and manage all communication centrally while your on-ground team focuses on the experience.",
  },
  {
    q: "Will agents understand destination-specific terminology and logistics?",
    a: "Every engagement begins with a thorough brief covering your destination, supplier network, programme types, and common guest scenarios. Agents are tested before going live.",
  },
  {
    q: "Can Guest Squad cover programmes in multiple destinations simultaneously?",
    a: "Yes. Each programme runs from its own brief. Multiple concurrent programmes are supported through separate briefing documents and clear escalation paths.",
  },
  {
    q: "How is pricing structured for a DMC?",
    a: "Pricing is based on programme volume, coverage hours, and brief complexity. Book a discovery call and we can provide a figure within 24 hours.",
  },
];

export default function DestinationManagementPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-destination-management" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Destination Management Operations Support",
            description:
              "Supplier coordination, group arrival communication, and guest assistance for destination management companies.",
            path: PATH,
            audienceTypes: ["Destination management companies", "Incentive travel operators", "Corporate event companies", "Inbound tour operators"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Destination Management", path: PATH },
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
              { name: "Destination Management", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Destination Management
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Operations Support for Destination Management Companies
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Supplier coordination, group arrival communication, itinerary management, and guest assistance — handled by trained agents while your team delivers the experience on the ground.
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
            Destination Management Operations Support means trained agents handle your group arrival logistics, supplier follow-ups, client communications, and emergency escalations — from your programme briefs — so your on-ground team can focus entirely on delivering the experience.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The operational gaps this service fills."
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
        <SectionHeading eyebrow="What Guest Squad handles" title="Every coordination task covered." />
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
        <SectionHeading eyebrow="Coverage options" title="Coverage for every programme." align="center" />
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
            Keep every programme running smoothly.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would support your DMC operations on the ground and behind the scenes.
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
