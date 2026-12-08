import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/travel-agencies";

export const metadata: Metadata = buildMetadata({
  title: "Travel Agency & DMC Operations Support | Guest Squad Travel",
  description:
    "Client services, itinerary support, and booking operations for travel agencies and destination management companies. Human agents who represent your agency with professionalism.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Client calls arriving after hours when consultants are unavailable or on trips",
  "Itinerary amendment requests that need a response before the client travels",
  "Destination questions and local information inquiries outside business hours",
  "Supplier and hotel confirmation follow-ups that require someone to chase",
  "Emergency travel disruption calls when a client is mid-trip and needs immediate help",
  "New inquiry calls from prospective clients left on voicemail over the weekend",
];

const WHAT_WE_HANDLE = [
  {
    title: "Client inquiry & consultation support",
    body: "New client inquiries, destination questions, and package interest captured and qualified before passing to your consultants.",
  },
  {
    title: "Itinerary & booking amendments",
    body: "Date changes, hotel swaps, activity additions, and routing modifications handled from your booking system.",
  },
  {
    title: "Pre-departure client communication",
    body: "Document reminders, transfer confirmations, visa requirement clarification, and departure logistics — handled before your team arrives in the morning.",
  },
  {
    title: "In-destination support",
    body: "Client calls during travel — hotel issues, missed connections, supplier problems — triaged and escalated through your emergency protocol.",
  },
  {
    title: "Supplier & DMC coordination",
    body: "Confirmation follow-ups, amendment requests, and availability checks with your supplier network, documented and handed to your team.",
  },
  {
    title: "Corporate travel management support",
    body: "Policy-based booking support, travel programme inquiries, and traveller assistance for your corporate accounts.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "After Hours",
    description: "Cover the hours your consultants are unavailable. Client calls, inquiries, and emergencies answered.",
  },
  {
    name: "Overflow",
    description: "Your team handles normal volume. We step in when call queues build during peak booking seasons.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock client support, itinerary assistance, and in-destination emergency coverage.",
  },
];

const FAQS = [
  {
    q: "What type of travel agency or DMC businesses does Guest Squad support?",
    a: "We support independent travel agencies, luxury travel designers, inbound tour operators, destination management companies, corporate travel management companies, and OTA-independent specialists. Any business that manages client travel on their behalf.",
  },
  {
    q: "Can agents handle calls in a way that represents our agency brand?",
    a: "Yes. Every engagement begins with a detailed brief on how to identify your agency, what tone to use, what information to give, and what to escalate. Callers experience a consistent brand voice regardless of when they call.",
  },
  {
    q: "How does Guest Squad handle in-destination emergencies?",
    a: "In-destination emergencies are handled from a prepared escalation brief — agents triage the situation, provide the client with immediate holding information, and escalate to your duty contact or emergency line according to your protocol.",
  },
  {
    q: "Can agents use our booking platform or CRM?",
    a: "Yes. We access your booking tools and CRM directly where the system supports it. For read-only access or systems with restricted access, we work from a prepared brief and log all interactions for handover.",
  },
  {
    q: "Will agents know our supplier network and destination portfolio?",
    a: "We build a destination and supplier brief that covers your key markets, common supplier contacts, and product portfolio so agents can answer accurately without overpromising.",
  },
  {
    q: "How is pricing structured for a travel agency?",
    a: "Pricing is based on call and inquiry volume, coverage hours, and the complexity of the brief. Book a discovery call for a figure within 24 hours.",
  },
];

export default function TravelAgenciesPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-travel-agencies" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Travel Agency & DMC Operations Support",
            description:
              "Client services, itinerary support, and booking operations for travel agencies and destination management companies.",
            path: PATH,
            audienceTypes: ["Travel agencies", "Destination management companies", "Inbound tour operators", "Corporate travel managers"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Travel Agencies & DMC", path: PATH },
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
              { name: "Travel Agencies & DMC", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Travel Agencies &amp; DMC
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Client Operations Support for Travel Agencies &amp; DMCs
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Client inquiries, itinerary amendments, in-destination emergencies, and booking operations — handled in your name, by trained agents, so your consultants focus on designing travel.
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
            Travel Agency &amp; DMC Operations Support means trained agents handle your client calls, itinerary inquiries, booking amendments, and emergency escalations — representing your brand consistently, from your systems — so no client is ever left waiting because a consultant is unavailable.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The gaps this service fills."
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
        <SectionHeading eyebrow="What Guest Squad handles" title="Every client touchpoint covered." />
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
        <SectionHeading eyebrow="Coverage options" title="Coverage that fits your agency." align="center" />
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
            Every client call answered.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would represent your agency to clients around the clock.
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
