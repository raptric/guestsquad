import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/ground-transportation";

export const metadata: Metadata = buildMetadata({
  title: "Ground Transportation Outsourcing & Dispatch | Guest Squad",
  description:
    "24/7 outsourced reservations, limo dispatch, airport transfer coordination and passenger support. Managed operations and dedicated remote staffing.",
  path: PATH,
  noindex: true,
});

const FAQS = [
  {
    q: "What types of ground transportation businesses do you support?",
    a: "We support limousine companies, chauffeur services, airport transfer operators, shuttle providers, taxi and private hire businesses, corporate transportation companies and group transportation operators.",
  },
  {
    q: "Can you handle limousine reservations and quote requests?",
    a: "Yes. Our agents can check availability, prepare quotations, process reservations and follow up with prospective customers according to your approved pricing and booking procedures.",
  },
  {
    q: "Can you work directly within our dispatch software?",
    a: "Yes. Subject to system access and onboarding, our teams can work within your existing reservation and dispatch platforms without requiring you to replace your technology.",
  },
  {
    q: "Do you offer overnight and weekend dispatch support?",
    a: "Yes. We provide after-hours, overnight, weekend, holiday, overflow and full 24/7 coverage.",
  },
  {
    q: "Can you monitor flights and coordinate airport pickups?",
    a: "Yes. Our teams can monitor flight status, communicate schedule changes and coordinate pickup arrangements according to your operational procedures.",
  },
  {
    q: "How do you handle driver delays or passenger complaints?",
    a: "Our agents follow your documented escalation procedures, communicate with passengers and drivers, and escalate decisions outside their authority to your designated contacts.",
  },
  {
    q: "Can you support corporate and affiliate bookings?",
    a: "Yes. We can assist with corporate account reservations, recurring transportation requests and affiliate coordination according to approved rates and service standards.",
  },
  {
    q: "Can we hire a dedicated remote dispatcher?",
    a: "Yes. Guest Squad offers dedicated remote dispatch coordinators, reservation agents and passenger support professionals alongside fully managed operations services.",
  },
  {
    q: "How much does ground transportation outsourcing cost?",
    a: "Pricing depends on your operating hours, reservation and communication volumes, workflow complexity and whether you require shared or dedicated agents.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. A two-week pilot can be arranged to evaluate workflows, coverage requirements and service quality before proceeding with a longer-term engagement.",
  },
];

const SCENARIOS = [
  { title: "Late-Night Reservations", body: "Capture booking inquiries for early morning pickups and last-minute trips." },
  { title: "Flight Delays", body: "Coordinate pickup changes and keep passengers and drivers informed." },
  { title: "Peak-Hour Call Overflow", body: "Handle additional inquiries when your reservation team is busy." },
  { title: "Driver Delays & No-Shows", body: "Communicate updates and follow approved escalation procedures." },
  { title: "Weekend & Holiday Bookings", body: "Maintain reservation and passenger support outside regular office hours." },
  { title: "Last-Minute Itinerary Changes", body: "Process amendments and communicate updates to relevant teams." },
];


export default function GroundTransportationPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-ground-transportation" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Ground Transportation Outsourcing & Dispatch Support",
            description:
              "24/7 outsourced reservations, limo dispatch, airport transfer coordination and passenger support for ground transportation businesses.",
            path: PATH,
            audienceTypes: ["Limousine companies", "Airport transfer operators", "Shuttle operators", "Corporate transportation providers", "Taxi and private hire businesses"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Ground Transportation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: "Ground Transportation", path: PATH }]} />

      {/* Hero */}
      <section className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Ground Transportation Operations
            </p>
            <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
              24/7 Reservations &amp; Dispatch Support for Ground Transportation
            </h1>
            <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
              Keep your vehicles moving and your passengers informed.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced reservation management, dispatch coordination and passenger support for chauffeur companies, airport transfer operators and ground transportation businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Book a Discovery Call
              </a>
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              >
                Explore a Two-Week Pilot
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {["24/7 Live Operations", "Your Brand & Systems", "Flexible Coverage Models"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-1 w-1 rounded-full bg-gold-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/gt-hero.jpg"
              alt="Premium chauffeur service with executive vehicle"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-b border-line bg-surface">
        <div className="container">
          <div className="grid grid-cols-3 divide-x divide-line py-6">
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">24/7</p>
              <p className="text-xs text-ink-soft">Live operations support</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Human-led</p>
              <p className="text-xs text-ink-soft">Trained dispatch &amp; reservations</p>
            </div>
            <div className="flex flex-col items-center gap-1 px-6 text-center">
              <p className="text-lg font-semibold text-ink">Flexible</p>
              <p className="text-xs text-ink-soft">After-hours to fully managed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial introduction */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/gt-dispatch-agent.jpg"
              alt="Ground transportation dispatch coordinator managing operations"
              width={700}
              height={420}
              className="h-[420px] w-full object-cover rounded-xl"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Operations. Always Moving.</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Keep Your Vehicles Moving and Your Reservations Coming In
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Ground transportation never stops. Early morning airport pickups, late-night reservation requests, delayed flights and passenger inquiries require immediate attention.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad becomes an extension of your operations, handling reservations, customer communication and dispatch coordination under your brand and within your existing systems.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Capture more reservation opportunities",
                "Reduce pressure on your dispatch team",
                "Keep passengers informed throughout their journey",
                "Extend operating hours without increasing internal headcount",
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

      {/* Core services */}
      <Section surface>
        <SectionHeading
          eyebrow="What We Handle"
          title="From the First Inquiry to the Final Drop-Off"
          description="Our remote operations teams support the entire passenger journey, helping transportation businesses capture bookings, coordinate trips and deliver reliable customer service."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "/images/travel/gt-reservations.jpg", alt: "Transportation reservation agent handling bookings", title: "Reservations & Booking Sales", body: "Convert incoming inquiries into confirmed reservations. Our teams handle availability checks, quotations, booking requests, amendments, cancellations and reservation follow-ups according to your approved procedures." },
            { img: "/images/travel/gt-dispatch-center.jpg", alt: "Transportation dispatch control center", title: "Dispatch & Driver Coordination", body: "Support day-to-day dispatch operations by coordinating driver assignments, trip confirmations, pickup schedules and operational updates within your existing dispatch procedures." },
            { img: "/images/travel/gt-passenger.jpg", alt: "Passenger in vehicle receiving trip assistance", title: "24/7 Passenger Support", body: "Provide responsive passenger assistance across telephone, email, live chat and messaging channels, ensuring customers receive timely information before, during and after their journey." },
            { img: "/images/travel/gt-airport-pickup.jpg", alt: "Chauffeur meeting passenger at airport", title: "Airport & Port Transfer Operations", body: "Support airport and cruise port transfers through flight monitoring, pickup coordination, passenger communication and assistance with delayed or rescheduled arrivals." },
            { img: "/images/travel/gt-corporate-exec.jpg", alt: "Executive corporate transportation service", title: "Corporate & Affiliate Account Support", body: "Assist corporate transportation providers with recurring reservations, business account requests, affiliate bookings and partner communications according to approved rates and standards." },
            { img: "/images/travel/gt-group-fleet.jpg", alt: "Group transportation fleet of executive vans", title: "Group & Event Transportation", body: "Support group transportation arrangements, multi-vehicle bookings, conferences, weddings, private events and charter transportation inquiries." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-paper">
              <Image
                src={card.img}
                alt={card.alt}
                width={600}
                height={176}
                className="h-44 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-sm font-semibold text-ink">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Industries */}
      <Section>
        <SectionHeading
          eyebrow="Built for Your Transportation Business"
          title="Different Fleets. One Reliable Operations Partner."
          description="Our services are tailored to the operational requirements of different ground transportation businesses, from independent chauffeur companies to multi-location transportation operators."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "/images/travel/gt-limo.jpg", alt: "Luxury limousine at airport", title: "Limousine & Chauffeur Companies", body: "Premium reservation handling, executive passenger assistance and chauffeur coordination." },
            { img: "/images/travel/gt-airport-transfer.jpg", alt: "Airport transfer vehicle with passengers", title: "Airport Transfer Operators", body: "Around-the-clock bookings, flight monitoring, passenger assistance and pickup coordination." },
            { img: "/images/travel/gt-shuttle.jpg", alt: "Hotel shuttle bus for passenger transport", title: "Shuttle & Minibus Operators", body: "Passenger inquiries, group reservations, scheduling updates and operational support." },
            { img: "/images/travel/gt-corporate-fleet.jpg", alt: "Corporate transportation fleet of black sedans", title: "Corporate Transportation Providers", body: "Business account reservations, recurring travel requests and executive transportation coordination." },
            { img: "/images/travel/gt-taxi-fleet.jpg", alt: "Taxi and private hire fleet at airport", title: "Taxi & Private Hire Operators", body: "Booking assistance, overflow call handling and dispatch communication." },
            { img: "/images/travel/gt-coach-event.jpg", alt: "Coach fleet for event transportation", title: "Coach & Event Transportation Companies", body: "Charter inquiries, group reservations, itinerary coordination and event transportation support." },
          ].map((card) => (
            <div key={card.title} className="overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src={card.img}
                alt={card.alt}
                width={600}
                height={160}
                className="h-40 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Operational scenarios */}
      <Section surface>
        <SectionHeading
          eyebrow="When Every Minute Matters"
          title="Your Passengers Can't Wait Until Tomorrow"
          description="Transportation operations extend beyond traditional business hours. Guest Squad helps you maintain reliable coverage when your customers and drivers need assistance most."
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SCENARIOS.map((s) => (
            <div key={s.title} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-5">
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
              <div>
                <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Technology */}
      <section className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Technology. Our People.</p>
            <h2 className="text-3xl font-medium leading-tight text-paper">We Work Within Your Existing Systems</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              There is no need to replace your reservation platform, dispatch software or communication tools. Our teams are trained on your systems, workflows and operational procedures during onboarding.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              For larger operators, our teams can be trained on proprietary dispatch and enterprise reservation systems specific to your fleet and service area.
            </p>
            <p className="mt-6 text-xs text-paper/35">Platform support is subject to system access, workflow requirements and onboarding.</p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="grid grid-cols-2 gap-3">
              {["Limo Anywhere", "Moovs", "Livery Coach", "GroundWidgets", "FASTTRAK", "Ground Alliance", "GNet", "FlightAware"].map((p) => (
                <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-4 text-sm font-medium text-paper/80">
                  {p}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-paper/35">Custom Reservation &amp; Dispatch Systems also supported.</p>
          </div>
        </div>
      </section>

      {/* Delivery models */}
      <Section surface>
        <SectionHeading
          eyebrow="Designed Around Your Operations"
          title="The Right Team for Your Transportation Business"
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Operations",
              body: "An outsourced transportation operations desk managed by Guest Squad, with staffing, supervision and service coverage aligned to your business requirements.",
              bullets: [
                "Shared or dedicated operations agents",
                "Operational supervision",
                "Quality assurance and reporting",
                "Coverage and staffing management",
                "Customized booking and dispatch procedures",
              ],
              link: null,
              cta: "Discuss Managed Operations",
            },
            {
              title: "Dedicated Remote Staffing",
              body: "Dedicated reservation agents, dispatch coordinators and passenger support professionals working as an extension of your team.",
              bullets: [
                "Dedicated remote personnel",
                "Customized recruitment and training",
                "Your systems and procedures",
                "Flexible shift arrangements",
                "Scalable staffing capacity",
              ],
              link: "/travel/services/dedicated-staffing",
              cta: "Explore Dedicated Staffing",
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
              {model.link && (
                <a href={model.link} className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  {model.cta}
                </a>
              )}
            </div>
          ))}
        </div>
        {/* Coverage options */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { name: "After-Hours Coverage", body: "Evenings, overnight, weekends and holidays." },
            { name: "Overflow Support", body: "Additional operational capacity during peak demand." },
            { name: "24/7 Operations", body: "Continuous reservations, dispatch coordination and passenger assistance." },
          ].map((opt) => (
            <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
              <p className="text-sm font-semibold text-gold-dark">{opt.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Getting started */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="From Discovery to Live Operations"
          description="Our structured onboarding process ensures our teams understand your transportation business, booking procedures, service standards and escalation requirements before going live."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", title: "Understand Your Operations", body: "Review your fleet, service areas, reservation volumes, operating hours and coverage requirements." },
            { n: "02", title: "Configure Your Workflows", body: "Document booking rules, pricing procedures, dispatch workflows, system access and escalation protocols." },
            { n: "03", title: "Train Your Operations Team", body: "Prepare agents on your brand, software, service standards and common transportation scenarios." },
            { n: "04", title: "Launch Your Two-Week Pilot", body: "Evaluate communication quality, workflow accuracy and operational performance before expanding coverage." },
          ].map((step) => (
            <div key={step.n} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-2xl font-semibold text-gold-dark">{step.n}</p>
              <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={TRAVEL_SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Discuss Your Two-Week Pilot
          </a>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Ground Transportation Outsourcing FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Discuss your operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your fleet, reservation volumes, operating hours and dispatch requirements. We&rsquo;ll scope the right arrangement.
            </p>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-md bg-gold-dark px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week pilot available · ✓ Flexible coverage · ✓ Month-to-month service</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Tours &amp; Activities</a>
                <a href="/travel/services/travel-agencies" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Travel Agencies &amp; Air Ticketing</a>
                <a href="/travel/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Travel Staffing</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Let&rsquo;s Keep Your Business Moving</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            More Bookings. Smoother Trips. Around-the-Clock Support.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Discover how Guest Squad can support your reservations, dispatch and passenger operations without the overhead of building another team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
            >
              Explore a Two-Week Pilot
            </a>
          </div>
          <p className="mt-4 text-xs text-paper/40">Your brand. Your systems. Your operations.</p>
        </div>
      </section>
    </>
  );
}
