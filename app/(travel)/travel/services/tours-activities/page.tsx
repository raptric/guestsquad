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
  title: "Tour Operator Outsourcing & Reservations Support | Guest Squad",
  description:
    "Outsource tour reservations, booking inquiries and 24/7 customer support with Guest Squad. Managed operations and dedicated staffing for tour and activity providers.",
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
    a: "Yes. We cover both phone and email channels depending on your setup and guest communication preferences.",
  },
  {
    q: "What does this cost for a tour operator?",
    a: "Pricing depends on call volume, messaging volume, staffing size, and coverage hours. Book a discovery call and we can provide a tailored figure within 24 hours.",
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
            name: "Tour Operator Outsourcing & Reservations Support",
            description:
              "Outsource tour reservations, booking inquiries and 24/7 customer support. Managed operations and dedicated staffing for tour and activity providers.",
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
      <section className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          {/* Left: text */}
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Tours &amp; Activities Outsourcing
            </p>
            <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
              Tour Operator Outsourcing &amp; Reservations Support
            </h1>
            <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
              You deliver unforgettable experiences. We handle the rest.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
              Professional reservations, customer support and booking operations for tour operators, activity providers and experience businesses.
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
            <p className="mt-4 text-xs text-paper/40">24/7 coverage · Trained agents · Flexible staffing</p>
          </div>
          {/* Right: image */}
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/tours-hero.jpg"
              alt="Tour guide leading a group through a historic Mediterranean village"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Hero stat bar */}
      <section className="border-b border-line bg-surface">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-line py-6">
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">24/7</p>
              <p className="text-xs text-ink-soft">Booking &amp; guest support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Trained travel support specialists</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Scalable</p>
              <p className="text-xs text-ink-soft">Seasonal &amp; year-round</p>
            </div>
          </div>
        </div>
      </section>

      {/* More bookings split */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/travel-agent-headset.jpg"
              alt="Travel agent with headset managing tour bookings at her desk"
              width={560}
              height={480}
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Remote Operations Partner</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              More bookings. Less operational pressure.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Running tours shouldn&rsquo;t mean missing booking inquiries. Guest Squad manages your day-to-day customer communication and reservations, working directly within your existing systems.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Capture inquiries before they go elsewhere",
                "Keep customers informed before departure",
                "Handle changes, cancellations and disruptions",
                "Extend coverage without expanding payroll",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink-soft">
                  <svg className="h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeOpacity="0.4" />
                    <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Our Solutions grid */}
      <Section surface>
        <SectionHeading
          eyebrow="Our Solutions"
          title="Your entire booking journey, covered."
          description="From the first inquiry to the post-tour follow-up."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "tours-booking-system.jpg", alt: "Tour operator managing bookings on dual screens", title: "Reservations & Booking Support", body: "Availability checks, booking confirmations, amendments and reservation inquiries." },
            { img: "travel-agent-world-map.jpg", alt: "Travel agent at desk with world map", title: "24/7 Customer Support", body: "Phone, email, live chat and WhatsApp assistance under your brand." },
            { img: "travel-agency-consultation.jpg", alt: "Travel agent consulting with clients", title: "Booking Sales & Inquiries", body: "Convert inquiries into reservations and support add-on sales." },
            { img: "tours-ground-transport.jpg", alt: "Tour guide with group by van showing tablet", title: "Pre-Tour Communication", body: "Departure reminders, meeting points, pickup details and guest questions." },
            { img: "travel-agent-phone-map.jpg", alt: "Travel agent on phone with map", title: "Disruptions & Rescheduling", body: "Weather cancellations, booking changes, refunds and escalation coordination." },
            { img: "travel-agency-team.jpg", alt: "Travel agency team working at operations desk", title: "Back-Office Operations", body: "Group inquiries, booking administration, CRM updates and review follow-ups." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-paper">
              <div className="overflow-hidden">
                <Image
                  src={`/images/travel/${card.img}`}
                  alt={card.alt}
                  width={380}
                  height={200}
                  className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Who we support */}
      <Section>
        <SectionHeading
          eyebrow="Who We Support"
          title="Built for the experience economy."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            { img: "tours-city-guide-italy.jpg", alt: "Tour guide leading guests through Italian village", title: "Tour Operators", body: "Day tours, sightseeing and multi-day experiences." },
            { img: "activities-rafting.jpg", alt: "Group white water rafting on mountain river", title: "Activity & Adventure Providers", body: "Outdoor activities, excursions and adventure experiences." },
            { img: "activities-aquarium.jpg", alt: "Visitors at large aquarium exhibit", title: "Attractions & Visitor Experiences", body: "Ticketed attractions, museums and visitor destinations." },
            { img: "tours-street-guide.jpg", alt: "Tour guide with group at Yogyakarta street food market", title: "Experience Businesses", body: "Food tours, cultural activities and local experiences." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src={`/images/travel/${card.img}`}
                alt={card.alt}
                width={560}
                height={260}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Seamless Integration */}
      <section className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Seamless Integration</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">Your systems. Your brand. Our people.</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              We work within your existing reservation platforms, communication channels and operational workflows. No unnecessary technology migration.
            </p>
            <p className="mt-6 text-xs text-paper/35">Platform support subject to onboarding and access requirements.</p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="grid grid-cols-2 gap-3">
              {["FareHarbor", "Bókun", "Rezdy", "Checkfront", "Peek Pro", "TrekkSoft"].map((p) => (
                <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-4 text-sm font-medium text-paper/80">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flexible Service Models */}
      <Section surface>
        <SectionHeading
          eyebrow="Flexible Service Models"
          title="The right coverage for every season."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Operations",
              body: "A managed team handling reservations and guest support based on your coverage requirements.",
              bullets: ["After-hours coverage", "Overflow & seasonal support", "Full 24/7 operations"],
            },
            {
              title: "Dedicated Remote Staffing",
              body: "Dedicated travel operations professionals working exclusively for your business.",
              bullets: ["Reservations specialists", "Customer service agents", "Back-office coordinators"],
            },
          ].map((model) => (
            <div key={model.title} className="rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {model.bullets.map((b) => (
                  <li key={b} className="text-sm text-ink-soft before:mr-2 before:text-gold-dark before:content-['✓']">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Getting Started */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="From onboarding to live operations."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            { n: "01", title: "Understand", body: "We review your tours, booking systems and support requirements." },
            { n: "02", title: "Configure & Train", body: "We build your workflows and train agents on your experiences." },
            { n: "03", title: "Go Live", body: "We begin handling inquiries and reservations with ongoing quality oversight." },
          ].map((step) => (
            <div key={step.n} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-2xl font-semibold text-gold-dark">{step.n}</p>
              <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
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
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week pilot available · ✓ Flexible coverage · ✓ No lock-in</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <a href="/travel/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Travel Staffing</a>
                <a href="/travel/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">AI Human Escalation</a>
                <a href="/travel/services/destination-management" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Destination Management</a>
                <a href="/travel/contact" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Discuss your operations requirements</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Let&rsquo;s Grow Your Operations</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Never let a missed call become a missed booking.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Focus on delivering exceptional experiences while Guest Squad handles the operations behind them.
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
          <p className="mt-3 text-xs text-paper/40">Ask about our two-week pilot program.</p>
        </div>
      </section>
    </>
  );
}
