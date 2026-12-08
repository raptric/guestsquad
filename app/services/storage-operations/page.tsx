import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, ConciergeBell, Lock, CreditCard, FileText,
  Wrench, LayoutGrid, Bot, Users, Warehouse, Container, Zap, Luggage,
  PlaneTakeoff, Network, Car, Briefcase, TrendingUp, Clock, Building2,
  ArrowRight, CheckCircle2, ShieldCheck, Layers, Settings2, BarChart3,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";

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
    icon: PhoneCall,
  },
  {
    name: "Reservations & Sales",
    description: "Rental enquiries, availability checks, quotations, bookings and lead follow-ups.",
    icon: CalendarCheck,
  },
  {
    name: "Remote Reception",
    description: "Customer onboarding, move-in and move-out assistance, and facility information.",
    icon: ConciergeBell,
  },
  {
    name: "Digital Access & Locker Support",
    description: "Authorised access assistance, locker troubleshooting and technical issue escalation.",
    icon: Lock,
  },
  {
    name: "Billing & Payment Assistance",
    description: "Payment enquiries, reminders, invoices and authorised refund coordination.",
    icon: CreditCard,
  },
  {
    name: "Customer & Tenant Administration",
    description: "Rental agreements, account updates, extensions, cancellations and records management.",
    icon: FileText,
  },
  {
    name: "Facility & Maintenance Coordination",
    description: "Maintenance requests, contractor communication, incident reporting and escalation.",
    icon: Wrench,
  },
  {
    name: "Multi-Location Operations",
    description: "Centralised customer support and operational coordination across multiple facilities.",
    icon: LayoutGrid,
  },
  {
    name: "AI Human Escalation",
    description: "Human intervention when AI agents, automated lockers or self-service systems require assistance.",
    icon: Bot,
  },
  {
    name: "Dedicated Remote Staffing",
    description: "Dedicated storage administrators, sales representatives and customer support professionals.",
    icon: Users,
  },
];

const INDUSTRIES = [
  { name: "Self-Storage Facilities", description: "Independent operators, storage chains and climate-controlled facilities.", icon: Warehouse },
  { name: "Container Storage", description: "Container-based storage businesses and remotely managed sites.", icon: Container },
  { name: "Unmanned & Automated Storage", description: "Contactless facilities with automated bookings and digital access.", icon: Zap },
  { name: "Luggage Storage Businesses", description: "Tourist luggage storage providers, luggage drop-off points and booking networks.", icon: Luggage },
  { name: "Airport & Railway Lockers", description: "Short-term luggage storage and automated lockers at transport hubs.", icon: PlaneTakeoff },
  { name: "Smart Locker Networks", description: "Connected lockers and unattended self-service storage networks.", icon: Network },
  { name: "Vehicle, RV & Boat Storage", description: "Specialised vehicle storage facilities and long-term parking operators.", icon: Car },
  { name: "Commercial & Business Storage", description: "Business inventory, document and commercial equipment storage providers.", icon: Briefcase },
];

const VALUE_PROPS = [
  { title: "Capture More Rentals", body: "Never let missed enquiries become lost revenue.", icon: TrendingUp },
  { title: "Stay Available 24/7", body: "Support customers beyond traditional reception hours.", icon: Clock },
  { title: "Reduce Operational Costs", body: "Reduce dependence on permanent on-site reception staff.", icon: BarChart3 },
  { title: "Scale Across Locations", body: "Centralise support across your entire storage portfolio.", icon: Building2 },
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
  { title: "Specialised Remote Operations", body: "Our operating model is built around customer service, remote reception and facility coordination.", icon: Settings2 },
  { title: "Business-Specific Training", body: "Teams are trained on your policies, systems and operating procedures.", icon: CheckCircle2 },
  { title: "Managed Service Delivery", body: "We handle recruitment, supervision, training and ongoing quality management.", icon: ShieldCheck },
  { title: "Seamless Scalability", body: "Expand your coverage as your facilities, customer volumes and business grow.", icon: Layers },
  { title: "Flexible Coverage", body: "Choose business hours, after-hours, overflow or complete 24/7 operations.", icon: Clock },
  { title: "Operational Continuity", body: "Documented procedures and internal training reduce dependence on individual team members.", icon: BarChart3 },
];

const STEPS = [
  { n: "01", title: "Discovery & Requirements", body: "We understand your facilities, customer volumes, coverage requirements and operational challenges." },
  { n: "02", title: "Onboarding & Training", body: "We document your procedures, establish escalation rules and train our operations team on your systems." },
  { n: "03", title: "Pilot & Go-Live", body: "Start with a two-week pilot to evaluate service quality and operational compatibility." },
  { n: "04", title: "Ongoing Operations & Growth", body: "We manage performance, quality assurance and service expansion as your business grows." },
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
      <section className="relative overflow-hidden border-b border-line bg-ink">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="Storage facility interior with rows of units"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        </div>

        <div className="relative z-10 container py-20 md:py-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Storage & Locker Operations Outsourcing
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-paper md:text-5xl lg:text-6xl">
            Your Storage Facilities.<br />Our Operations Team.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">
            Fully managed 24/7 customer support, reservations and remote operations for self-storage facilities, luggage storage businesses and automated locker networks.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/60">
            From independent facilities to global storage portfolios, we provide the people, processes and operational support to keep your business running around the clock.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="storage_hero">
              Book a Discovery Call
            </CoverageReviewButton>
            <a
              href="#our-services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-paper/30 px-6 py-3 text-sm font-medium text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-8 border-t border-paper/15 pt-10">
            {[
              { stat: "24/7", label: "Customer coverage" },
              { stat: "Multi-site", label: "Centralised operations" },
              { stat: "Flexible", label: "Service delivery" },
              { stat: "Pilot", label: "Two-week trial option" },
            ].map((item) => (
              <div key={item.stat}>
                <p className="text-2xl font-semibold text-paper">{item.stat}</p>
                <p className="mt-1 text-xs text-paper/50">{item.label}</p>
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
          {VALUE_PROPS.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                  <Icon className="h-5 w-5 text-gold-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{v.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{v.body}</p>
                </div>
              </div>
            );
          })}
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
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-6 transition-shadow hover:shadow-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                  <Icon className="h-4 w-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{s.name}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.description}</p>
                </div>
              </div>
            );
          })}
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
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div key={ind.name} className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
                  <Icon className="h-5 w-5 text-gold-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{ind.name}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{ind.description}</p>
                </div>
              </div>
            );
          })}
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
          <div className="rounded-xl border border-line bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <LayoutGrid className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Fully Managed Operations</p>
            <h3 className="text-lg font-medium text-ink">
              A complete remote operations team without the complexity of recruiting, training and managing your own support department.
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {MANAGED_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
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
          <div className="rounded-xl border border-line bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Users className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Dedicated Remote Staffing</p>
            <h3 className="text-lg font-medium text-ink">
              Build your own dedicated remote team with trained professionals working exclusively for your storage business.
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {STAFFING_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/services/dedicated-staffing"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-paper"
              >
                Explore Dedicated Staffing
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* AI HUMAN ESCALATION */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Bot className="h-5 w-5 text-gold-dark" />
            </div>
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/services/ai-human-escalation"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold"
            >
              Explore AI Human Escalation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-gold-dark/10">
                <Zap className="h-3.5 w-3.5 text-gold-dark" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Common escalation triggers</p>
            </div>
            <div className="flex flex-col gap-2.5">
              {[
                "Smart locker malfunction or failed access code",
                "Payment declined during self-service checkout",
                "AI chatbot unable to process booking amendment",
                "Customer locked out of automated facility",
                "Digital access credentials not working on arrival",
                "Automated onboarding incomplete — customer stuck mid-process",
              ].map((trigger) => (
                <div key={trigger} className="flex items-start gap-3 rounded-lg border border-line bg-surface px-4 py-3">
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                  <p className="text-sm text-ink-soft">{trigger}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PLATFORMS */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Your Systems. Our People."
              title="Work With Your Existing Technology"
              description="No need to replace your existing software or disrupt your operations. Our teams are trained on your storage management systems, booking platforms, communication tools and access-control procedures during onboarding."
            />
            <div className="mt-8 grid grid-cols-3 gap-3">
              {PLATFORMS.map((p) => (
                <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-surface px-3 py-3">
                  <p className="text-sm font-medium text-ink">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Examples of industry platforms. System compatibility and training requirements are established during onboarding.
            </p>
          </div>
          <div className="relative hidden h-72 overflow-hidden rounded-2xl lg:block">
            <Image
              src="https://images.unsplash.com/photo-1573164574511-73c773193279?w=900&q=80"
              alt="Person working remotely at a computer managing operations"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* WHY GUEST SQUAD */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="More Than a Call Center. A True Operations Partner."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_GS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                  <Icon className="h-4 w-4 text-gold-dark" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </div>
            );
          })}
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
            <div key={s.n} className="relative rounded-xl border border-line bg-paper p-6">
              <p className="text-3xl font-light text-gold-dark/40">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Storage operations questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>

          {/* Sticky card */}
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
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
                <Link href="/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />
                  Dedicated Remote Staffing
                </Link>
                <Link href="/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />
                  AI Human Escalation
                </Link>
                <Link href="/services/after-hours-support" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />
                  After-Hours Support
                </Link>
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
