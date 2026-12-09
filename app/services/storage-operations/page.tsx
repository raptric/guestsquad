import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, ConciergeBell, Lock, CreditCard, FileText,
  Wrench, LayoutGrid, Bot, Users, Warehouse, Container, Zap, Luggage,
  PlaneTakeoff, Network, Car, Briefcase, TrendingUp, Clock, Building2,
  ArrowRight, CheckCircle2, ShieldCheck, Layers, Settings2, BarChart3, Globe,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { StorageDiscoveryButton } from "@/components/site/storage-discovery-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Self Storage Call Center & Locker Support | Guest Squad",
    description:
      "Outsource 24/7 self-storage customer support, rental sales, remote reception and smart locker operations with Guest Squad. Two-week trial available.",
    path: "/services/storage-operations",
    ogImageAlt: "Guest Squad — 24/7 customer support and remote operations for self-storage facilities and smart locker networks.",
  }),
  openGraph: {
    ...buildMetadata({
      title: "Self Storage Call Center & Locker Support | Guest Squad",
      description:
        "Outsource 24/7 self-storage customer support, rental sales, remote reception and smart locker operations with Guest Squad. Two-week trial available.",
      path: "/services/storage-operations",
    }).openGraph,
    title: "24/7 Self-Storage & Locker Customer Support | Guest Squad",
    description:
      "Fully managed storage operations, customer support and dedicated remote staffing for storage facilities and automated locker networks.",
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Self-Storage & Locker Customer Support | Guest Squad",
    description:
      "Fully managed storage operations, customer support and dedicated remote staffing for storage facilities and automated locker networks.",
  },
};

const PATH = "/services/storage-operations";

const SERVICES = [
  { name: "24/7 Customer Support", description: "Professional customer assistance across calls, email, live chat, SMS and WhatsApp.", icon: PhoneCall },
  { name: "Reservations & Sales", description: "Rental enquiries, availability checks, quotations, bookings and lead follow-ups.", icon: CalendarCheck },
  { name: "Remote Reception", description: "Customer onboarding, move-in and move-out assistance, and facility information.", icon: ConciergeBell },
  { name: "Digital Access & Locker Support", description: "Authorised access assistance, locker troubleshooting and technical issue escalation.", icon: Lock },
  { name: "Billing & Payment Assistance", description: "Payment enquiries, reminders, invoices and authorised refund coordination.", icon: CreditCard },
  { name: "Customer & Tenant Administration", description: "Rental agreements, account updates, extensions, cancellations and records management.", icon: FileText },
  { name: "Facility & Maintenance Coordination", description: "Maintenance requests, contractor communication, incident reporting and escalation.", icon: Wrench },
  { name: "Multi-Location Operations", description: "Centralised customer support and operational coordination across multiple facilities.", icon: LayoutGrid },
  { name: "AI Human Escalation", description: "Human intervention when AI agents, automated lockers or self-service systems require assistance.", icon: Bot },
  { name: "Dedicated Remote Staffing", description: "Dedicated storage administrators, sales representatives and customer support professionals.", icon: Users },
  { name: "White-Label Customer Support", description: "Deliver customer support under your brand for storage operators, locker networks and technology providers, with flexible coverage across multiple locations and markets.", icon: Globe },
];

const INDUSTRIES = [
  { name: "Self-Storage Facilities", description: "Independent operators, storage chains and climate-controlled facilities.", icon: Warehouse, image: "/images/storage/self-storage-teal.jpg" },
  { name: "Container Storage", description: "Container-based storage businesses and remotely managed sites.", icon: Container, image: "/images/storage/container-storage.jpg" },
  { name: "Unmanned & Automated Storage", description: "Contactless facilities with automated bookings and digital access.", icon: Zap, image: "/images/storage/self-service-kiosk.jpg" },
  { name: "Luggage Storage Businesses", description: "Tourist luggage storage providers, luggage drop-off points and booking networks.", icon: Luggage, image: "/images/storage/luggage-storage-shop.jpg" },
  { name: "Airport & Railway Lockers", description: "Short-term luggage storage and automated lockers at transport hubs.", icon: PlaneTakeoff, image: "/images/storage/luggage-storage-airport.jpg" },
  { name: "Smart Locker Networks", description: "Connected lockers and unattended self-service storage networks.", icon: Network, image: "/images/storage/smart-locker-kiosk.jpg" },
  { name: "Vehicle, RV & Boat Storage", description: "Specialised vehicle storage facilities and long-term parking operators.", icon: Car, image: "/images/storage/rv-vehicle-storage.jpg" },
  { name: "Commercial & Business Storage", description: "Business inventory, document and commercial equipment storage providers.", icon: Briefcase, image: "/images/storage/self-storage-orange.jpg" },
  { name: "Storage Technology & Locker Solution Providers", description: "Extend your technology offering with reliable human customer support. Guest Squad provides white-label operational assistance for storage software companies, automated locker manufacturers and access technology providers.", icon: Network, image: "/images/storage/digital-access.jpg" },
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
  "Digital access issues and code assistance",
  "Booking and reservation assistance",
  "Locker or kiosk troubleshooting",
  "Payment-related enquiries",
  "AI escalation handling",
  "Coordination with authorised local teams",
];

const PLATFORMS = [
  "Stora", "SiteLink", "Storeganise", "Storable Edge",
  "6Storage", "Hummingbird", "Kinnovis", "OpenTech", "PTI Security",
  "storEDGE", "Tenant Inc.", "Storage Commander", "Smart Locker Systems",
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
  { q: "What is a self-storage call center?", a: "A self-storage call center provides customer assistance, rental enquiry handling, reservations and tenant support on behalf of storage operators. Guest Squad extends this model through fully managed remote operations and dedicated staffing, allowing operators to deliver consistent customer service without maintaining an in-house team." },
  { q: "What types of storage businesses do you support?", a: "We support self-storage facilities, container storage, automated facilities, luggage storage, airport and railway lockers, smart locker networks, commercial storage and vehicle storage operators." },
  { q: "Can you provide 24/7 support for unmanned storage facilities?", a: "Yes. Our team can provide round-the-clock customer support for fully automated and unmanned facilities, covering phone, email, chat and digital access enquiries at any hour." },
  { q: "Can your team handle reservations and rental sales?", a: "Yes. We handle rental enquiries, availability checks, quotations, bookings and lead follow-ups. Access to your storage management platform and agreed booking permissions are established during onboarding." },
  { q: "Can you work with our existing storage management software?", a: "Yes. Our teams are trained on your platforms during onboarding. We work with Stora, SiteLink, Storeganise, Storable Edge, storEDGE, 6Storage, Hummingbird, Kinnovis, Tenant Inc., Storage Commander and others, including automated access and smart locker systems. System access and permissions are agreed before coverage begins." },
  { q: "Do you provide white-label support for locker companies?", a: "Yes. Guest Squad offers white-label customer support for storage operators, smart locker networks and technology providers, allowing customer interactions to be handled under the operator's brand across multiple locations and markets." },
  { q: "Can you support multiple storage locations?", a: "Yes. We provide centralised customer support and operational coordination across multiple facilities, including different locations, brands or facility types within the same portfolio." },
  { q: "Do you offer after-hours support only?", a: "No. We offer flexible coverage options — after-hours, overflow, business hours or complete 24/7 operations. The arrangement is tailored to your facilities, customer volumes and growth plans." },
  { q: "Can you provide dedicated remote staff?", a: "Yes. Through our dedicated staffing arrangement, you get professionals working exclusively for your storage business — including customer support agents, facility administrators and sales specialists." },
  { q: "Do you handle physical maintenance and security?", a: "No. Guest Squad provides remote customer support and operational coordination. Physical maintenance, security and on-site responsibilities remain with your team and designated contractors." },
  { q: "How much does storage outsourcing cost?", a: "Pricing is based on your coverage requirements, customer volumes, facility count and the services included. Book a discovery call to discuss your operation and we will scope the arrangement and confirm a fee." },
  { q: "Can we start with a pilot?", a: "Yes. We recommend starting with a two-week pilot to evaluate service quality and compatibility with your operation before committing to ongoing coverage." },
];

export default function StorageOperationsPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="storage-operations" />
      <JsonLd
        data={[
          serviceSchema({
            name: "Self-Storage & Locker Operations Outsourcing",
            serviceType: "Storage Customer Support and Remote Operations",
            description: "Guest Squad provides 24/7 customer support, rental sales, remote facility operations and dedicated staffing for self-storage operators, automated storage facilities and smart locker networks. Services include inbound customer support, reservations, tenant administration, digital access assistance, AI human escalation and white-label support for locker technology providers.",
            path: PATH,
            audienceTypes: [
              "Self-storage facility operators",
              "Automated and unmanned storage facility operators",
              "Smart locker network operators",
              "Container storage businesses",
              "Airport and railway locker operators",
              "Luggage storage businesses",
              "Vehicle, RV and boat storage operators",
              "Commercial and business storage providers",
              "Storage technology and locker solution providers",
            ],
            isRelatedTo: [
              { "@id": "https://guestsquad.com/services/ai-human-escalation#service" },
              { "@id": "https://guestsquad.com/services/dedicated-staffing#service" },
            ],
          }),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Storage & Locker Operations", path: PATH }]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Storage & Locker Operations", path: PATH }]} />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/storage/self-storage-corridor.jpg"
            alt="Self-storage facility corridor with units"
            fill
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
        </div>
        <div className="relative z-10 container py-20 md:py-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Storage & Locker Operations Outsourcing
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-paper md:text-5xl lg:text-6xl">
            24/7 Customer Support for Self-Storage & Locker Operators
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">
            Fully managed customer support, rental sales and remote operations for self-storage facilities, automated locker networks and unattended storage businesses.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-paper/55">
            Scale your operations, support your customers and keep your facilities running without expanding your internal team.
          </p>
          <p className="mt-4 max-w-xl text-sm font-medium tracking-wide text-paper/40 uppercase">
            Your facilities. Your technology. Our operations team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <StorageDiscoveryButton variant="gold" size="lg" ctaLocation="storage_hero">
              Book a Discovery Call
            </StorageDiscoveryButton>
            <a
              href="#our-services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-paper/30 px-6 py-3 text-sm font-medium text-paper/80 transition-colors hover:border-paper/60 hover:text-paper"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 border-t border-paper/15 pt-10">
            {[
              { stat: "24/7", label: "Human Support" },
              { stat: "Multi-Location", label: "Coverage" },
              { stat: "Managed & Dedicated", label: "Team Options" },
              { stat: "Trial", label: "Two-week trial available" },
            ].map((item) => (
              <div key={item.stat}>
                <p className="text-2xl font-semibold text-paper">{item.stat}</p>
                <p className="mt-1 text-xs text-paper/50">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AEO DEFINITION ─────────────────────────────────── */}
      <div className="border-b border-line bg-paper py-5">
        <div className="container">
          <p className="text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Guest Squad</strong> is a specialised outsourcing provider offering 24/7 customer support, rental assistance, remote facility operations and dedicated staffing for self-storage operators, automated storage facilities and smart locker networks.
          </p>
        </div>
      </div>

      {/* ── VALUE PROPS ────────────────────────────────────── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Your Remote Operations Partner"
              title="Remote Storage Operations Without the Overhead"
              description="Running a storage business requires more than providing space. Customers need timely assistance, seamless reservations, reliable access and support whenever issues arise. Guest Squad acts as an extension of your business, managing customer-facing and remote operational responsibilities while your team focuses on occupancy, expansion and profitability."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {VALUE_PROPS.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="flex items-start gap-3 rounded-xl border border-line bg-paper p-5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                      <Icon className="h-4 w-4 text-gold-dark" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{v.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{v.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Support team image */}
          <div className="relative hidden h-[420px] overflow-hidden rounded-2xl lg:block">
            <Image
              src="/images/storage/support-team.jpg"
              alt="Guest Squad customer support team handling storage facility calls"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      </Section>

      {/* ── SERVICES ───────────────────────────────────────── */}
      <Section id="our-services">
        <SectionHeading
          eyebrow="Our Services"
          title="Self-Storage Call Center & Remote Operations Services"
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

      {/* ── DIFFERENTIATORS ────────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why Guest Squad"
              title="More Than a Storage Answering Service"
              description="Guest Squad combines dedicated remote staffing and fully managed customer operations to support modern storage businesses. Unlike traditional answering services, our teams can work directly within your approved systems and workflows, assisting customers throughout their storage journey."
            />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { text: "24/7 human customer support", icon: PhoneCall },
              { text: "Technology-independent service delivery", icon: Settings2 },
              { text: "Fully managed and dedicated staffing models", icon: Users },
              { text: "Property-specific and operator-specific training", icon: FileText },
              { text: "Multi-location operational coverage", icon: LayoutGrid },
              { text: "Human fallback for automated systems", icon: Bot },
              { text: "White-label service delivery", icon: Globe },
              { text: "Flexible engagement and trial options", icon: Zap },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                  <p className="text-sm font-medium text-ink leading-snug pt-1">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* ── INDUSTRIES ─────────────────────────────────────── */}
      <Section surface>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Customer Support for Storage & Locker Operators"
          description="Whether your customers rent space for a few hours or several years, we adapt our operations to your business model."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div key={ind.name} className="group overflow-hidden rounded-xl border border-line bg-paper">
                {/* Photo */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* icon badge over photo */}
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-paper/90 shadow-sm">
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm font-semibold text-ink">{ind.name}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{ind.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* ── SERVICE DELIVERY ───────────────────────────────── */}
      <Section>
        <SectionHeading
          eyebrow="Flexible Service Delivery"
          title="Your Business. Your Coverage. Your Choice."
          description="Choose the operational model that works best for your facilities, customer volumes and growth plans."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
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
              <StorageDiscoveryButton variant="outline" size="sm" ctaLocation="storage_managed_cta">
                Discuss Managed Operations
              </StorageDiscoveryButton>
            </div>
          </div>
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
              <Link href="/services/dedicated-staffing" className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line px-4 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-paper">
                Explore Dedicated Staffing
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ── AI HUMAN ESCALATION ────────────────────────────── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Bot className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Automation with a Human Touch</p>
            <h2 className="text-3xl font-medium leading-snug text-ink">
              Human Support for Automated & Unmanned Storage Facilities
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Automation allows storage operators to reduce on-site staffing and provide customers with convenient self-service access. However, customers still need reliable human assistance when technology cannot resolve their issues.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides the human support layer behind automated storage operations, helping operators maintain customer satisfaction and operational continuity without establishing their own round-the-clock support teams.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {AI_ESCALATION.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/services/ai-human-escalation" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark underline underline-offset-2 hover:text-gold">
              Explore AI Human Escalation
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Two stacked images */}
          <div className="flex flex-col gap-4">
            <div className="relative h-52 overflow-hidden rounded-2xl">
              <Image
                src="/images/storage/self-service-kiosk.jpg"
                alt="Customer using automated self-service storage kiosk"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-ink/10" />
              <div className="absolute bottom-3 left-4 rounded-lg bg-paper/90 px-3 py-1.5">
                <p className="text-xs font-semibold text-ink">Self-service kiosk</p>
              </div>
            </div>
            <div className="relative h-52 overflow-hidden rounded-2xl">
              <Image
                src="/images/storage/digital-access.jpg"
                alt="Customer using digital access control at storage facility"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-ink/10" />
              <div className="absolute bottom-3 left-4 rounded-lg bg-paper/90 px-3 py-1.5">
                <p className="text-xs font-semibold text-ink">Digital access control</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── PLATFORMS ──────────────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Your Systems. Our People."
              title="Support for Your Existing Storage Management Software"
              description="Our teams can be trained on your existing storage management software, customer communication platforms, access control systems and operational workflows during onboarding. You do not need to replace your existing technology to work with Guest Squad."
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
          <div className="relative hidden h-[380px] overflow-hidden rounded-2xl lg:block">
            <Image
              src="/images/storage/smart-locker-kiosk.jpg"
              alt="Person using smart locker kiosk at airport"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      {/* ── WHY GUEST SQUAD ────────────────────────────────── */}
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

      {/* ── GETTING STARTED ────────────────────────────────── */}
      <Section>
        <SectionHeading eyebrow="Getting Started" title="A Simple Path to Better Operations" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-xl border border-line bg-paper p-6">
              <p className="text-3xl font-light text-gold-dark/40">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Storage Customer Support & Outsourcing FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Discuss your storage operation</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your facilities, customer volumes, coverage hours and operational challenges. We&apos;ll scope the arrangement and confirm a fee.
            </p>
            <StorageDiscoveryButton variant="gold" ctaLocation="storage_faq_cta" className="w-full justify-center">
              Book a Discovery Call
            </StorageDiscoveryButton>
            <p className="mt-4 text-xs text-ink-muted">✓ Two-week pilot available · ✓ No automatic continuation · ✓ Flexible coverage</p>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <Link href="/services/dedicated-staffing" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />Dedicated Remote Staffing
                </Link>
                <Link href="/services/ai-human-escalation" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />AI Human Escalation
                </Link>
                <Link href="/contact" className="flex items-center gap-1.5 text-sm text-gold-dark underline underline-offset-2 hover:text-gold">
                  <ArrowRight className="h-3 w-3" />Discuss your storage operations requirements
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL CTA ──────────────────────────────────────── */}
      <CtaSection
        title="More Bookings. Lower Overhead. Seamless Customer Operations."
        description="Let Guest Squad manage your customer support and remote operations while you focus on growing your storage business."
        ctaElement={
          <StorageDiscoveryButton variant="gold" size="lg" ctaLocation="cta_section">
            Book a Discovery Call
          </StorageDiscoveryButton>
        }
      />
    </>
  );
}
