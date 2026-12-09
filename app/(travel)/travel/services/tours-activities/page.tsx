import type { Metadata } from "next";
import Image from "next/image";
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

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: "Tours & Activities", path: PATH }]} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/travel/tours-hero.jpg"
            alt="Tour guide leading a group through a historic Mediterranean village"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
        </div>
        <div className="relative z-10 container py-20 md:py-28">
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
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="When this helps"
              title="The moments this service fills."
              description="Tour operators and activity providers often have more guest contact demand than staffing. These are the gaps Guest Squad covers."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {SITUATIONS.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  <span className="text-sm leading-relaxed text-ink-soft">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/travel/tours-city-guide-italy.jpg"
                alt="Tour guide leading guests through a historic Italian village street"
                width={420}
                height={520}
                className="h-[520px] w-full object-cover"
              />
            </div>
          </div>
        </div>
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

      {/* Tour types image row */}
      <Section>
        <SectionHeading
          eyebrow="Every type of experience"
          title="From street food tours to adventure activities."
          description="Guest Squad serves operators across the full spectrum — cultural experiences, adventure activities, and everything in between."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/tours-street-guide.jpg"
              alt="Tour guide with group at a Yogyakarta street food market"
              width={400}
              height={280}
              className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="border border-t-0 border-line rounded-b-xl bg-surface px-4 py-3">
              <p className="text-sm font-medium text-ink">Cultural &amp; Food Tours</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/activities-rafting.jpg"
              alt="Group white water rafting on a mountain river"
              width={400}
              height={280}
              className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="border border-t-0 border-line rounded-b-xl bg-surface px-4 py-3">
              <p className="text-sm font-medium text-ink">Adventure Activities</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/activities-aquarium.jpg"
              alt="Visitors exploring a large aquarium exhibit"
              width={400}
              height={280}
              className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="border border-t-0 border-line rounded-b-xl bg-surface px-4 py-3">
              <p className="text-sm font-medium text-ink">Attractions &amp; Experiences</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Coverage options */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Coverage options"
              title="Coverage that fits your season."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {COVERAGE_OPTIONS.map((opt) => (
                <div key={opt.name} className="rounded-xl border border-line bg-paper p-5">
                  <p className="text-sm font-semibold uppercase tracking-widest text-gold-dark">{opt.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/tours-booking-system.jpg"
              alt="Tour operator managing bookings at desk with dual screens and marina view"
              width={380}
              height={440}
              className="h-[440px] w-full object-cover"
            />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Tours &amp; Activities Operations FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Discuss your operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your tours, booking volumes, peak seasons and coverage requirements. We&rsquo;ll scope the right arrangement.
            </p>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week trial available · ✓ Flexible coverage · ✓ No lock-in</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <a href="/travel/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Travel Staffing</a>
                <a href="/travel/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">AI Human Escalation</a>
                <a href="/travel/contact" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Discuss your operations requirements</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Never let a missed call become a missed booking.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Focus on delivering exceptional experiences while Guest Squad handles the operations behind them. Book a no-obligation discovery call.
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
