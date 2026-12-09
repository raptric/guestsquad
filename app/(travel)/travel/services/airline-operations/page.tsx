import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { ShieldCheck, BadgeCheck, GitBranch, GraduationCap, BarChart2, RefreshCw, Users, CalendarCheck, TrendingUp, AlertTriangle, Star, FolderOpen } from "lucide-react";

const PATH = "/travel/services/airline-operations";

export const metadata: Metadata = buildMetadata({
  title: "Airline & Aviation Operations Outsourcing | Guest Squad",
  description:
    "Managed passenger operations, charter sales support and dedicated aviation staffing for commercial airlines and private aviation businesses.",
  path: PATH,
  noindex: true,
});

const FAQS = [
  {
    q: "Which aviation businesses do you support?",
    a: "Our services are designed for commercial and regional airlines, private jet operators, charter brokerages, aircraft management companies and other business aviation organizations seeking support for customer-facing, commercial and administrative workflows.",
  },
  {
    q: "Can Guest Squad operate under our brand?",
    a: "Yes. Our services can be structured around your brand identity, communication standards, approved procedures and customer experience requirements. White-label delivery arrangements can be established according to the engagement scope.",
  },
  {
    q: "How do you protect passenger and client information?",
    a: "Confidentiality requirements, access permissions, approved systems and data-handling procedures are defined during service design. Appropriate contractual and operational controls are agreed before deployment.",
  },
  {
    q: "Can you provide support during irregular operations?",
    a: "Yes. Our teams can support passenger communications, customer case administration and authorized booking assistance during irregular operations. Operational control, safety decisions and other regulated responsibilities remain with your designated aviation personnel.",
  },
  {
    q: "Can your teams work within our existing aviation systems?",
    a: "Support for existing reservation, passenger service, charter management and customer operations systems is assessed during discovery. Personnel qualifications, technical requirements and authorized access are established before deployment.",
  },
  {
    q: "Do you provide dedicated aviation professionals?",
    a: "Yes. We offer dedicated remote staffing for passenger services, charter sales coordination, reservation administration and customer operations. Specialist positions are subject to recruitment, qualification and training requirements.",
  },
  {
    q: "How do you manage service quality and accountability?",
    a: "Service quality is managed through agreed procedures, defined escalation frameworks, interaction reviews, operational reporting and performance indicators appropriate to the engagement scope.",
  },
  {
    q: "How do we initiate an engagement?",
    a: "The process begins with a consultation to understand your organization, operational requirements and service objectives. Guest Squad then develops a proposed service scope, delivery model and commercial arrangement for review.",
  },
];

function ImagePlaceholder({ id, label, className }: { id: string; label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-ink/10 border border-line/40 ${className ?? ""}`}>
      <div className="text-center px-4 py-6">
        <p className="text-xs font-mono font-semibold text-ink-muted uppercase tracking-widest">{id}</p>
        <p className="mt-1 text-xs text-ink-muted">{label}</p>
      </div>
    </div>
  );
}

export default function AirlineOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-airline-operations" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "Airline & Aviation Operations Outsourcing",
            description:
              "Managed passenger operations, charter sales support and dedicated aviation staffing for commercial airlines and private aviation businesses.",
            path: PATH,
            audienceTypes: ["Commercial airlines", "Private jet operators", "Charter brokerages", "Aircraft management companies", "Business aviation organizations"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Airline & Aviation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Travel", path: "/travel" }, { name: "Airline & Aviation", path: PATH }]} />

      {/* Section 01 — Premium Aviation Hero */}
      <section className="relative grid min-h-[600px] bg-ink lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 md:px-12 lg:py-28 xl:px-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Commercial &amp; Private Aviation
          </p>
          <h1 className="text-lg font-semibold text-paper/60 md:text-xl">
            Airline &amp; Aviation Operations Outsourcing
          </h1>
          <p className="mt-2 text-4xl font-medium leading-tight text-paper md:text-5xl">
            Operational excellence. Beyond the flight.
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-paper/70">
            Managed passenger operations, charter sales support and dedicated aviation professionals for commercial airlines and private aviation businesses.
          </p>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/70">
            Guest Squad supports your customer-facing, commercial and administrative workflows through structured service delivery aligned with your brand, systems and operational standards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-7 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Discuss Your Requirements
            </a>
            <a
              href="#aviation-capabilities"
              className="inline-flex h-11 items-center justify-center rounded border border-paper/25 px-7 text-sm font-medium text-paper/80 transition-colors hover:border-paper/50 hover:text-paper"
            >
              Explore Our Capabilities
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            {["24/7 Operational Coverage", "Brand-Aligned Delivery", "Structured Service Governance"].map((item, i) => (
              <span key={item} className="flex items-center gap-2 text-xs text-paper/50">
                {i > 0 && <span className="hidden h-3 w-px bg-paper/20 sm:block" />}
                <span className="h-1 w-1 rounded-full bg-gold-dark/60" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[300px] lg:min-h-0">
          <Image
            src="/images/travel/av-hero.jpg"
            alt="Premium private jet at dawn outside executive aviation terminal"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* Section 02 — Corporate Introduction */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl">
            <Image
              src="/images/travel/av-fbo-interior.jpg"
              alt="Luxury FBO terminal interior overlooking aircraft on the apron"
              width={700}
              height={480}
              className="h-[480px] w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              An Extension of Your Aviation Business
            </p>
            <h2 className="text-3xl font-medium leading-tight text-ink md:text-4xl">
              Precision in Every Interaction. Confidence in Every Operation.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Aviation businesses operate in an environment where responsiveness, discretion and operational consistency are essential. Every passenger interaction and commercial inquiry contributes to the reputation of your organization.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Guest Squad provides managed customer operations and dedicated remote professionals to support passenger-facing, commercial and administrative workflows across commercial and private aviation.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Our delivery model is structured around your brand standards, authorized systems, service requirements and operational procedures, allowing your internal teams to focus on their core aviation responsibilities.
            </p>
            <ul className="mt-7 flex flex-col gap-3 border-t border-line pt-6">
              {[
                "Professional and brand-aligned communication",
                "Clearly defined operational responsibilities",
                "Flexible capacity and continuous coverage",
                "Structured quality and performance management",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink-soft">
                  <span className="h-px w-4 shrink-0 bg-gold-dark/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Section 03 — Aviation Sectors */}
      <Section surface>
        <SectionHeading
          eyebrow="Aviation Sectors"
          title="Supporting the Businesses Behind Every Journey"
          description="Our services are structured around the distinct commercial and customer operations requirements of aviation businesses, from regional airlines to private charter operators and aircraft management companies."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[
            { img: "/images/travel/av-commercial.jpg", placeholderId: null, alt: "Commercial aircraft at international airport terminal at sunset", title: "Commercial & Regional Airlines", body: "Support passenger communication, reservation administration, customer experience operations and service continuity across commercial, regional and low-cost airline operations." },
            { img: "/images/travel/av-private-dusk.jpg", placeholderId: null, alt: "Premium private jet at dusk on illuminated airport apron", title: "Private Jet & Charter Operators", body: "Extend your client service and commercial capabilities with charter inquiry handling, reservation coordination, VIP passenger assistance and after-hours operational support. Includes private jet and helicopter charter operators." },
            { img: "/images/travel/av-charter-lounge.jpg", placeholderId: null, alt: "Aviation executives in private terminal lounge discussing charter operations", title: "Air Charter Brokerages", body: "Support charter sales teams with inquiry qualification, quotation administration, prospect follow-ups, customer communication and CRM workflows." },
            { img: "/images/travel/av-hangar.jpg", placeholderId: null, alt: "Business aviation fleet inside a modern aircraft hangar", title: "Aircraft Management Companies", body: "Provide dedicated remote personnel for client communications, administrative coordination, customer records and non-regulated commercial support workflows. Includes corporate flight departments." },
          ].map((sector) => (
            <div key={sector.title} className="overflow-hidden rounded-xl border border-line bg-paper">
              {sector.img ? (
                <Image src={sector.img} alt={sector.alt} width={800} height={450} className="h-48 w-full object-cover" />
              ) : (
                <ImagePlaceholder id={sector.placeholderId!} label={sector.alt} className="aspect-video w-full" />
              )}
              <div className="p-6">
                <h3 className="text-base font-semibold text-ink">{sector.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{sector.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 04 — Core Aviation Capabilities */}
      <Section id="aviation-capabilities">
        <SectionHeading
          eyebrow="Our Capabilities"
          title="Supporting Your Commercial and Passenger Operations"
          description="Our service capabilities are designed to complement your internal aviation teams, providing flexible operational support across customer experience, reservations, commercial activities and administrative workflows."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <Users className="h-4 w-4 text-gold-dark" />,
              title: "Passenger Experience Operations",
              body: "Support passengers before, during and after their journey with professional communication across approved customer service channels.",
              items: ["Passenger inquiry handling", "Pre-departure assistance", "Baggage policy information", "Special service request intake", "Post-flight customer communication"],
            },
            {
              icon: <CalendarCheck className="h-4 w-4 text-gold-dark" />,
              title: "Reservations & Booking Administration",
              body: "Support authorized reservation workflows, booking records and passenger requests within your existing systems and procedures.",
              items: ["Flight reservation assistance", "Booking record administration", "Approved amendments and cancellations", "Corporate and group reservations", "Reservation confirmation follow-ups"],
            },
            {
              icon: <TrendingUp className="h-4 w-4 text-gold-dark" />,
              title: "Charter Sales Support",
              body: "Extend the capacity of your charter sales team through professional inquiry handling and structured commercial support.",
              items: ["Charter lead qualification", "Availability inquiry coordination", "Quotation preparation assistance", "Sales follow-ups", "CRM and prospect administration"],
            },
            {
              icon: <AlertTriangle className="h-4 w-4 text-gold-dark" />,
              title: "Disruption & Passenger Communication",
              body: "Provide additional customer communication capacity during irregular operations, helping passengers remain informed while your authorized operational teams manage the disruption.",
              items: ["Passenger notification support", "Schedule change communication", "Approved rebooking assistance", "Customer case administration", "Escalation to designated airline personnel"],
            },
            {
              icon: <Star className="h-4 w-4 text-gold-dark" />,
              title: "VIP & Executive Client Services",
              body: "Support premium passenger experiences through discreet, professional and personalized communication aligned with your organization's service standards.",
              items: ["VIP client communication", "Passenger preference administration", "Itinerary assistance", "Approved concierge coordination", "After-hours executive client support"],
            },
            {
              icon: <FolderOpen className="h-4 w-4 text-gold-dark" />,
              title: "Aviation Back-Office Operations",
              body: "Reduce administrative workloads through structured support for routine commercial and customer operations workflows.",
              items: ["Customer and reservation records", "Documentation administration", "Claims and refund request intake", "Customer case management", "Commercial workflow coordination"],
            },
          ].map((cap) => (
            <div key={cap.title} className="rounded-xl border border-line bg-surface p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10">
                {cap.icon}
              </div>
              <h3 className="text-sm font-semibold text-ink">{cap.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{cap.body}</p>
              <ul className="mt-4 flex flex-col gap-1.5">
                {cap.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-dark/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-muted border-t border-line pt-5">
          All specialist booking, ticketing and passenger workflows operate within the client&apos;s authorized systems and agreed procedures. Guest Squad does not provide flight dispatch, aircraft operational control, flight planning, crew scheduling decisions, airworthiness determinations or independent regulated ticketing activities.
        </p>
      </Section>

      {/* Section 05 — Private & Business Aviation Feature */}
      <section className="border-y border-line/30 bg-ink">
        <div className="container grid gap-0 lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-0">
            <Image
              src="/images/travel/av-interior.jpg"
              alt="Premium private jet interior with luxury leather seating and bespoke cabinetry"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 md:px-10 lg:py-20 xl:px-14">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Private &amp; Business Aviation
            </p>
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
              Exceptional Service for an Exceptional Clientele
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-paper/65">
              In private aviation, every interaction reflects the quality and reputation of your brand. Clients expect responsiveness, discretion and professional attention throughout their journey.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Guest Squad supports private aviation businesses with commercial assistance, charter inquiry management and client service operations designed around your organization&apos;s standards.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              From after-hours charter inquiries to dedicated client service personnel, our delivery models provide additional operational capacity while preserving your brand identity and customer relationships.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {[
                "After-hours charter inquiry handling",
                "Qualified sales opportunities and follow-ups",
                "White-label client communication",
                "Executive and VIP passenger assistance",
                "Dedicated charter operations personnel",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-paper/70">
                  <span className="h-px w-3 shrink-0 bg-gold-dark/50" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md border border-gold-dark/60 px-7 text-sm font-medium text-gold-dark transition-colors hover:border-gold-dark hover:bg-gold-dark/10"
              >
                Discuss Private Aviation Support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 — Service Governance */}
      <Section surface>
        <SectionHeading
          eyebrow="Control. Consistency. Accountability."
          title="Structured Delivery Designed Around Your Operational Standards"
          description="Our service delivery approach is designed around clearly defined responsibilities, documented procedures, agreed performance expectations and continuous operational oversight."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <ShieldCheck className="h-4 w-4 text-gold-dark" />,
              title: "Confidentiality & Data Protection",
              body: "Service arrangements can incorporate confidentiality agreements, agreed data-handling procedures and client-defined access requirements appropriate to the contracted scope.",
            },
            {
              icon: <BadgeCheck className="h-4 w-4 text-gold-dark" />,
              title: "Quality Assurance",
              body: "Documented procedures, interaction reviews, performance feedback and agreed quality assessment processes support consistent service delivery.",
            },
            {
              icon: <GitBranch className="h-4 w-4 text-gold-dark" />,
              title: "Defined Escalation Frameworks",
              body: "Establish clear authorization boundaries, escalation ownership and decision-making procedures for customer and operational exceptions.",
            },
            {
              icon: <GraduationCap className="h-4 w-4 text-gold-dark" />,
              title: "Role-Specific Training",
              body: "Personnel are recruited, qualified and trained according to your aviation products, systems, customer policies, brand standards and assigned responsibilities.",
            },
            {
              icon: <BarChart2 className="h-4 w-4 text-gold-dark" />,
              title: "Performance Governance",
              body: "Agree on service levels, operational reporting requirements, performance indicators and structured service review arrangements.",
            },
            {
              icon: <RefreshCw className="h-4 w-4 text-gold-dark" />,
              title: "Operational Continuity",
              body: "Define coverage requirements, backup arrangements and service continuity procedures according to the contracted operational scope.",
            },
          ].map((gov) => (
            <div key={gov.title} className="rounded-xl border border-line bg-paper p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-gold-dark/10">
                {gov.icon}
              </div>
              <h3 className="text-sm font-semibold text-ink">{gov.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{gov.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Section 07 — Technology Environment */}
      <section className="border-y border-line bg-ink">
        <div className="container grid gap-0 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col justify-center py-14 pr-0 lg:pr-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Your Systems. Your Operational Control.
            </p>
            <h2 className="text-3xl font-medium leading-tight text-paper">
              Working Within Your Existing Aviation Technology Environment
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Our teams can be recruited, qualified and onboarded to support authorized workflows within your passenger service, reservations, charter management and customer communication systems.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Technology requirements, personnel qualifications and system access are assessed during the service design process.
            </p>
            <p className="mt-6 text-xs text-paper/35 leading-relaxed">
              The platforms shown are illustrative examples of aviation industry systems. Service compatibility is subject to technical assessment, qualified personnel, client-authorized access and onboarding requirements.
            </p>
          </div>
          <div className="border-t border-line/30 py-14 lg:border-l lg:border-t-0 lg:pl-12">
            <div className="flex flex-col gap-7">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/40">
                  Passenger Service &amp; Reservation Systems
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Amadeus Altéa", "SabreSonic", "Navitaire"].map((p) => (
                    <span key={p} className="rounded border border-line/30 px-3 py-1.5 text-xs text-paper/70">{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/40">
                  Business Aviation &amp; Charter Management
                </p>
                <div className="flex flex-wrap gap-2">
                  {["FL3XX", "Avinode", "Leon Software"].map((p) => (
                    <span key={p} className="rounded border border-line/30 px-3 py-1.5 text-xs text-paper/70">{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-paper/40">
                  Customer Operations &amp; Communication
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Salesforce", "Zendesk", "Custom Customer Operations Platforms"].map((p) => (
                    <span key={p} className="rounded border border-line/30 px-3 py-1.5 text-xs text-paper/70">{p}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 08 — Flexible Engagement Models */}
      <Section>
        <SectionHeading
          eyebrow="Tailored to Your Organisation"
          title="Flexible Operating Models. Clearly Defined Accountability."
          description="Choose a managed operational service or dedicated aviation professionals based on your organization's requirements, internal structure and service objectives."
          align="center"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Managed Aviation Customer Operations",
              body: "Outsource defined customer-facing, commercial and administrative workstreams through a structured managed service.",
              items: ["Clearly defined operational scope", "Service leadership and supervision", "Documented workflows and escalation procedures", "Quality assurance and operational reporting", "Agreed service levels", "Coverage and continuity planning"],
              cta: "Discuss Managed Operations",
            },
            {
              title: "Dedicated Aviation Professionals",
              body: "Extend your internal capabilities with dedicated remote personnel recruited and onboarded according to your operational requirements.",
              items: ["Passenger service representatives", "Charter sales coordinators", "Reservation specialists", "Executive client support professionals", "Customer operations coordinators", "Aviation back-office personnel"],
              cta: "Discuss Dedicated Staffing",
            },
          ].map((model) => (
            <div key={model.title} className="rounded-xl border border-line bg-paper p-7">
              <h3 className="text-base font-semibold text-gold-dark">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{model.body}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {model.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark/60" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-sm text-gold-dark underline underline-offset-2 hover:text-gold"
              >
                {model.cta}
              </a>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { title: "After-Hours Coverage", body: "Extend operational availability outside your existing business hours." },
            { title: "Overflow & Surge Support", body: "Provide additional capacity during demand spikes, seasonal peaks and passenger communication surges." },
            { title: "24/7 Operations", body: "Maintain continuous coverage for agreed commercial and customer operations workflows." },
          ].map((opt) => (
            <div key={opt.title} className="rounded-xl border border-line bg-surface p-5">
              <p className="text-xs font-semibold text-ink">{opt.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">Coverage commitments are subject to the agreed staffing and service scope.</p>
      </Section>

      {/* Section 09 — Enterprise Service Transition Framework */}
      <Section surface>
        <SectionHeading
          eyebrow="A Structured Approach to Service Transition"
          title="From Operational Assessment to Ongoing Delivery"
          description="Every aviation engagement begins with an understanding of your organization's requirements, existing systems, service standards and operational responsibilities. Our transition approach is designed to establish readiness before service deployment and maintain accountability throughout the engagement."
          align="center"
        />
        <div className="mt-12 grid gap-0 lg:grid-cols-5">
          {[
            {
              step: "01",
              title: "Discovery & Requirements Assessment",
              body: "Assess operational scope, passenger and inquiry volumes, service expectations, existing technology, staffing requirements and commercial objectives.",
            },
            {
              step: "02",
              title: "Service Design & Governance",
              body: "Define workflows, staffing structures, access permissions, confidentiality requirements, authorization boundaries, escalation paths and performance indicators.",
            },
            {
              step: "03",
              title: "Recruitment, Training & Readiness",
              body: "Assign or recruit appropriately qualified personnel, complete client-specific training and validate operational readiness against agreed requirements.",
            },
            {
              step: "04",
              title: "Controlled Deployment",
              body: "Launch an agreed initial workstream or controlled pilot. Evaluate performance, validate workflows and expand coverage through a phased deployment approach where appropriate.",
            },
            {
              step: "05",
              title: "Continuous Performance Management",
              body: "Monitor agreed performance indicators, review service quality, conduct governance discussions and refine workflows as operational requirements evolve.",
            },
          ].map((s, i) => (
            <div key={s.step} className={`relative flex flex-col border-line bg-paper p-6 ${i > 0 ? "border-t lg:border-l lg:border-t-0" : "border"} ${i === 0 ? "rounded-l-xl border" : i === 4 ? "border border-l-0 rounded-r-xl lg:rounded-l-none" : "border border-l-0"}`}>
              <span className="mb-3 text-2xl font-light text-gold-dark/50">{s.step}</span>
              <h3 className="text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={TRAVEL_SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-8 text-sm font-medium text-paper transition-opacity hover:opacity-90"
          >
            Discuss Your Operational Requirements
          </a>
        </div>
      </Section>

      {/* Section 10 — FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Airline &amp; Aviation Operations FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Related Services</p>
            <div className="flex flex-col gap-2.5">
              <a href="/travel/services/travel-agencies" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Travel Agencies &amp; Air Ticketing</a>
              <a href="/travel/services/ground-transportation" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Ground Transportation</a>
              <a href="/travel/services/marine-cruise" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Marine &amp; Cruise</a>
              <a href="/travel/services" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">All Travel Services</a>
            </div>
            <div className="mt-6 border-t border-line pt-6">
              <p className="text-sm font-medium text-ink">Ready to get started?</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">Schedule a consultation to discuss your aviation operations requirements.</p>
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-md bg-gold-dark text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 11 — Executive Consultation CTA */}
      <section className="border-t border-line/30 bg-ink">
        <div className="container grid gap-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-0 py-16 pr-0 lg:py-20 lg:pr-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Let&apos;s Discuss Your Aviation Operations
            </p>
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
              Your Standards. Our Commitment.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-paper/65">
              Explore a tailored operational partnership designed around your organization, your passengers and your commercial objectives.
            </p>
            <p className="mt-3 text-base leading-relaxed text-paper/65">
              Whether you require additional passenger service capacity, dedicated charter sales support or a managed customer operations workstream, we can work with you to define the appropriate service model.
            </p>
            <div className="mt-8">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-8 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Schedule a Consultation
              </a>
            </div>
            <p className="mt-5 text-xs text-paper/35 tracking-wide">Confidential. Tailored. Professionally Managed.</p>
          </div>
          <div className="relative min-h-[300px] lg:min-h-0">
            <Image
              src="/images/travel/av-cta.jpg"
              alt="Premium private jet on reflective apron at golden hour"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
