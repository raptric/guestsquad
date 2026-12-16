import type { Metadata } from "next";
import Image from "next/image";
import { FileText, Users, Shield, BarChart2 } from "lucide-react";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema } from "@/lib/seo";
import { TravelDiscoveryCta } from "@/components/site/travel-discovery-cta";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { SITE } from "@/lib/site-data";

const PATH = "/travel/services/rail-operations";

export const metadata: Metadata = buildMetadata({
  title: "Rail Customer Service & Reservations Outsourcing | Guest Squad",
  description:
    "Outsource rail reservations, passenger support, group sales and booking administration. Flexible managed operations and dedicated remote staffing for rail businesses.",
  path: PATH,
  noindex: true,
  ogImage: `${SITE.url}/images/travel/rail-hero.webp`,
  ogImageAlt: "Guest Squad rail reservations and passenger support outsourcing services.",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE.url}${PATH}#service`,
  name: "Rail Customer Service & Reservations Outsourcing",
  serviceType: "Rail Customer Service and Reservations Outsourcing",
  category: "Travel & Tourism Business Process Outsourcing",
  description:
    "Managed rail reservations, passenger communications, group sales administration, authorized booking support and dedicated remote staffing for rail and passenger transport businesses.",
  url: `${SITE.url}${PATH}`,
  provider: { "@id": `${SITE.url}/#organization` },
  brand: { "@id": `${SITE.url}/#organization` },
  audience: [
    { "@type": "BusinessAudience", audienceType: "Rail operators" },
    { "@type": "BusinessAudience", audienceType: "Luxury rail operators" },
    { "@type": "BusinessAudience", audienceType: "Scenic rail businesses" },
    { "@type": "BusinessAudience", audienceType: "Rail tour operators" },
    { "@type": "BusinessAudience", audienceType: "Heritage railways" },
    { "@type": "BusinessAudience", audienceType: "Rail ticketing platforms" },
    { "@type": "BusinessAudience", audienceType: "Passenger rail operators" },
    { "@type": "BusinessAudience", audienceType: "Rail travel agencies" },
    { "@type": "BusinessAudience", audienceType: "Multimodal travel businesses" },
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    name: "Get an Outsourcing Quote",
    serviceUrl: `${SITE.url}/travel/contact`,
  },
  mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE.url}${PATH}#webpage`,
  url: `${SITE.url}${PATH}`,
  name: "Rail Customer Service & Reservations Outsourcing | Guest Squad",
  description:
    "Outsource rail reservations, passenger support, group sales and booking administration. Flexible managed operations and dedicated remote staffing for rail businesses.",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}${PATH}#service` },
  dateModified: "2026-12-16",
};

const FAQS = [
  {
    q: "What is rail customer service outsourcing?",
    a: "Rail customer service outsourcing involves engaging an external service provider to support agreed passenger communications, reservation inquiries, customer service cases and administrative workflows. Guest Squad provides managed operations and dedicated remote staffing for defined rail business requirements.",
  },
  {
    q: "What types of rail businesses does Guest Squad support?",
    a: "Our proposed rail service models are designed for luxury and scenic rail operators, rail tour companies, ticketing platforms, heritage railways, passenger rail businesses and rail-focused travel agencies. Each engagement is assessed according to its operational requirements.",
  },
  {
    q: "Can Guest Squad handle rail reservations?",
    a: "Guest Squad can support agreed reservation inquiries, booking administration, availability inquiries and customer communications through authorized systems and documented client procedures.",
  },
  {
    q: "Can you provide a dedicated rail passenger contact center?",
    a: "Managed passenger contact center arrangements can be configured around agreed communication channels, service hours, customer volumes and operational responsibilities.",
  },
  {
    q: "Can you provide after-hours or 24/7 rail customer support?",
    a: "Business-hours, after-hours, weekend and 24/7 coverage options can be assessed according to staffing requirements, expected contact volumes and contracted service responsibilities.",
  },
  {
    q: "Can you support luxury and scenic rail reservations?",
    a: "Guest Squad can support defined luxury and scenic rail workflows, including journey inquiries, reservation administration, group sales assistance and pre-departure customer communications.",
  },
  {
    q: "Can you support rail tour operators and group bookings?",
    a: "Yes. Agreed workflows may include rail holiday inquiries, group reservation administration, quotation assistance, sales follow-ups and travel-related customer communications.",
  },
  {
    q: "Can Guest Squad issue or amend train tickets?",
    a: "Ticket issuance, amendments and other specialist ticketing activities are subject to client authorization, appropriate personnel qualifications, system permissions and applicable regulatory or platform requirements.",
  },
  {
    q: "Can you support rail delays and cancellations?",
    a: "Guest Squad can support approved passenger communications, disruption-related customer inquiries, case intake and administrative workflows. Railway operational decisions remain with the responsible operator and authorized personnel.",
  },
  {
    q: "Can you process passenger refunds and delay compensation requests?",
    a: "Guest Squad can support approved request intake, case documentation and administrative processing. Financial approvals, compensation decisions and specialist transactions remain subject to agreed authorization limits.",
  },
  {
    q: "Can you handle lost property and passenger complaints?",
    a: "Agreed services may include lost property case intake, complaint documentation, customer correspondence and escalation to designated client personnel.",
  },
  {
    q: "Can you assist passengers requiring additional travel support?",
    a: "Guest Squad may support approved passenger assistance request workflows where appropriate procedures, personnel training and data handling arrangements are established. Specialist assistance delivery remains the responsibility of the relevant travel operator.",
  },
  {
    q: "Can Guest Squad work with our existing rail reservation systems?",
    a: "We assess your existing technology environment and determine whether agreed workflows can be performed through authorized system access and appropriate training. Support is subject to technical and contractual requirements.",
  },
  {
    q: "Do we need to replace our existing rail customer service team?",
    a: "No. Guest Squad's service models can be configured to extend existing teams through defined shared, dedicated, after-hours or overflow arrangements.",
  },
  {
    q: "What is the difference between managed services and dedicated staffing?",
    a: "Managed services provide agreed operational workflows with defined service management responsibilities. Dedicated staffing assigns personnel to agreed customer, commercial or administrative responsibilities during contracted working hours.",
  },
  {
    q: "How much does rail operations outsourcing cost?",
    a: "Pricing depends on the required service scope, coverage hours, contact volumes, personnel requirements, system environment and operational responsibilities. Guest Squad prepares quotations based on the assessed engagement.",
  },
  {
    q: "Can we begin with a limited pilot?",
    a: "A controlled pilot may be available for suitable engagements. The scope, duration, costs and evaluation criteria are agreed before deployment.",
  },
  {
    q: "Does Guest Squad manage train operations or safety-critical railway activities?",
    a: "No. Guest Squad provides customer-facing, commercial and administrative outsourcing. Train control, signalling, railway safety decisions and regulated operational activities remain the responsibility of the authorized railway operator and relevant personnel.",
  },
];

const SEGMENTS = [
  {
    heading: "Luxury & Scenic Rail Operators",
    body: "Support premium rail reservation inquiries, journey information, quotation follow-ups, booking administration and pre-departure passenger communications.",
    image: "/images/travel/rail-luxury-scenic.webp",
    alt: "Panoramic scenic rail car interior with mountain autumn views through floor-to-ceiling windows",
  },
  {
    heading: "Rail Tour Operators",
    body: "Extend rail holiday reservations, itinerary assistance, group travel administration and customer service capacity during seasonal booking periods.",
    image: "/images/travel/rail-tour-operators.webp",
    alt: "Rail tour planning workspace with route map on laptop and train station view",
  },
  {
    heading: "Rail Ticketing Platforms",
    body: "Support authorized ticket booking administration, customer inquiries, amendment requests, refund case intake and multichannel customer communications.",
    image: "/images/travel/rail-ticketing.webp",
    alt: "Passenger at busy station platform viewing train booking confirmation on smartphone",
  },
  {
    heading: "Heritage & Tourist Railways",
    body: "Provide flexible booking and visitor support for scheduled excursions, special events, seasonal services and group reservations.",
    image: "/images/travel/rail-heritage.webp",
    alt: "Classic steam locomotive at heritage railway station platform",
  },
  {
    heading: "Private & Regional Passenger Rail",
    body: "Extend passenger contact handling, journey information, reservation support, after-hours communications and authorized disruption-related workflows.",
    image: "/images/travel/rail-private-regional.webp",
    alt: "Passengers waiting at regional rail station platform with blue passenger train arriving",
  },
  {
    heading: "Rail Travel Agencies & Multimodal Travel Businesses",
    body: "Support rail-focused travel agencies, travel management companies and businesses coordinating rail with other travel services.",
    image: "/images/travel/rail-travel-agencies.webp",
    alt: "Travellers with luggage at airport-connected rail platform representing multimodal travel",
  },
];

const SERVICES = [
  {
    id: "reservations",
    heading: "Rail Reservations & Booking Administration",
    intro: "Support reservation inquiries and agreed booking administration workflows across rail journeys, scheduled passenger services and travel packages.",
    items: [
      "Reservation inquiry handling",
      "Journey and itinerary information",
      "Availability inquiries through approved systems",
      "Booking confirmations",
      "Seat reservation assistance",
      "Authorized booking amendments",
      "Rail pass and fare information",
      "Pre-departure customer communications",
    ],
    note: null,
  },
  {
    id: "contact-center",
    heading: "Rail Passenger Contact Center & Customer Support",
    intro: "Extend customer communications across approved telephone, email, live chat and messaging channels.",
    items: [
      "General passenger inquiries",
      "Journey information",
      "Customer service case handling",
      "After-hours passenger communications",
      "Callback management",
      "Customer correspondence",
      "Lost property case intake",
      "Customer complaints administration",
    ],
    note: null,
  },
  {
    id: "group-sales",
    heading: "Rail Sales & Group Booking Support",
    intro: "Support your internal commercial team with lead handling and structured reservation follow-up.",
    items: [
      "Rail journey sales inquiries",
      "Luxury and scenic rail inquiries",
      "Group booking qualification",
      "Quotation preparation assistance",
      "Corporate and travel trade inquiries",
      "Reservation follow-ups",
      "Approved package and upgrade communications",
      "CRM updates and sales administration",
    ],
    note: "All pricing, availability and commercial commitments must follow client-approved policies.",
  },
  {
    id: "ticketing",
    heading: "Rail Ticketing & Authorized Booking Support",
    intro: "Provide trained personnel for agreed reservation and ticketing administration responsibilities.",
    items: [
      "Fare and ticket condition inquiries",
      "Booking record updates",
      "Ticket amendment administration",
      "Cancellation request handling",
      "Refund request intake",
      "Reservation reconciliation assistance",
      "Escalation to authorized ticketing personnel",
      "Approved ticketing workflows",
    ],
    note: "Specialist ticket issuance, exchanges, financial transactions and refund approvals are subject to appropriate training, permissions and authorization.",
  },
  {
    id: "disruption",
    heading: "Passenger Disruption & Escalation Support",
    intro: "Extend passenger communications and administrative capacity during delays, cancellations and other operational disruptions.",
    items: [
      "Communicating approved service updates",
      "Passenger notification support",
      "Missed connection case intake",
      "Alternative journey information",
      "Rebooking request administration",
      "Delay compensation case intake",
      "Escalation to designated client personnel",
      "Seasonal and disruption-related contact overflow",
    ],
    note: "Guest Squad does not make railway operational control or safety-critical decisions.",
  },
  {
    id: "back-office",
    heading: "Rail Back-Office & Travel Administration",
    intro: "Support recurring administrative workflows that consume internal operational capacity.",
    items: [
      "Reservation record administration",
      "Customer case documentation",
      "Group booking records",
      "Travel itinerary administration",
      "CRM data updates",
      "Approved supplier correspondence",
      "Refund and compensation case administration",
      "Operational reporting",
    ],
    note: "All services remain within the agreed operational scope.",
  },
];

const JOURNEY_STAGES = [
  {
    heading: "Inquiry & Journey Planning",
    body: "Handle approved journey inquiries, itinerary information, sales qualification and group booking requests.",
  },
  {
    heading: "Reservation & Ticketing",
    body: "Support reservation administration, booking confirmations and authorized ticketing-related workflows.",
  },
  {
    heading: "Pre-Departure Assistance",
    body: "Communicate approved departure information, meeting-point instructions, service conditions and passenger requirements.",
  },
  {
    heading: "Travel & Disruption Communications",
    body: "Provide approved service updates, passenger communications, case intake and escalation during travel disruptions.",
  },
  {
    heading: "Post-Travel Customer Support",
    body: "Handle customer feedback, complaints administration, lost property requests, refund case intake and follow-up correspondence.",
  },
];

const COVERAGE_SCENARIOS = [
  "Seasonal rail holiday booking periods",
  "Evening and overnight passenger inquiries",
  "Weekend and public holiday coverage",
  "Promotional campaigns and group sales peaks",
  "Delay and cancellation-related contact volumes",
  "Customer service backlog administration",
];

const TECH_CATEGORIES = [
  {
    heading: "Rail Reservation & Distribution Platforms",
    body: "Client-approved rail booking systems, reservation management platforms and distribution tools.",
  },
  {
    heading: "Rail Ticketing & Multimodal Platforms",
    body: "Authorized rail ticketing, itinerary and multimodal travel technology environments.",
  },
  {
    heading: "Tour & Travel Booking Systems",
    body: "Reservation and travel administration platforms used by rail tourism businesses and travel agencies.",
  },
  {
    heading: "CRM & Customer Service Systems",
    body: "Customer relationship management, helpdesk and case management systems, including platforms such as Salesforce, HubSpot and Zendesk, where applicable.",
  },
  {
    heading: "Communication Channels",
    body: "Telephone, email, live chat and approved messaging platforms.",
  },
  {
    heading: "Passenger Information & Reporting",
    body: "Client-authorized passenger information tools, customer case reporting and operational dashboards.",
  },
];

const GOVERNANCE_CARDS = [
  {
    icon: FileText,
    heading: "Client-Specific Knowledge Base",
    body: "Organize approved service information, journey details, fare conditions, booking rules, customer policies and operational instructions.",
  },
  {
    icon: Shield,
    heading: "Standard Operating Procedures",
    body: "Define how reservation inquiries, customer cases, administrative tasks and escalation requests should be handled.",
  },
  {
    icon: Users,
    heading: "Personnel Training & Authorization",
    body: "Prepare personnel for agreed workflows, customer communication standards, system permissions and authorization boundaries.",
  },
  {
    icon: BarChart2,
    heading: "Supervision & Quality Assurance",
    body: "Establish appropriate supervision, service review and quality assurance arrangements based on the contracted delivery model.",
  },
  {
    icon: Shield,
    heading: "Information Handling & Access Controls",
    body: "Use approved systems and agreed information handling procedures aligned with contractual responsibilities.",
  },
  {
    icon: BarChart2,
    heading: "Operational Reporting & Improvement",
    body: "Review agreed performance indicators, service volumes, recurring customer issues and workflow improvement opportunities.",
  },
];

const ONBOARDING_STEPS = [
  {
    num: "1",
    heading: "Discovery & Coverage Assessment",
    body: "Review your rail business, customer volumes, service requirements, operating hours and current technology environment.",
  },
  {
    num: "2",
    heading: "Knowledge Base & Service Design",
    body: "Document agreed workflows, service policies, reservation procedures and escalation responsibilities.",
  },
  {
    num: "3",
    heading: "Personnel Preparation & System Access",
    body: "Establish personnel requirements, workflow training and approved technology access.",
  },
  {
    num: "4",
    heading: "Pilot or Controlled Deployment",
    body: "Where appropriate, begin with a defined service scope, agreed evaluation criteria and controlled operating responsibilities.",
  },
  {
    num: "5",
    heading: "Managed Delivery & Ongoing Improvement",
    body: "Expand into the agreed operating model following review of service performance, operational requirements and client feedback.",
  },
];

export default function RailOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-rail-operations" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceJsonLd,
          webPageJsonLd,
          breadcrumbSchema([
            { name: "Home", path: "/", noLink: true },
            { name: "Travel", path: "/travel" },
            { name: "Rail & Passenger Transport", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/", noLink: true },
          { name: "Travel", path: "/travel" },
          { name: "Rail & Passenger Transport", path: PATH },
        ]}
      />

      {/* Section 1 — Hero */}
      <section id="rail-hero" className="border-b border-line bg-ink">
        <div className="grid lg:grid-cols-2 lg:min-h-[520px]">
          <div className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-24 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Rail &amp; Passenger Transport
            </p>
            <h1 className="text-4xl font-bold leading-tight text-paper md:text-5xl lg:text-6xl">
              Rail Customer Service &amp; Reservations Outsourcing
            </h1>
            <p className="mt-4 text-xl font-medium text-gold-dark/80 md:text-2xl">
              More booking opportunities. Reliable passenger support. Greater operational capacity.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/70">
              Extend your rail reservations, passenger communications and commercial operations with Guest Squad. We provide managed customer support, booking administration, group sales assistance and dedicated remote staffing for rail operators, rail tourism businesses and ticketing companies.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-paper/55">
              From seasonal reservation demand to after-hours passenger inquiries, our flexible delivery models support your existing team, systems and operating procedures.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TravelDiscoveryCta
                service="rail-operations"
                label="Get an Outsourcing Quote"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                ctaLocation="hero-primary"
              />
              <TravelDiscoveryCta
                service="rail-operations"
                label="Book a Discovery Call"
                className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-6 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
                ctaLocation="hero-secondary"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              {["Flexible coverage arrangements", "Managed and dedicated teams", "Client-authorized workflows"].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-1 w-1 rounded-full bg-gold-dark" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="/images/travel/rail-hero.webp"
              alt="Modern passenger rail service representing rail reservations and passenger operations"
              fill
              sizes="50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-ink/20" />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-line bg-surface">
        <div className="container grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {[
            { label: "Flexible Coverage", sub: "Business hours, after-hours and 24/7 options" },
            { label: "Managed Operations", sub: "Defined workflows and operational accountability" },
            { label: "Dedicated Staffing", sub: "Personnel aligned with agreed business requirements" },
            { label: "Existing Systems", sub: "Support through authorized access to client platforms" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <p className="text-sm font-semibold text-ink">{item.label}</p>
              <p className="text-xs leading-relaxed text-ink-muted">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2 — Commercial Introduction */}
      <section id="rail-outsourcing-introduction" className="border-t border-line py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[45fr_55fr] lg:gap-16">

            {/* Left column */}
            <div className="flex flex-col justify-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Your Extended Operations Team
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Scale Your Rail Reservations &amp; Passenger Operations
              </h2>
              <div className="mt-5 space-y-3 text-base leading-relaxed text-ink-soft">
                <p>
                  Rail businesses need reliable reservation coverage, responsive passenger communications and efficient back-office operations, particularly during seasonal booking peaks and service disruptions.
                </p>
                <p>
                  Guest Squad provides managed rail outsourcing and dedicated remote staffing to extend your operational capacity without requiring every additional workflow to be managed internally.
                </p>
                <p>
                  Our teams support agreed reservation, commercial and customer service workflows through your existing systems, operating procedures and escalation arrangements.
                </p>
              </div>
              <a
                href="#rail-outsourcing-services"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark underline-offset-4 hover:underline"
              >
                Explore our rail services
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Right column — 2×2 outcome cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  heading: "Capture More Booking Opportunities",
                  body: "Support reservation inquiries, group bookings, quotations and structured sales follow-ups.",
                },
                {
                  heading: "Extend Passenger Coverage",
                  body: "Provide flexible after-hours, seasonal and overflow support across approved communication channels.",
                },
                {
                  heading: "Scale Without Additional Internal Hiring",
                  body: "Extend your existing operations through managed services and dedicated remote staffing.",
                },
                {
                  heading: "Reduce Administrative Workload",
                  body: "Delegate agreed booking administration, customer cases, reservation records and recurring back-office tasks.",
                },
              ].map((card) => (
                <div key={card.heading} className="rounded-xl border border-line bg-surface p-6">
                  <span className="mb-3 block h-1.5 w-6 rounded-full bg-gold-dark" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-ink">{card.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Section 3 — Customer Segments */}
      <section id="rail-industries" className="border-t border-line bg-surface py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Rail &amp; Passenger Transport Businesses We Support
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Different rail businesses require different reservation, sales and passenger support workflows. Our delivery models can be configured around the nature of your operation, customer requirements and existing systems.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.map((seg) => (
              <div key={seg.heading} className="overflow-hidden rounded-xl border border-line bg-paper">
                <div className="relative h-44 w-full">
                  <Image src={seg.image} alt={seg.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-semibold text-ink">{seg.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{seg.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Core Services */}
      <section id="rail-outsourcing-services" className="border-t border-line py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Rail Customer Service, Reservations &amp; Commercial Operations
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Guest Squad supports defined rail customer operations through managed workflows and dedicated staffing. Services are configured according to your operating procedures, system permissions and commercial requirements.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <article key={svc.id} id={svc.id} className="rounded-xl border border-line bg-surface p-7">
                <h3 className="text-lg font-semibold text-ink">{svc.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{svc.intro}</p>
                <ul className="mt-4 space-y-1.5">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-dark" />
                      {item}
                    </li>
                  ))}
                </ul>
                {svc.note && (
                  <p className="mt-4 text-xs leading-relaxed text-ink-muted">{svc.note}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Mid-Page CTA */}
      <section id="rail-coverage-cta" className="border-t border-line bg-ink py-16 md:py-20">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-paper md:text-4xl">
            Need More Reservation &amp; Passenger Support Coverage?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-paper/70">
            Extend your existing rail operations without immediately expanding your internal team. Guest Squad offers flexible managed support and dedicated staffing for defined reservations, sales and passenger communication workflows.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="rail-operations"
              label="Get a Coverage Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="mid-page-primary"
            />
            <TravelDiscoveryCta
              service="rail-operations"
              label="Discuss Your Requirements"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-7 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="mid-page-secondary"
            />
          </div>
        </div>
      </section>

      {/* Section 6 — Traveler Journey */}
      <section id="rail-operational-scenarios" className="border-t border-line py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Rail Passenger Support Across the Traveler Journey
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Passenger operations extend beyond the initial reservation. Guest Squad can support agreed customer-facing and administrative workflows across different stages of the traveler journey.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY_STAGES.map((stage, i) => (
              <div key={stage.heading} className="relative rounded-xl border border-line bg-surface p-6">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-dark/10 text-sm font-bold text-gold-dark">
                  {i + 1}
                </span>
                <h3 className="text-sm font-semibold text-ink">{stage.heading}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{stage.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Guest Squad supports customer-facing workflows while your business retains responsibility for rail operations, service delivery, safety and regulated decisions.
          </p>
        </div>
      </section>

      {/* Section 7 — Flexible Coverage */}
      <section id="rail-flexible-coverage" className="border-t border-line bg-surface py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Flexible Rail Support for Seasonal Demand &amp; Service Disruptions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Rail businesses may experience significant changes in reservation demand and passenger contact volumes. Seasonal journeys, promotional campaigns, special events and service disruptions can increase the workload placed on existing customer teams.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad can provide additional operational capacity through agreed shared or dedicated coverage arrangements.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COVERAGE_SCENARIOS.map((scenario) => (
              <div key={scenario} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-5">
                <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold-dark" />
                <p className="text-sm font-medium text-ink">{scenario}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Additional coverage is configured around your expected volumes, operating hours, agreed workflows and available personnel. Extended coverage does not independently transfer responsibility for railway operations or safety-critical activities.
          </p>
        </div>
      </section>

      {/* Section 8 — Rail Technology */}
      <section id="rail-systems" className="border-t border-line py-16 md:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Rail Reservation Systems &amp; Customer Service Technology
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Guest Squad&rsquo;s managed service model is designed to support agreed workflows through your existing technology environment, subject to system assessment, access permissions and appropriate personnel training.
              </p>
            </div>
            <div className="relative h-64 overflow-hidden rounded-xl lg:h-72">
              <Image
                src="/images/travel/rail-systems.webp"
                alt="Rail customer service agent with headset working across dual customer service screens"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_CATEGORIES.map((cat) => (
              <div key={cat.heading} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-sm font-semibold text-ink">{cat.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cat.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-ink-muted">
            Platform references are illustrative. Support is subject to technical assessment, authorized system access, personnel qualifications and agreed operating procedures. References to third-party platforms do not imply affiliation, endorsement or certification.
          </p>
        </div>
      </section>

      {/* Section 9 — Delivery Models */}
      <section id="rail-delivery-models" className="border-t border-line bg-surface py-16 md:py-24">
        <div className="container">
          <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Managed Rail Operations &amp; Dedicated Remote Staffing
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Guest Squad supports defined rail customer operations through managed workflows and dedicated staffing. Services are configured according to your operating procedures, system permissions and commercial requirements.
              </p>
            </div>
            <div className="relative h-64 overflow-hidden rounded-xl lg:h-72">
              <Image
                src="/images/travel/rail-managed-operations.webp"
                alt="Rail operations team reviewing performance dashboards and booking data on screens"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-2 grid gap-6 lg:grid-cols-3">
            {/* Offer 1 */}
            <div className="flex flex-col rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">Managed Rail Reservations &amp; Sales Desk</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                A managed service designed to support rail reservation inquiries, group bookings, commercial administration and approved sales follow-up workflows.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Suitable for</p>
              <ul className="mt-2 space-y-1">
                {["Luxury rail operators", "Scenic rail businesses", "Rail tour operators", "Rail holiday specialists"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark" />{item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Service components</p>
              <ul className="mt-2 space-y-1">
                {["Reservation inquiry handling", "Group sales administration", "Quotation follow-ups", "Approved booking workflows", "CRM and reservation record updates", "Operational reporting"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark/50" />{item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TravelDiscoveryCta
                  service="rail-operations"
                  label="Get a Reservations Quote"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                  ctaLocation="offer-reservations"
                />
              </div>
            </div>

            {/* Offer 2 */}
            <div className="flex flex-col rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">Managed Rail Passenger Contact Center</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Extend your passenger communication capacity through agreed contact handling, customer case administration and authorized after-hours or overflow support.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Suitable for</p>
              <ul className="mt-2 space-y-1">
                {["Passenger rail operators", "Rail ticketing platforms", "Heritage railways", "Travel businesses requiring extended coverage"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark" />{item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Service components</p>
              <ul className="mt-2 space-y-1">
                {["Multichannel passenger communications", "After-hours customer support", "Customer service case handling", "Lost property and complaint administration", "Approved disruption communications", "Escalation support"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark/50" />{item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TravelDiscoveryCta
                  service="rail-operations"
                  label="Get a Passenger Support Quote"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                  ctaLocation="offer-passenger-support"
                />
              </div>
            </div>

            {/* Offer 3 */}
            <div className="flex flex-col rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">Dedicated Remote Rail Operations Staffing</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Dedicated personnel assigned to agreed rail reservation, customer support, commercial or back-office responsibilities.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Suitable for</p>
              <ul className="mt-2 space-y-1">
                {["Rail businesses requiring ongoing capacity", "Reservation teams", "Ticketing businesses", "Travel administration departments"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark" />{item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Service components</p>
              <ul className="mt-2 space-y-1">
                {["Dedicated assigned personnel", "Client-specific workflow training", "Defined working hours", "Agreed supervision arrangements", "Authorized technology access", "Performance reporting"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                    <span className="h-1 w-1 rounded-full bg-gold-dark/50" />{item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TravelDiscoveryCta
                  service="rail-operations"
                  label="Discuss Dedicated Staffing"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                  ctaLocation="offer-dedicated-staffing"
                />
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Pricing is configured according to your service requirements, contact volumes, coverage hours, staffing needs, technology environment and operational responsibilities.
          </p>
        </div>
      </section>

      {/* Section 10 — Governance */}
      <section id="rail-operational-accountability" className="border-t border-line py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Managed Rail Operations With Accountability
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Effective outsourced passenger operations require more than additional personnel. Guest Squad&rsquo;s service design incorporates agreed operating procedures, authorization limits and operational reporting.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GOVERNANCE_CARDS.map((card) => (
              <div key={card.heading} className="rounded-xl border border-line bg-surface p-6">
                <card.icon className="mb-3 h-5 w-5 text-gold-dark" />
                <h3 className="text-sm font-semibold text-ink">{card.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 — Onboarding */}
      <section id="rail-onboarding" className="border-t border-line bg-surface py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
            Rail Outsourcing Onboarding &amp; Controlled Deployment
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Guest Squad uses a structured onboarding approach designed to establish service responsibilities, operational procedures and appropriate authorization before expanding outsourced coverage.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ONBOARDING_STEPS.map((step) => (
              <div key={step.num} className="rounded-xl border border-line bg-paper p-6">
                <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-dark/10 text-sm font-bold text-gold-dark">
                  {step.num}
                </span>
                <h3 className="text-sm font-semibold text-ink">{step.heading}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{step.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-soft">
            A limited-scope pilot may be available for suitable engagements. Pilot scope, duration, fees and evaluation criteria are agreed before service commencement.
          </p>
          <div className="mt-6">
            <TravelDiscoveryCta
              service="rail-operations"
              label="Discuss a Rail Outsourcing Pilot"
              className="inline-flex h-10 items-center justify-center rounded-md border border-gold-dark px-6 text-sm font-medium text-gold-dark transition-opacity hover:opacity-80"
              ctaLocation="onboarding-pilot"
            />
          </div>
        </div>
      </section>

      {/* Section 12 — FAQs */}
      <section id="rail-faqs" className="border-t border-line py-16 md:py-24">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink md:text-4xl">
                Rail Outsourcing &amp; Passenger Support FAQs
              </h2>
              <div className="mt-8">
                <FaqAccordion items={FAQS} />
              </div>
            </div>

            {/* FAQ Sidebar */}
            <div className="flex flex-col gap-5">
              <div className="rounded-xl bg-ink p-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Get Started</p>
                <h3 className="text-lg font-medium text-paper">Build Your Rail Operations Team</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">
                  Have specific rail outsourcing requirements? Speak with our team about your operational scope and coverage needs.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <TravelDiscoveryCta
                    service="rail-operations"
                    label="Discuss Your Requirements"
                    className="inline-flex h-9 items-center justify-center rounded-md bg-gold-dark px-4 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                    ctaLocation="faq-sidebar-primary"
                  />
                  <TravelDiscoveryCta
                    service="rail-operations"
                    label="Book a Discovery Call"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-paper/20 px-4 text-sm font-medium text-paper/80 transition-opacity hover:opacity-80"
                    ctaLocation="faq-sidebar-secondary"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-ink">Related Services</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a href="/travel/services/tours-activities" className="text-sm text-gold-dark underline-offset-2 hover:underline">
                      Tour operator reservations and customer support
                    </a>
                  </li>
                  <li>
                    <a href="/travel/services/travel-agencies" className="text-sm text-gold-dark underline-offset-2 hover:underline">
                      Travel agency and booking administration support
                    </a>
                  </li>
                  <li>
                    <a href="/travel/services/ground-transportation" className="text-sm text-gold-dark underline-offset-2 hover:underline">
                      Ground transportation operations support
                    </a>
                  </li>
                  <li>
                    <a href="/travel" className="text-sm text-gold-dark underline-offset-2 hover:underline">
                      Travel and tourism outsourcing services
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13 — Final CTA */}
      <section id="rail-final-cta" className="border-t border-line bg-ink py-16 md:py-20">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-paper md:text-4xl">
            Build Your Outsourced Rail Operations Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-paper/70">
            Whether you need additional reservation coverage, passenger contact handling, group sales support or dedicated remote personnel, Guest Squad can help assess the appropriate delivery model for your rail business.
          </p>
          <p className="mt-2 text-sm text-paper/50">
            Start with a discussion about your operational requirements, existing systems and service coverage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TravelDiscoveryCta
              service="rail-operations"
              label="Get an Outsourcing Quote"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              ctaLocation="final-cta-primary"
            />
            <TravelDiscoveryCta
              service="rail-operations"
              label="Book a Discovery Call"
              className="inline-flex h-11 items-center justify-center rounded-md border border-paper/20 px-7 text-sm font-medium text-paper/80 transition-opacity hover:opacity-90"
              ctaLocation="final-cta-secondary"
            />
          </div>
          <p className="mt-6 text-xs text-paper/40">
            Managed operations. Dedicated staffing. Flexible coverage.
          </p>
        </div>
      </section>
    </>
  );
}
