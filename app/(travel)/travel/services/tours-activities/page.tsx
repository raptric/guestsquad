import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/tours-activities";

export const metadata: Metadata = buildMetadata({
  title: "Tours & Activities Operations Support | Guest Squad Travel",
  description:
    "Booking support, availability inquiries, and guest communication for tour operators and activity providers. Never miss a booking call again — 24/7 human coverage.",
  path: PATH,
  noindex: true,
});

const SITUATIONS = [
  "Availability inquiries arriving outside office hours while your guides are on the road",
  "Booking calls that go unanswered during peak season when staff are running tours",
  "Last-minute cancellation requests and rescheduling calls that need immediate responses",
  "Group booking inquiries that require a callback but no one is available to pick up",
  "Weather-related questions and policy inquiries on wet-weather mornings",
  "Same-day walk-in inquiries and confirmation requests at high volume",
];

const WHAT_WE_HANDLE = [
  {
    title: "Booking & availability calls",
    body: "Real-time availability checks, booking confirmations, and reservation management from your booking system.",
  },
  {
    title: "Cancellation & rescheduling",
    body: "Cancellation requests and date changes handled according to your policy — resolved on the first contact.",
  },
  {
    title: "Group & corporate inquiries",
    body: "Group size, pricing, minimum requirements, and logistics questions — qualified and passed to your team with full notes.",
  },
  {
    title: "Pre-tour guest communication",
    body: "Meeting point confirmations, what-to-bring information, accessibility questions, and day-before reminders.",
  },
  {
    title: "Weather & disruption handling",
    body: "When conditions affect operations, Guest Squad handles incoming queries from a prepared brief — consistent messaging while your team manages the operation.",
  },
  {
    title: "Review follow-up & upsell support",
    body: "Post-tour follow-up communication, add-on inquiries, and return booking conversations — when you want them.",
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
    description: "Full around-the-clock coverage for guest communication, bookings, and operations support.",
  },
];

const FAQS = [
  {
    q: "What types of tour and activity businesses does Guest Squad support?",
    a: "We support day tour operators, multi-day tour companies, activity providers, experience businesses, food and walking tour operators, adventure tourism companies, and cultural experience providers. Any business where guests book and show up.",
  },
  {
    q: "Can agents check real-time availability in our booking system?",
    a: "Yes. We access your booking platform directly and check live availability before confirming bookings or quoting availability to callers.",
  },
  {
    q: "How do agents handle calls when a tour is cancelled due to weather?",
    a: "We operate from a prepared weather policy brief. When you let us know a tour is cancelled, we update our brief and handle incoming calls consistently — rescheduling, refund policy, or message holding as you define.",
  },
  {
    q: "Will agents know the specific details of our tours and activities?",
    a: "Every engagement begins with a thorough operations brief that covers your products, meeting points, durations, inclusions, and common questions. Agents are tested on this before going live.",
  },
  {
    q: "Can Guest Squad handle both phone calls and email inquiries?",
    a: "Yes. Most tour and activity clients use Guest Squad for both phone and email channel coverage, depending on their setup.",
  },
  {
    q: "What does this cost for a tour operator?",
    a: "Pricing depends on call volume, coverage hours, and the complexity of your product range. Book a discovery call and we can provide a figure within 24 hours.",
  },
];

export default function ToursActivitiesPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-tours-activities" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Tours & Activities Operations Support",
            description:
              "Booking support, availability inquiries, and guest communication for tour operators and activity providers.",
            path: PATH,
            audienceTypes: ["Tour operators", "Activity providers", "Experience companies", "Adventure tourism businesses"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Tours & Activities", path: PATH },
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
              { name: "Tours & Activities", path: PATH },
            ]}
            />
            </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Tours &amp; Activities
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Guest Operations Support for Tour Operators &amp; Activity Providers
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              Booking calls, availability inquiries, cancellations, and guest communication — handled by trained agents while your team is out delivering experiences.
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
            Tours &amp; Activities Operations Support means a trained team handles your booking calls, availability inquiries, cancellation requests, and guest communication — from your booking system, in your name — so no call goes unanswered while your guides are running tours.
          </p>
        </div>
      </Section>

      {/* Situations */}
      <Section surface>
        <SectionHeading
          eyebrow="When this helps"
          title="The moments this service fills."
          description="Tour operators and activity providers often have more guest contact demand than staffing. These are the gaps Guest Squad covers."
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
          title="Every guest touchpoint covered."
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
          title="Coverage that fits your season."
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
            Never miss a booking call.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad would handle your bookings and guest communication while your team runs the experiences.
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
