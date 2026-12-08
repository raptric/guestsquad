import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/luggage-storage";

export const metadata: Metadata = buildMetadata({
  title: "Luggage Storage & Smart Locker Operations Support | Guest Squad Travel",
  description:
    "Guest support, booking assistance, and locker access coordination for luggage storage networks and smart locker operators. Human agents for every access issue, booking query, and lost-item report.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Travellers arriving at a closed location needing locker access outside staffed hours",
  "Smart locker PIN or QR code failures requiring immediate remote support",
  "Booking inquiries for same-day or advance storage at transit hubs and attractions",
  "Lost-item reports from travellers who cannot return to retrieve belongings",
  "Oversize luggage questions and policy clarification before arrival",
  "Corporate or group storage inquiries requiring multi-locker coordination",
];

const WHAT_WE_HANDLE = [
  {
    title: "Booking & reservation support",
    body: "New bookings, extensions, and cancellations managed from your platform — available when your locations are closed.",
  },
  {
    title: "Locker access assistance",
    body: "PIN failures, QR code issues, and app problems resolved remotely through your access management system or escalation process.",
  },
  {
    title: "Lost & unclaimed item coordination",
    body: "Lost-item reports logged, escalated to the right location contact, and followed up — so travellers get answers even when staff are off.",
  },
  {
    title: "Location & availability inquiries",
    body: "Travellers asking about nearest locations, opening hours, pricing, and availability — answered instantly from your location data.",
  },
  {
    title: "Oversize & special item handling",
    body: "Policy questions about bikes, strollers, sports equipment, and other non-standard items handled from your brief.",
  },
  {
    title: "Corporate & group account support",
    body: "Account-based booking inquiries, multi-day storage coordination, and event storage logistics for corporate clients.",
  },
];

const COVERAGE_OPTIONS = [
  {
    name: "After Hours",
    description: "Cover the hours your locations are unstaffed. Access issues, booking queries, and lost-item reports answered around the clock.",
  },
  {
    name: "Overflow",
    description: "Your team handles normal volume. We step in during peak periods, promotional campaigns, or high-traffic events.",
  },
  {
    name: "24/7",
    description: "Full around-the-clock guest support, locker access assistance, and booking management across your network.",
  },
];

const FAQS = [
  {
    q: "What luggage storage and locker businesses does Guest Squad support?",
    a: "We support luggage storage networks, smart locker operators, left-luggage services at train stations and airports, hotel luggage concierge operations, and locker-as-a-service platforms at tourist attractions and transit hubs.",
  },
  {
    q: "Can agents remotely resolve locker access issues?",
    a: "Yes — where your access management system supports remote unlock or PIN reset, our agents can action this directly. Where it requires escalation to a local operator, we manage that process and keep the traveller informed throughout.",
  },
  {
    q: "How are lost-item reports handled?",
    a: "Agents log the report, capture the relevant booking and item details, escalate to the designated location contact, and follow up with the traveller at agreed intervals until the matter is resolved.",
  },
  {
    q: "Can Guest Squad handle multi-language traveller inquiries?",
    a: "We cover English as standard, with additional language coverage available depending on your traveller profile. Discuss your language requirements during the discovery call.",
  },
  {
    q: "Will agents know the specific locations and rules across our network?",
    a: "Yes. We build a location brief covering each site — address, access procedures, hours, pricing, locker sizes, and common issues — before agents go live.",
  },
  {
    q: "How is pricing structured for a luggage storage operation?",
    a: "Pricing is based on inquiry volume, number of locations covered, and coverage hours. Book a discovery call and we can provide a figure within 24 hours.",
  },
];

const ROLES = [
  { title: "Traveller Support Agents", body: "Handle inbound calls and messages from travellers with booking queries, access issues, and lost-item reports." },
  { title: "Access Coordination", body: "Remote locker access support — PIN resets, app troubleshooting, and escalation to location operators." },
  { title: "Lost Item Case Management", body: "Logging, follow-up, and resolution communication for lost and unclaimed items across your network." },
  { title: "Booking Operations", body: "New booking management, extensions, and cancellations from your booking platform." },
];

export default function LuggageStoragePage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-luggage-storage" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Luggage Storage & Smart Locker Operations Support",
            description:
              "Guest support, booking assistance, and locker access coordination for luggage storage networks and smart locker operators.",
            path: PATH,
            audienceTypes: ["Luggage storage operators", "Smart locker networks", "Left-luggage services", "Transit hub operators"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Luggage Storage", path: PATH },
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
              { name: "Luggage Storage", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Luggage Storage &amp; Smart Lockers
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Guest Operations Support for Luggage Storage &amp; Smart Locker Networks
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Booking support, locker access assistance, lost-item coordination, and traveller communication — handled by trained agents when your locations are closed or your team is stretched.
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
            Luggage Storage &amp; Smart Locker Operations Support means trained agents handle your traveller inquiries, booking requests, locker access issues, and lost-item reports — from your systems, around the clock — so your network never leaves a traveller stranded without help.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The situations this service covers."
          description="Luggage storage and smart locker operations generate traveller support needs at all hours — especially at transit hubs and tourist locations where guests arrive late, leave early, or run into access problems."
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
          title="Every traveller touchpoint covered."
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

      {/* Roles */}
      <Section surface>
        <SectionHeading
          eyebrow="Roles we cover"
          title="The right person for every situation."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role) => (
            <div key={role.title} className="rounded-xl border border-line bg-paper p-5">
              <h3 className="text-sm font-semibold text-ink">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{role.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Coverage options */}
      <Section>
        <SectionHeading
          eyebrow="Coverage options"
          title="Coverage for every hour your locations operate."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {COVERAGE_OPTIONS.map((opt) => (
            <div key={opt.name} className="rounded-xl border border-line bg-surface p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-dark">{opt.name}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{opt.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            No traveller left without support.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would handle your traveller support, locker access issues, and booking management around the clock.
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
