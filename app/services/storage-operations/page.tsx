import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Self Storage Call Center & Locker Support | Guest Squad",
  description:
    "24/7 customer support, reservations and remote operations for self-storage facilities, luggage storage businesses and automated locker networks.",
  path: "/services/storage-operations",
});

const PATH = "/services/storage-operations";

const SERVICES = [
  {
    name: "24/7 Customer Support",
    description: "Professional customer assistance across calls, email, live chat, SMS and WhatsApp.",
  },
  {
    name: "Reservations & Sales",
    description: "Rental enquiries, availability checks, quotations, bookings and lead follow-ups.",
  },
  {
    name: "Remote Reception",
    description: "Customer onboarding, move-in and move-out assistance, and facility information.",
  },
  {
    name: "Digital Access & Locker Support",
    description: "Authorised access assistance, locker troubleshooting and technical issue escalation.",
  },
  {
    name: "Billing & Payment Assistance",
    description: "Payment enquiries, reminders, invoices and authorised refund coordination.",
  },
  {
    name: "Customer & Tenant Administration",
    description: "Rental agreements, account updates, extensions, cancellations and records management.",
  },
  {
    name: "Facility & Maintenance Coordination",
    description: "Maintenance requests, contractor communication, incident reporting and escalation.",
  },
  {
    name: "Multi-Location Operations",
    description: "Centralised customer support and operational coordination across multiple facilities.",
  },
  {
    name: "AI Human Escalation",
    description: "Human intervention when AI agents, automated lockers or self-service systems require assistance.",
  },
  {
    name: "Dedicated Remote Staffing",
    description: "Dedicated storage administrators, sales representatives and customer support professionals.",
  },
];

const INDUSTRIES = [
  {
    name: "Self-Storage Facilities",
    description: "Independent operators, storage chains and climate-controlled facilities.",
  },
  {
    name: "Container Storage",
    description: "Container-based storage businesses and remotely managed sites.",
  },
  {
    name: "Unmanned & Automated Storage",
    description: "Contactless facilities with automated bookings and digital access.",
  },
  {
    name: "Luggage Storage Businesses",
    description: "Tourist luggage storage providers, luggage drop-off points and booking networks.",
  },
  {
    name: "Airport & Railway Lockers",
    description: "Short-term luggage storage and automated lockers at transport hubs.",
  },
  {
    name: "Smart Locker Networks",
    description: "Connected lockers and unattended self-service storage networks.",
  },
  {
    name: "Vehicle, RV & Boat Storage",
    description: "Specialised vehicle storage facilities and long-term parking operators.",
  },
  {
    name: "Commercial & Business Storage",
    description: "Business inventory, document and commercial equipment storage providers.",
  },
];

const VALUE_PROPS = [
  {
    title: "Capture More Rentals",
    body: "Never let missed enquiries become lost revenue.",
  },
  {
    title: "Stay Available 24/7",
    body: "Support customers beyond traditional reception hours.",
  },
  {
    title: "Reduce Operational Costs",
    body: "Reduce dependence on permanent on-site reception staff.",
  },
  {
    title: "Scale Across Locations",
    body: "Centralise support across your entire storage portfolio.",
  },
];

const MANAGED_FEATURES = [
  "24/7 or customised coverage",
  "After-hours and overflow support",
  "Shared operational resources",
  "Managed training and quality assurance",
  "Centralised support for multiple locations",
];

const STAFFING_FEATURES = [
  "Dedicated customer support agents",
  "Storage facility administrators",
  "Reservations and sales specialists",
  "Customised working hours",
  "Managed recruitment and ongoing support",
];

const AI_ESCALATION = [
  "Human fallback for AI receptionists and chatbots",
  "Support for digital access and self-service issues",
  "Booking and payment exception handling",
  "Escalation to local facility teams and technical providers",
];

const PLATFORMS = [
  "Stora", "SiteLink", "Storeganise", "Storable Edge",
  "6Storage", "Hummingbird", "Kinnovis", "OpenTech", "PTI Security",
];

const WHY_GS = [
  {
    title: "Specialised Remote Operations",
    body: "Our operating model is built around customer service, remote reception and facility coordination.",
  },
  {
    title: "Business-Specific Training",
    body: "Teams are trained on your policies, systems and operating procedures.",
  },
  {
    title: "Managed Service Delivery",
    body: "We handle recruitment, supervision, training and ongoing quality management.",
  },
  {
    title: "Seamless Scalability",
    body: "Expand your coverage as your facilities, customer volumes and business grow.",
  },
  {
    title: "Flexible Coverage",
    body: "Choose business hours, after-hours, overflow or complete 24/7 operations.",
  },
  {
    title: "Operational Continuity",
    body: "Documented procedures and internal training reduce dependence on individual team members.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Discovery & Requirements",
    body: "We understand your facilities, customer volumes, coverage requirements and operational challenges.",
  },
  {
    n: "2",
    title: "Onboarding & Training",
    body: "We document your procedures, establish escalation rules and train our operations team on your systems.",
  },
  {
    n: "3",
    title: "Pilot & Go-Live",
    body: "Start with a two-week pilot to evaluate service quality and operational compatibility.",
  },
  {
    n: "4",
    title: "Ongoing Operations & Growth",
    body: "We manage performance, quality assurance and service expansion as your business grows.",
  },
];

const FAQS = [
  {
    q: "What types of storage businesses do you support?",
    a: "We support self-storage facilities, container storage, automated facilities, luggage storage, airport and railway lockers, smart locker networks, commercial storage and vehicle storage operators.",
  },
  {
    q: "Can you provide 24/7 support for unmanned storage facilities?",
    a: "Yes. Our team can provide round-the-clock customer support for fully automated and unmanned facilities, covering phone, email, chat and digital access enquiries at any hour.",
  },
  {
    q: "Can your team handle reservations and rental sales?",
    a: "Yes. We handle rental enquiries, availability checks, quotations, bookings and lead follow-ups. Access to your storage management platform and agreed booking permissions are established during onboarding.",
  },
  {
    q: "Can you work with our existing storage management software?",
    a: "Yes. Our teams are trained on your platforms during onboarding. We work with Stora, SiteLink, Storeganise, Storable Edge, 6Storage, Hummingbird, Kinnovis and others. System access and permissions are agreed before coverage begins.",
  },
  {
    q: "Can you support multiple storage locations?",
    a: "Yes. We provide centralised customer support and operational coordination across multiple facilities, including different locations, brands or facility types within the same portfolio.",
  },
  {
    q: "Do you offer after-hours support only?",
    a: "No. We offer flexible coverage options — after-hours, overflow, business hours or complete 24/7 operations. The arrangement is tailored to your facilities, customer volumes and growth plans.",
  },
  {
    q: "Can you provide dedicated remote staff?",
    a: "Yes. Through our dedicated staffing arrangement, you get professionals working exclusively for your storage business — including customer support agents, facility administrators and sales specialists.",
  },
  {
    q: "Do you handle physical maintenance and security?",
    a: "No. Guest Squad provides remote customer support and operational coordination. Physical maintenance, security and on-site responsibilities remain with your team and designated contractors.",
  },
  {
    q: "How much does storage outsourcing cost?",
    a: "Pricing is based on your coverage requirements, customer volumes, facility count and the services included. Book a discovery call to discuss your operation and we will scope the arrangement and confirm a fee.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. We recommend starting with a two-week pilot to evaluate service quality and compatibility with your operation before committing to ongoing coverage.",
  },
];

export default function StorageOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="storage-operations" />
      <JsonLd
        data={[
          serviceSchema({
            name: "Storage & Locker Operations Outsourcing",
            description:
              "24/7 customer support, reservations and remote operations for self-storage facilities, luggage storage businesses and automated locker networks.",
            path: PATH,
            audienceTypes: [
              "Self-storage facility operators",
              "Luggage storage businesses",
              "Automated locker network operators",
              "Container storage businesses",
              "Airport and railway locker operators",
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Storage & Locker Operations", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Storage & Locker Operations", path: PATH },
        ]}
      />

      {/* HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container py-16 md:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Storage & Locker Operations Outsourcing
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Your Storage Facilities. Our Operations Team.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Fully managed 24/7 customer support, reservations and remote operations for self-storage facilities, luggage storage businesses and automated locker networks.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
            From independent facilities to global storage portfolios, we provide the people, processes and operational support to keep your business running around the clock.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="storage_hero">
              Book a Discovery Call
            </CoverageReviewButton>
            <a
              href="#our-services"
              className="inline-flex items-center justify-center rounded-lg border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface"
            >
              Explore Our Services
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-10 max-w-lg">
            {[
              { stat: "24/7", label: "Customer coverage" },
              { stat: "Multi-site", label: "Centralised operations" },
              { stat: "Flexible", label: "Service delivery" },
            ].map((item) => (
              <div key={item.stat}>
                <p className="text-2xl font-semibold text-ink">{item.stat}</p>
                <p className="mt-1 text-xs text-ink-soft">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <Section surface>
        <SectionHeading
          eyebrow="Your Remote Operations Partner"
          title="Keep Your Facilities Running. Without the Overhead."
          description="Running a storage business requires more than providing space. Customers need timely assistance, seamless reservations, reliable access and support whenever issues arise. Guest Squad acts as an extension of your business, managing customer-facing and remote operational responsibilities while your team focuses on occupancy, expansion and profitability."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VALUE_PROPS.map((v) => (
            <div key={v.title} className="rounded-lg border border-line bg-paper p-6">
              <p className="text-sm font-semibold text-ink">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="our-services">
        <SectionHeading
          eyebrow="Our Services"
          title="End-to-End Storage & Locker Operations"
          description="One operational partner for your customer support, reservations, remote reception and back-office requirements."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.name} className="rounded-lg border border-line bg-paper p-6">
              <p className="text-sm font-semibold text-ink">{s.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section surface>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Built for Every Type of Storage Business"
          description="Whether your customers rent space for a few hours or several years, we adapt our operations to your business model."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="rounded-lg border border-line bg-paper p-6">
              <p className="text-sm font-semibold text-ink">{ind.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{ind.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICE DELIVERY */}
      <Section>
        <SectionHeading
          eyebrow="Flexible Service Delivery"
          title="Your Business. Your Coverage. Your Choice."
          description="Choose the operational model that works best for your facilities, customer volumes and growth plans."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Managed */}
          <div className="rounded-lg border border-line bg-surface p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-3">Fully Managed Operations</p>
            <h3 className="text-lg font-medium text-ink">
              A complete remote operations team without the complexity of recruiting, training and managing your own support department.
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {MANAGED_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <CoverageReviewButton variant="outline" size="sm" ctaLocation="storage_managed_cta">
                Discuss Managed Operations
              </CoverageReviewButton>
            </div>
          </div>

          {/* Dedicated */}
          <div className="rounded-lg border border-line bg-surface p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-3">Dedicated Remote Staffing</p>
            <h3 className="text-lg font-medium text-ink">
              Build your own dedicated remote team with trained professionals working exclusively for your storage business.
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {STAFFING_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/services/dedicated-staffing"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-paper"
              >
                Explore Dedicated Staffing
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* AI HUMAN ESCALATION */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Automation with a Human Touch
            </p>
            <h2 className="text-3xl font-medium leading-snug text-ink">
              Automated Facilities Still Need Human Support.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Digital access, AI receptionists and automated booking platforms make storage businesses more efficient. But when customers encounter an issue that automation cannot resolve, they need someone who can help.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides a reliable human support layer for automated storage facilities and locker networks.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {AI_ESCALATION.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/services/ai-human-escalation"
              className="mt-5 inline-block text-sm text-gold-dark underline underline-offset-2 hover:text-gold"
            >
              Explore AI Human Escalation →
            </Link>
          </div>
          <div className="rounded-lg border border-line bg-paper p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted mb-4">Common escalation triggers</p>
            <div className="flex flex-col gap-3">
              {[
                "Smart locker malfunction or failed access code",
                "Payment declined during self-service checkout",
                "AI chatbot unable to process booking amendment",
                "Customer locked out of automated facility",
                "Digital access credentials not working on arrival",
                "Automated onboarding incomplete — customer stuck mid-process",
              ].map((trigger) => (
                <div key={trigger} className="flex items-start gap-2.5 rounded border border-line bg-surface px-4 py-3">
                  <span className="mt-1 text-gold-dark text-xs">→</span>
                  <p className="text-sm text-ink-soft">{trigger}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section>
        <SectionHeading
          eyebrow="Your Systems. Our People."
          title="Work With Your Existing Technology"
          description="No need to replace your existing software or disrupt your operations. Our teams are trained on your storage management systems, booking platforms, communication tools and access-control procedures during onboarding."
        />
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-3 lg:grid-cols-3 max-w-2xl">
          {PLATFORMS.map((p) => (
            <div key={p} className="rounded-lg border border-line bg-surface px-4 py-3 text-center">
              <p className="text-sm font-medium text-ink">{p}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          Examples of industry platforms. System compatibility and training requirements are established during onboarding.
        </p>
      </Section>

      {/* WHY GUEST SQUAD */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="More Than a Call Center. A True Operations Partner."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_GS.map((item) => (
            <div key={item.title} className="rounded-lg border border-line bg-paper p-6">
              <p className="text-sm font-semibold text-ink">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* GETTING STARTED */}
      <Section>
        <SectionHeading
          eyebrow="Getting Started"
          title="A Simple Path to Better Operations"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-lg border border-line bg-paper p-6">
              <p className="text-2xl font-light text-ink-muted">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Storage operations questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>

          {/* Sticky card */}
          <div className="rounded-lg border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">
              Discuss your storage operation
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your facilities, customer volumes, coverage hours and operational challenges. We&apos;ll scope the arrangement and confirm a fee.
            </p>
            <CoverageReviewButton variant="gold" ctaLocation="storage_faq_cta" className="w-full justify-center">
              Book a Discovery Call
            </CoverageReviewButton>
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week pilot available · ✓ No automatic continuation · ✓ Flexible coverage</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <Link href="/services/dedicated-staffing" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated Remote Staffing</Link>
                <Link href="/services/ai-human-escalation" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">AI Human Escalation</Link>
                <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-Hours Support</Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <CtaSection
        title="More Bookings. Lower Overhead. Seamless Customer Operations."
        description="Let Guest Squad manage your customer support and remote operations while you focus on growing your storage business."
      />
    </>
  );
}
