import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/dedicated-staffing";

export const metadata: Metadata = buildMetadata({
  title: "Dedicated Travel Staffing | Guest Squad Travel",
  description:
    "Guest Squad places dedicated travel professionals with your business — handling reservations, guest communication, and operations as a full-time extension of your team.",
  path: PATH,
  noindex: true,
});

const ROLES = [
  { title: "Reservations Agent", body: "Full-time booking and inquiry handling across your channels — phone, email, and OTA platforms." },
  { title: "Guest Communications Specialist", body: "Dedicated to managing your inbound guest messages, pre-arrival communication, and post-stay follow-up." },
  { title: "Operations Coordinator", body: "Supplier liaison, itinerary coordination, and internal operations support — a hands-on extension of your ops team." },
  { title: "Customer Service Representative", body: "Front-line traveller support — queries, complaints, special requests, and escalation management." },
  { title: "Travel Sales Support", body: "Inquiry qualification, quote follow-up, and CRM management to support your sales consultants." },
  { title: "Back Office Support", body: "Booking administration, invoicing support, documentation handling, and data entry for travel operations." },
];

const GS_HANDLES = [
  "In-house matching from our trained travel professionals",
  "Employment, payroll, and HR compliance",
  "Ongoing training and performance management",
  "Cover and continuity during leave or absence",
  "Supervision and quality monitoring",
  "Technology and systems access management",
];

const YOU_DIRECT = [
  "Day-to-day work priorities and task direction",
  "Brand voice, communication standards, and client expectations",
  "Access to your systems and tools",
  "Feedback on individual performance",
];

const ARRANGEMENTS = [
  {
    name: "Part-Time",
    hours: "20 hrs/week",
    body: "Ideal for businesses that need consistent support but not a full-time headcount.",
  },
  {
    name: "Full-Time",
    hours: "40 hrs/week",
    body: "A dedicated professional embedded in your operation, working your hours and your schedule.",
  },
  {
    name: "Dedicated Teams",
    hours: "Custom",
    body: "Multiple team members placed across different functions — reservations, ops, guest comms — as a complete outsourced department.",
  },
];

const FAQS = [
  {
    q: "Is Guest Squad placing external recruits or its own trained staff?",
    a: "Guest Squad places its own in-house travel professionals — people we have trained, vetted, and employed. You are not hiring from an external pool; you are directing a Guest Squad team member who is already part of our operation.",
  },
  {
    q: "What travel sectors do your dedicated staff have experience in?",
    a: "Our professionals have backgrounds across tour operations, travel agency reservations, cruise and marine bookings, ground transportation, and destination management. We match by sector experience where possible.",
  },
  {
    q: "Can I meet the person before they start working with us?",
    a: "Yes. Before placement, you have an introduction meeting with the professional. You confirm the fit before we proceed.",
  },
  {
    q: "Who manages the person — Guest Squad or us?",
    a: "You direct their daily work. Guest Squad manages everything behind them — employment, payroll, HR, training, and performance oversight. You get the control of a team member without the overhead of employment.",
  },
  {
    q: "What happens if the placement is not the right fit?",
    a: "We have a placement review period. If the match is not right, we find a replacement from our team without additional placement fees.",
  },
  {
    q: "Is pricing published for dedicated staffing?",
    a: "Dedicated staffing is priced per role, hours, and seniority. Book a discovery call and we can provide a figure within 24 hours.",
  },
];

export default function TravelDedicatedStaffingPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-dedicated-staffing" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Dedicated Travel Staffing",
            description:
              "Guest Squad places dedicated travel professionals with your business — handling reservations, guest communication, and operations as a full-time extension of your team.",
            path: PATH,
            audienceTypes: ["Tour operators", "Travel agencies", "Cruise lines", "Ground transport companies", "DMCs"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Dedicated Staffing", path: PATH },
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
              { name: "Dedicated Staffing", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Dedicated Staffing
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Dedicated Travel Professionals for Your Operation
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Guest Squad places its own trained travel professionals directly with your business. You direct the work. We handle employment, payroll, training, and everything behind them.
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
            Dedicated Travel Staffing means Guest Squad matches a trained professional from its own in-house team with your operation. They work your hours, follow your priorities, and represent your brand — while Guest Squad manages their employment, compliance, and ongoing development behind the scenes.
          </p>
        </div>
      </Section>

      {/* Roles */}
      <Section surface>
        <SectionHeading
          eyebrow="Roles we place"
          title="Professionals across every travel function."
          description="Whether you need a reservations agent, a guest communications specialist, or a full operations coordinator — we have trained professionals ready to be placed."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <div key={role.title} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="text-base font-medium text-ink">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{role.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* GS handles / You direct */}
      <Section>
        <SectionHeading
          eyebrow="How it works"
          title="You direct the work. We manage everything behind it."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold-dark">Guest Squad handles</p>
            <ul className="flex flex-col gap-2.5">
              {GS_HANDLES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold-dark">You direct</p>
            <ul className="flex flex-col gap-2.5">
              {YOU_DIRECT.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Arrangements */}
      <Section surface>
        <SectionHeading
          eyebrow="Arrangements"
          title="Part-time, full-time, or a full team."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {ARRANGEMENTS.map((a) => (
            <div key={a.name} className="rounded-xl border border-line bg-paper p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-gold-dark">{a.name}</p>
              <p className="mt-1 text-xs text-ink-muted">{a.hours}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.body}</p>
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
            Grow your team without the overhead.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and we&apos;ll match you with the right travel professional for your operation.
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
