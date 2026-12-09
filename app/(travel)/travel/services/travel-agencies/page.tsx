import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/travel-agencies";

export const metadata: Metadata = buildMetadata({
  title: "Travel Agency Outsourcing & Air Ticketing | Guest Squad",
  description:
    "24/7 travel agency outsourcing, reservations, air ticketing support, traveler assistance and back-office operations. Managed teams and dedicated staffing.",
  path: PATH,
  noindex: true,
});

const FAQS = [
  {
    q: "What types of travel agencies do you support?",
    a: "We support independent travel agencies, online travel agencies, travel management companies, luxury travel advisors, air ticketing agencies and holiday package providers.",
  },
  {
    q: "Can you handle new reservations and travel sales inquiries?",
    a: "Yes. Our teams can handle incoming inquiries, qualify prospective customers, prepare approved quotations, process reservations and follow up on booking opportunities according to your agency's procedures.",
  },
  {
    q: "Do you provide air ticketing support?",
    a: "Yes. Air ticketing support can include flight searches, fare inquiries, reservation administration and authorized ticket servicing workflows. Specialist activities are subject to qualified personnel, system access and your agency's operating procedures.",
  },
  {
    q: "Can your agents work with Amadeus, Sabre or Travelport?",
    a: "GDS-based workflows can be supported through appropriately qualified personnel, subject to your requirements, authorized system access and onboarding. We assess the required expertise during the discovery process.",
  },
  {
    q: "Do you provide after-hours travel agency support?",
    a: "Yes. Guest Squad offers after-hours, overnight, weekend, holiday, overflow and full 24/7 coverage, depending on your operational requirements.",
  },
  {
    q: "Can you assist travelers during flight disruptions?",
    a: "Yes. Our teams can communicate updates, assist with permitted booking changes, coordinate with relevant suppliers and escalate situations requiring specialist or managerial approval.",
  },
  {
    q: "Can you support corporate travel accounts?",
    a: "Yes. We can assist with corporate travel reservations, traveler communication, itinerary changes and account-specific workflows according to approved travel policies and procedures.",
  },
  {
    q: "Can you handle travel agency back-office operations?",
    a: "Yes. Our teams can support booking administration, supplier confirmations, customer record updates, documentation, reservation quality checks and refund request administration.",
  },
  {
    q: "Can we hire a dedicated remote travel consultant?",
    a: "Yes. We offer dedicated remote staffing for travel reservations, customer support, back-office administration and specialist ticketing roles, subject to recruitment and qualification requirements.",
  },
  {
    q: "How much does travel agency outsourcing cost?",
    a: "Pricing depends on operating hours, inquiry and reservation volumes, workflow complexity, specialist staffing requirements and whether you require shared or dedicated agents.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. A two-week pilot can be arranged to evaluate workflows, communication quality, operational accuracy and coverage requirements before proceeding with a broader engagement.",
  },
];

const SCENARIOS = [
  { title: "Flight Disruptions & Missed Connections", body: "Assist travelers, communicate updates and coordinate approved alternatives or escalations." },
  { title: "After-Hours Booking Inquiries", body: "Capture new travel opportunities outside your consultants' working hours." },
  { title: "Last-Minute Itinerary Amendments", body: "Process permitted booking changes and coordinate supplier updates." },
  { title: "Peak Booking Season Overflow", body: "Provide additional operational capacity when your consultants are handling high inquiry volumes." },
  { title: "Travelers Across Different Time Zones", body: "Maintain consistent communication when travelers require assistance overseas." },
  { title: "Pending Confirmations & Documents", body: "Follow up on suppliers, booking records and outstanding travel documentation." },
];


export default function TravelAgenciesPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-travel-agencies" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Travel Agency Outsourcing & Air Ticketing Support",
            description:
              "24/7 outsourced reservations, air ticketing assistance, traveler support and back-office operations for travel agencies, online travel agencies and travel management companies.",
            path: PATH,
            audienceTypes: ["Travel agencies", "Online travel agencies", "Travel management companies", "Luxury travel advisors", "Air ticketing agencies"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Travel Agencies & Air Ticketing", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: "Travel Agencies & Air Ticketing", path: PATH }]} />

      {/* Hero */}
      <section className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Travel Agency &amp; Air Ticketing Operations
            </p>
            <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
              Travel Agency Outsourcing &amp; 24/7 Reservations Support
            </h1>
            <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
              More bookings. Happier travelers. Less operational overhead.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
              Guest Squad provides outsourced reservations, air ticketing assistance, traveler support and back-office operations for travel agencies, online travel agencies and travel management companies.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/55">
              Our teams work under your brand and within your existing systems, helping you capture more bookings and support travelers around the clock.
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
              src="/images/travel/ta-hero.jpg"
              alt="Premium travel agency environment with professional consultants"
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
              <p className="text-xs text-ink-soft">Human-led reservations &amp; traveler support</p>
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
              src="/images/travel/ta-intro.jpg"
              alt="Travel reservations consultant at work in a premium agency"
              width={700}
              height={420}
              className="h-[420px] w-full object-cover rounded-xl"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">You Design the Journey. We Support the Operations.</p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Let Your Travel Consultants Focus on Selling Travel
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              From new booking inquiries and flight changes to supplier confirmations and travelers requiring assistance overseas, travel agencies face operational demands around the clock.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad provides trained remote teams that work within your existing systems, representing your agency and supporting customers throughout their journey. Whether you need after-hours assistance, additional capacity during peak booking seasons or a fully managed travel operations desk, we help you scale without the overhead of building another internal team.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Capture more travel booking opportunities",
                "Reduce administrative workloads",
                "Support travelers across different time zones",
                "Scale operational capacity without expanding internal payroll",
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
          title="Supporting Every Stage of the Travel Journey"
          description="From the initial travel inquiry to post-trip assistance, our remote operations teams support your reservations, customer communication and administrative workflows, allowing your travel consultants to focus on growing your business."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "/images/travel/ta-reservations.jpg", alt: "Travel reservations and sales consultant", title: "Reservations & Travel Sales", body: "Turn incoming travel inquiries into booking opportunities. Our teams assist with lead qualification, approved quotations, availability checks, holiday package reservations and sales follow-ups." },
            { img: "/images/travel/ta-air-ticketing.jpg", alt: "Air ticketing operations professional", title: "Air Ticketing & Flight Reservations", body: "Support flight searches, availability checks, fare inquiries, reservation administration and ticket servicing workflows according to your agency's approved procedures." },
            { img: "/images/travel/ta-itinerary.jpg", alt: "Travel itinerary planning and booking management", title: "Itinerary & Booking Management", body: "Assist with reservation confirmations, itinerary updates, hotel bookings, activity amendments and cancellations, keeping travel arrangements accurate and customers informed." },
            { img: "/images/travel/ta-traveler.jpg", alt: "Traveler at airport departures board with phone", title: "24/7 Traveler Support", body: "Provide responsive traveler assistance before departure, throughout the journey and after returning. Handle inquiries, travel disruptions and urgent escalations according to your agency's procedures. Phone, email, live chat and WhatsApp support under your agency's brand." },
            { img: "/images/travel/ta-corporate.jpg", alt: "Corporate business traveler in premium lounge", title: "Corporate Travel Support", body: "Support travel management companies and corporate travel accounts with policy-based reservations, recurring travel requests, itinerary changes and account-specific operational requirements." },
            { img: "/images/travel/ta-back-office.jpg", alt: "Travel back-office operations team", title: "Travel Back-Office Operations", body: "Reduce administrative pressure on your travel consultants by outsourcing booking administration, supplier confirmations, customer records, documentation and post-booking workflows." },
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
          eyebrow="Built for Your Travel Business"
          title="Specialized Support for Every Travel Business Model"
          description="Our services are tailored to the requirements of independent travel agencies, online travel businesses, corporate travel providers and specialist travel companies."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { img: "/images/travel/ta-independent-agency.jpg", alt: "Independent travel agency consultant with client", title: "Independent Travel Agencies", body: "Reservation assistance, customer inquiries, sales follow-ups and after-hours traveler support." },
            { img: "/images/travel/ta-ota.jpg", alt: "Online travel booking platform and digital travel business", title: "Online Travel Agencies (OTAs)", body: "Scalable customer support, booking administration and post-booking assistance for digital travel businesses." },
            { img: "/images/travel/ta-tmc.jpg", alt: "Corporate travelers at modern airport terminal", title: "Travel Management Companies (TMCs)", body: "Corporate reservations, traveler assistance and account-specific operational support." },
            { img: "/images/travel/ta-luxury.jpg", alt: "Luxury travel advisor consulting premium clients", title: "Luxury Travel Advisors", body: "White-label client communication, personalized itinerary assistance and concierge support for high-value travelers." },
            { img: "/images/travel/ta-fare-matrix.jpg", alt: "Air ticketing agency with GDS fare matrix screen", title: "Air Ticketing Agencies & Consolidators", body: "Flight reservation assistance, booking administration and authorized ticket servicing workflows." },
            { img: "/images/travel/ta-holiday-package.jpg", alt: "Holiday package consultation and vacation planning", title: "Holiday & Package Travel Companies", body: "Holiday package inquiries, quotation follow-ups, reservations and supplier coordination." },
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
        <p className="mt-8 text-sm text-ink-soft">
          Managing destination logistics, local suppliers or group arrivals?{" "}
          <a href="/travel/services/destination-management" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            Explore our Destination Management Operations services.
          </a>
        </p>
      </Section>

      {/* Operational scenarios */}
      <Section surface>
        <SectionHeading
          eyebrow="When Your Travelers Need You Most"
          title="Travel Doesn't Stop When Your Office Closes"
          description="Travelers require assistance across different time zones, while booking inquiries and operational changes can occur at any hour. Guest Squad helps your agency maintain reliable coverage whenever additional support is needed."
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
            <h2 className="text-3xl font-medium leading-tight text-paper">We Work Within Your Travel Technology Ecosystem</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              There is no need to replace your existing reservation systems, travel management platforms or communication tools. Our teams are onboarded to your workflows, systems and operational requirements.
            </p>
            <p className="mt-6 text-xs text-paper/35">
              Platform support is subject to system access, workflow requirements, agent qualifications and onboarding. Specialist GDS and ticketing workflows require appropriately trained personnel.
            </p>
          </div>
          <div className="border-l border-line/30 py-14 pl-10">
            <div className="flex flex-col gap-6">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Global Distribution Systems (GDS)</p>
                <div className="grid grid-cols-3 gap-3">
                  {["Amadeus", "Sabre", "Travelport"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80">
                      {p}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">Travel Management & Itinerary Platforms</p>
                <div className="grid grid-cols-3 gap-3">
                  {["TravelJoy", "Travefy", "TravelWorks", "Traveltek", "SAP Concur", "Custom Platforms"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80 text-center leading-tight">
                      {p}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/50">CRM & Communication Tools</p>
                <div className="grid grid-cols-3 gap-3">
                  {["HubSpot", "Salesforce", "Zendesk", "WhatsApp", "Email", "Telephone"].map((p) => (
                    <div key={p} className="flex h-12 items-center justify-center rounded-lg border border-line/30 bg-paper/5 px-3 text-sm font-medium text-paper/80">
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery models */}
      <Section surface>
        <SectionHeading
          eyebrow="Flexible Travel Outsourcing"
          title="The Right Team for Your Travel Operation"
          description="Choose a fully managed travel operations service or dedicated remote professionals, depending on your business requirements, operating model and expected workloads."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Fully Managed Operations",
              body: "An outsourced travel operations desk managed by Guest Squad, with staffing, supervision, quality assurance and service coverage aligned to your business requirements.",
              bullets: [
                "Shared or dedicated operations agents",
                "Reservation and traveler support",
                "Operational supervision",
                "Quality assurance and reporting",
                "Customized procedures and escalation workflows",
                "Flexible coverage arrangements",
              ],
              link: TRAVEL_SITE.calendlyUrl,
              cta: "Discuss Managed Operations",
            },
            {
              title: "Dedicated Remote Staffing",
              body: "Specialized remote travel professionals working as an extension of your existing team, recruited and onboarded according to your requirements.",
              bullets: [
                "Travel reservation agents",
                "Qualified air ticketing specialists",
                "Travel consultants",
                "Traveler support agents",
                "Back-office coordinators",
                "Corporate travel support agents",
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
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { name: "After-Hours Coverage", body: "Extend traveler assistance and reservation support into evenings, overnight hours, weekends and holidays." },
            { name: "Overflow Support", body: "Add operational capacity during peak booking seasons, promotional campaigns and periods of increased demand." },
            { name: "24/7 Operations", body: "Maintain continuous reservations, traveler communication and operational assistance across different time zones." },
          ].map((opt) => (
            <div key={opt.name} className="rounded-xl border border-line bg-paper p-5 text-center">
              <p className="text-sm font-semibold text-gold-dark">{opt.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Onboarding */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="From Discovery to Live Operations"
          description="Our structured onboarding process ensures our teams understand your travel products, systems, service standards and operational procedures before going live."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", title: "Understand Your Travel Business", body: "Review your travel products, markets, customer segments, reservation volumes, operating hours and service requirements." },
            { n: "02", title: "Configure Your Workflows", body: "Document booking rules, supplier procedures, system access, sales processes, ticketing permissions and escalation requirements." },
            { n: "03", title: "Train Your Operations Team", body: "Prepare agents on your brand, travel products, destination portfolio, reservation systems and customer service standards." },
            { n: "04", title: "Launch Your Two-Week Pilot", body: "Evaluate communication quality, booking accuracy, workflow performance and service coverage before expanding the engagement." },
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
            <h2 className="text-2xl font-medium text-ink">Travel Agency Outsourcing FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Discuss your operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your travel products, reservation volumes, operating hours and coverage requirements. We&rsquo;ll scope the right arrangement.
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
                <a href="/travel/services/airline-operations" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Airline Operations</a>
                <a href="/travel/services/destination-management" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Destination Management</a>
                <a href="/travel/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Travel Staffing</a>
                <a href="/travel/services/tours-activities" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Tours &amp; Activities</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Your Travel Operations. Always Covered.</p>
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Focus on Selling Travel. We&rsquo;ll Support the Journey.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Scale your reservations, traveler support and back-office operations with a flexible team that works under your brand and within your existing systems.
          </p>
          <p className="mt-2 text-xs text-paper/35">Your brand. Your systems. Your operations.</p>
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
        </div>
      </section>
    </>
  );
}
