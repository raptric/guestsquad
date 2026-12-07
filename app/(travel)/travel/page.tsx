import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TRAVEL_SERVICES, TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";

export const metadata: Metadata = buildMetadata({
  title: "Guest Squad Travel — Guest Operations Support for Travel & Tourism",
  description:
    "Human-powered guest support for cruise lines, tour operators, ground transport, travel agencies, airlines, and destination management companies. Bookings, inquiries, and guest communication — 24/7.",
  path: "/travel",
  noindex: true,
});

const PATH = "/travel";

const PAIN_POINTS = [
  {
    icon: "📞",
    title: "Missed booking calls",
    body: "Calls that come in after hours, during peak season, or when staff are occupied go unanswered. Every missed call is a lost booking.",
  },
  {
    icon: "✉️",
    title: "Slow guest responses",
    body: "Passengers and guests expect fast answers. Delayed responses to inquiries lose confidence and push travellers to book with competitors.",
  },
  {
    icon: "🌍",
    title: "24/7 demand, 9–5 staffing",
    body: "Travel never stops. Your guests may be in different time zones, with questions and emergencies that arrive at any hour.",
  },
  {
    icon: "📋",
    title: "Operations overload",
    body: "Your team is good at running tours, managing vessels, or coordinating transfers — not managing a contact centre at the same time.",
  },
];

const WHY_GS = [
  {
    title: "Hospitality-trained agents",
    body: "Every agent is trained in guest communication, travel terminology, and calm escalation. We understand your guests as much as your operations.",
  },
  {
    title: "Coverage without overhead",
    body: "No recruitment, no training cycles, no shift cover. Guest Squad extends your team on demand — from overflow to full 24/7 coverage.",
  },
  {
    title: "Works with your systems",
    body: "We work inside your booking platform, CRM, or communication tools. No new software required on your side.",
  },
  {
    title: "Sector-specific briefing",
    body: "We brief our agents on your specific operation — your routes, departure points, policies, and guest profile — before they handle a single call.",
  },
  {
    title: "Transparent handovers",
    body: "Every interaction is logged and handed over. Your team starts each day knowing exactly what happened overnight.",
  },
  {
    title: "Scales with your season",
    body: "Shoulder season or peak, your coverage scales automatically. No staffing anxiety when demand spikes.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discovery call",
    body: "We spend time understanding your operation — your booking process, guest profile, communication channels, and coverage needs.",
  },
  {
    step: "02",
    title: "Operation brief",
    body: "We build a detailed operations brief: how agents identify your brand, how they handle bookings, what they escalate, and what they resolve independently.",
  },
  {
    step: "03",
    title: "Pilot period",
    body: "We start with a contained coverage window so you can see the quality of our responses before expanding.",
  },
  {
    step: "04",
    title: "Full coverage",
    body: "Once you're satisfied, coverage expands to your chosen hours. You receive daily handover reports and can reach us at any time.",
  },
];

const FAQS = [
  {
    q: "What types of travel businesses does Guest Squad serve?",
    a: "Guest Squad serves cruise lines, ferry operators, yacht charter companies, tour operators, activity providers, ground transportation fleets, travel agencies, destination management companies, regional airlines, and charter operators. If your business involves guests, passengers, or travellers — we can support it.",
  },
  {
    q: "How quickly can Guest Squad start covering my operation?",
    a: "Most clients are live within two to four weeks. The timeline depends on how complex your operation is and how much briefing material you have ready. Simpler operations can go live faster.",
  },
  {
    q: "Will agents know my brand and operations, or just generic scripts?",
    a: "Every engagement starts with a detailed operations brief. Agents are briefed on your specific product — routes, policies, departure points, booking rules, and guest expectations — before handling any contact.",
  },
  {
    q: "Can Guest Squad handle both inbound calls and messages?",
    a: "Yes. We handle phone calls, email, live chat, and messaging platforms depending on your setup. Most clients use us for multi-channel coverage.",
  },
  {
    q: "What happens when an agent can't resolve something?",
    a: "Agents work from a clear escalation map defined during setup. Anything outside their resolution scope is escalated immediately — to your team, an emergency contact, or held with a flag for the next available decision-maker.",
  },
  {
    q: "Is pricing published for travel services?",
    a: "Travel operations vary significantly in complexity, volume, and coverage needs. We build pricing based on your specific setup. Book a call and we can give you a figure within 24 hours.",
  },
];

export default function TravelHomePage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      {/* Hero */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Guest Squad Travel
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl lg:text-6xl">
              Guest operations support for travel &amp; tourism.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Bookings, passenger inquiries, guest communication, and operations support — handled by trained people who understand travel. For cruise lines, tour operators, ground transport, airlines, and everything in between.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Book a Discovery Call
              </a>
              <Link
                href="/travel/services/marine-cruise"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/30 px-6 text-sm font-medium text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
              >
                See all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="Coverage for every corner of travel."
          description="From the moment a passenger enquires to the moment they arrive, Guest Squad keeps your guest communication running."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TRAVEL_SERVICES.map((s) => (
            <Link
              key={s.slug}
              href={`/travel/services/${s.slug}`}
              className="group rounded-xl border border-line bg-surface p-5 transition-all hover:border-gold-dark/40 hover:shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                {s.category === "marine"
                  ? "Marine"
                  : s.category === "land"
                  ? "Land"
                  : s.category === "air"
                  ? "Air"
                  : "Additional"}
              </p>
              <h3 className="mt-2 text-base font-medium text-ink group-hover:text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft line-clamp-3">
                {s.tagline}
              </p>
              <p className="mt-3 text-xs font-medium text-gold-dark">
                Learn more →
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Pain points */}
      <Section surface>
        <SectionHeading
          eyebrow="Why travel businesses use us"
          title="The coverage gaps that cost bookings."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_POINTS.map((p) => (
            <div key={p.title} className="rounded-xl border border-line bg-paper p-6">
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-3 text-base font-medium text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading
          eyebrow="How it works"
          title="Up and running in weeks, not months."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <div key={step.step}>
              <p className="text-3xl font-light text-gold-dark">{step.step}</p>
              <h3 className="mt-3 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Guest Squad */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Built for travel. Operated by people."
          description="Most outsourced contact centres know call handling. Guest Squad knows guest communication — and the difference matters when a passenger is frustrated, a booking is about to cancel, or an emergency needs an immediate response."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_GS.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="text-base font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions."
          />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Ready to close the coverage gap?
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and we&apos;ll show you how Guest Squad would cover your travel operation — calls, messages, and operations support.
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
