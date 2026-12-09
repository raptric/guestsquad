import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, MessageSquare, Users, Coffee, ShoppingBag,
  Clock, FileText, Bot, Network, Building2, Utensils, Star, Wine,
  Umbrella, Truck, PartyPopper, ArrowRight, CheckCircle2, ShieldCheck,
  Layers, Settings2, BarChart3, Globe, ChevronRight,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { RestaurantDiscoveryButton } from "@/components/site/restaurant-discovery-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Outsource restaurant answering, reservations and guest communications with Guest Squad. Live human support, 24/7 coverage and dedicated remote staffing.",
    path: "/services/restaurant-operations",
    ogImageAlt: "Guest Squad — 24/7 restaurant answering service and reservations management for restaurants and dining venues.",
  }),
  openGraph: {
    ...buildMetadata({
      title: "Restaurant Answering Service & Reservations | Guest Squad",
      description: "Outsource restaurant answering, reservations and guest communications with Guest Squad. Live human support, 24/7 coverage and dedicated remote staffing.",
      path: "/services/restaurant-operations",
    }).openGraph,
    title: "Restaurant Answering & Reservations Service | Guest Squad",
    description: "Fully managed guest communications, reservations and remote staffing for restaurants, dining venues and multi-location restaurant groups.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Answering & Reservations Service | Guest Squad",
    description: "Fully managed guest communications, reservations and remote staffing for restaurants, dining venues and multi-location restaurant groups.",
  },
  robots: { index: false, follow: false },
};

const SERVICES = [
  {
    icon: PhoneCall,
    title: "Restaurant Call Answering",
    description:
      "Live human answering for incoming calls, general enquiries, opening hours, menu questions and guest requests, using your restaurant's approved information and brand voice.",
  },
  {
    icon: CalendarCheck,
    title: "Reservations & Table Booking Management",
    description:
      "Manage reservation enquiries, availability checks, new bookings, amendments, cancellations, confirmations and waitlist communications within your approved reservation workflows.",
  },
  {
    icon: MessageSquare,
    title: "Omnichannel Guest Communications",
    description:
      "Provide consistent guest support across phone, email, WhatsApp, live chat and other agreed communication channels.",
  },
  {
    icon: PartyPopper,
    title: "Private Dining, Groups & Event Enquiries",
    description:
      "Capture and qualify group dining, private event, corporate booking and catering enquiries, ensuring valuable opportunities reach the appropriate team.",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway & Order Support",
    description:
      "Assist with takeaway enquiries, order-related communications, order status updates and approved order-taking workflows where systems, menus, payment processes and procedures are available.",
  },
  {
    icon: Clock,
    title: "After-Hours & Overflow Support",
    description:
      "Extend your existing team's coverage during busy service periods, weekends, holidays and outside normal restaurant operating hours.",
  },
  {
    icon: FileText,
    title: "Guest Relations & Back-Office Support",
    description:
      "Support guest feedback, complaint triage, reservation administration, customer follow-ups, reporting and routine operational administration.",
  },
  {
    icon: Bot,
    title: "AI Human Escalation Desk",
    description:
      "Trained human support when AI receptionists or automated guest communication systems encounter complex requests, exceptions or sensitive guest enquiries.",
    link: "/services/ai-human-escalation",
  },
];

const INDUSTRIES = [
  {
    icon: Utensils,
    title: "Independent & Fine Dining Restaurants",
    description:
      "Personalized guest communications and reservation support that complements your restaurant's service standards.",
    image: "/images/restaurant/fine-dining.jpg",
  },
  {
    icon: Network,
    title: "Multi-Location Restaurant Groups",
    description:
      "Centralized customer communications and reservations across multiple venues, brands and locations.",
    image: "/images/restaurant/restaurant-group.jpg",
  },
  {
    icon: Building2,
    title: "Hotel & Resort Restaurants",
    description:
      "Restaurant reservations and guest enquiries aligned with the wider hotel guest experience.",
    image: "/images/restaurant/hotel-restaurant.jpg",
  },
  {
    icon: Star,
    title: "Private Dining & Event Venues",
    description:
      "Dedicated enquiry handling for group bookings, celebrations, corporate events and private dining experiences.",
    image: "/images/restaurant/private-dining.jpg",
  },
  {
    icon: Wine,
    title: "Bars, Lounges & Rooftop Venues",
    description:
      "Support for table bookings, VIP enquiries, venue information and event-related guest communications.",
    image: "/images/restaurant/bar-lounge.jpg",
  },
  {
    icon: Umbrella,
    title: "Beach Clubs & Lifestyle Venues",
    description:
      "Manage guest enquiries, dining reservations and experience bookings while your team focuses on on-site service.",
    image: "/images/restaurant/beach-club.jpg",
  },
  {
    icon: Coffee,
    title: "Quick-Service & Takeaway Restaurants",
    description:
      "Support incoming order enquiries, customer communications and overflow phone coverage.",
    image: "/images/restaurant/quick-service.jpg",
  },
  {
    icon: Truck,
    title: "Catering & Banqueting Businesses",
    description:
      "Capture and qualify catering enquiries, coordinate customer follow-ups and assist with booking administration.",
    image: "/images/restaurant/catering.jpg",
  },
];

const PLATFORMS_RESERVATION = [
  "OpenTable", "Resy", "SevenRooms", "Tock", "TheFork",
  "Eat App", "Quandoo", "ResDiary", "TableCheck", "Zenchef",
];

const PLATFORMS_POS = [
  "Toast", "Square for Restaurants", "Lightspeed Restaurant", "Oracle MICROS",
];

const PLATFORMS_COMMS = [
  "Existing telephone systems", "Email", "WhatsApp Business", "Live chat",
  "Approved social messaging channels", "Existing AI receptionist systems",
];

const MULTI_LOCATION_FEATURES = [
  "Centralized restaurant call handling",
  "Location-specific reservation workflows",
  "Cross-location availability enquiries where authorized",
  "Group and private dining lead management",
  "Consistent guest communication standards",
  "Centralized reporting and performance oversight",
  "Flexible coverage as new locations are added",
];

const AI_ESCALATION_USES = [
  "Complex reservations and special requests",
  "Private dining and high-value event enquiries",
  "Guest complaint handling and escalation",
  "Booking exceptions and amendments",
  "Human fallback for AI receptionists",
  "Coordination with restaurant managers",
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand your restaurant, locations, customer interaction volumes, coverage requirements and existing technology.",
  },
  {
    step: "02",
    title: "Onboarding",
    description:
      "Document approved policies, menus, reservation procedures, communication standards and escalation rules.",
  },
  {
    step: "03",
    title: "Two-Week Trial",
    description:
      "Evaluate the agreed service through a two-week trial and refine workflows based on operational feedback.",
  },
  {
    step: "04",
    title: "Ongoing Operations",
    description:
      "Continue with the agreed managed service or dedicated staffing model, supported by supervision, reporting and ongoing quality improvement.",
  },
];

const FAQS = [
  {
    q: "What is a restaurant answering service?",
    a: "A restaurant answering service handles incoming guest calls on behalf of restaurants. Guest Squad extends traditional answering services through reservation management, guest communications, event enquiry handling and remote operational support.",
  },
  {
    q: "Can Guest Squad manage table reservations directly?",
    a: "Yes. Where authorized access and suitable workflows are available, our teams can manage reservation requests, amendments, cancellations and confirmations within your restaurant's existing reservation system.",
  },
  {
    q: "Do you provide 24/7 restaurant answering?",
    a: "Yes. Guest Squad offers flexible coverage, including peak-hour, after-hours, weekend, overflow and round-the-clock support.",
  },
  {
    q: "Can you support multiple restaurant locations?",
    a: "Yes. We can establish centralized guest communications and reservations support across multiple restaurant locations, following the approved procedures of each venue.",
  },
  {
    q: "Can we keep our existing restaurant telephone number?",
    a: "In most cases, your existing telephone number can be retained using compatible call forwarding, routing or telephone system configurations. Technical requirements are assessed during onboarding.",
  },
  {
    q: "Can you handle private dining and catering enquiries?",
    a: "Yes. Our teams can capture and qualify enquiries, collect relevant event information and coordinate follow-ups according to your approved workflows.",
  },
  {
    q: "Can you take takeaway orders?",
    a: "Order-taking and order support can be included where the necessary systems, menus, payment processes and operational procedures are available and approved.",
  },
  {
    q: "Can you work alongside our restaurant AI receptionist?",
    a: "Yes. Guest Squad can provide human escalation and overflow support for compatible AI receptionists and automated customer communication systems.",
  },
  {
    q: "How do you handle food allergies and dietary enquiries?",
    a: "Our teams follow restaurant-approved information and procedures. Allergy-sensitive or uncertain requests are escalated to authorized restaurant staff. Agents do not independently guarantee allergen safety or interpret unverified ingredient information.",
  },
  {
    q: "How much does restaurant answering outsourcing cost?",
    a: "Pricing depends on coverage hours, call and message volumes, operational complexity, number of locations and whether shared or dedicated staffing is required. Contact Guest Squad for a tailored proposal.",
  },
  {
    q: "Is a trial available?",
    a: "Yes. Guest Squad offers a two-week trial option to evaluate service suitability and operational workflows before continuing with the agreed engagement.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    serviceSchema({
      name: "Restaurant Answering & Reservations Service",
      description:
        "Fully managed restaurant answering service, reservations management and remote guest operations for independent restaurants, dining venues and multi-location restaurant groups.",
      path: "/services/restaurant-operations",
      serviceType: "Restaurant Operations Outsourcing",
      audienceTypes: [
        "Independent Restaurants",
        "Fine Dining Venues",
        "Multi-Location Restaurant Groups",
        "Hotel and Resort Restaurants",
        "Private Dining and Event Venues",
        "Bars, Lounges and Rooftop Venues",
        "Beach Clubs and Lifestyle Venues",
        "Quick-Service and Takeaway Restaurants",
        "Catering and Banqueting Businesses",
      ],
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Restaurant Operations", path: "/services/restaurant-operations" },
    ]),
    faqSchema(FAQS),
  ],
};

export default function RestaurantOperationsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageViewTracker serviceName="restaurant-operations" />

      {/* ── Hero ── */}
      <section className="relative min-h-[88vh] overflow-hidden bg-ink">
        {/* Background image placeholder — replace with professional restaurant/dining imagery */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-ink/70" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/restaurant/hero-dining.jpg')" }}
        />
        {/* Gradient overlay: dark left → transparent right */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-8 lg:pt-40">
          <Breadcrumbs
            items={[
              { name: "Services", path: "/services" },
              { name: "Restaurant Operations", path: "/services/restaurant-operations" },
            ]}
          />

          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold">
              RESTAURANT &amp; DINING OPERATIONS
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-paper lg:text-5xl xl:text-6xl">
              24/7 Restaurant Answering &amp; Reservations Service
            </h1>
            <p className="mb-4 text-lg leading-relaxed text-paper/80 lg:text-xl">
              Fully managed guest communications, reservations and remote operations for restaurants,
              dining venues and multi-location hospitality groups.
            </p>
            <p className="mb-10 text-sm leading-relaxed text-paper/60 italic">
              Your guests deserve your attention. We&rsquo;ll take care of the calls, reservations and
              enquiries behind every dining experience.
            </p>

            <div className="flex flex-wrap gap-3">
              <RestaurantDiscoveryButton ctaLocation="hero" size="lg" className="shadow-lg shadow-gold/20" />
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-paper/20 bg-paper/5 px-5 py-3 text-sm font-medium text-paper backdrop-blur-sm transition-all hover:border-paper/40 hover:bg-paper/10"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-4">
              {[
                { icon: ShieldCheck, label: "24/7 Live Human Support" },
                { icon: Star, label: "Hospitality-Trained Teams" },
                { icon: Network, label: "Multi-Location Coverage" },
                { icon: CheckCircle2, label: "Two-Week Trial Available" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-3 py-1.5 backdrop-blur-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-gold" />
                  <span className="text-xs font-medium text-paper/80">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── AEO Definition Band ── */}
      <div className="border-b border-t border-line bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
          <div className="flex flex-col gap-1 md:flex-row md:items-start md:gap-8">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-widest text-gold-dark">
              What is a restaurant answering service?
            </p>
            <p className="text-sm leading-relaxed text-ink-soft">
              A restaurant answering service handles incoming guest calls, reservation requests and
              guest communications on behalf of a restaurant. Guest Squad extends the traditional
              answering service model to include full reservation management, omnichannel guest
              support, event enquiry handling and remote operational staffing — covering everything
              from a single independent venue to a multi-location restaurant group.
            </p>
          </div>
        </div>
      </div>

      {/* ── Challenges ── */}
      <Section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Focus on the Guests at Your Tables. We'll Handle the Rest."
            description="Running a restaurant means balancing exceptional guest experiences with incoming calls, reservation requests, event enquiries and customer communications. During busy service periods, your team cannot always give every enquiry the attention it deserves. Guest Squad provides a reliable extension of your front-of-house operations, helping you capture more opportunities while keeping your on-site team focused on service."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Missed Calls During Service",
                description:
                  "Incoming calls can go unanswered when your restaurant is busiest, potentially resulting in lost bookings and enquiries.",
              },
              {
                title: "Overloaded Front-of-House Teams",
                description:
                  "Constant phone calls and messages can distract your hosts and managers from delivering exceptional in-person service.",
              },
              {
                title: "Limited After-Hours Coverage",
                description:
                  "Guests often make dining plans outside opening hours. Extend your availability without extending your on-site shifts.",
              },
              {
                title: "Inconsistent Multi-Location Support",
                description:
                  "Managing reservations and enquiries across multiple locations can create unnecessary complexity and inconsistent guest experiences.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-line bg-surface p-6"
              >
                <h3 className="mb-3 text-sm font-semibold text-ink">{card.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Core Services ── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="End-to-End Restaurant Guest Operations"
            description="From the first reservation enquiry to post-visit guest communications, our remote teams support the customer-facing operations that keep your restaurant running smoothly."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              const content = (
                <div
                  key={svc.title}
                  className={`group flex flex-col gap-4 rounded-xl border border-line bg-paper p-6 transition-shadow hover:shadow-md ${svc.link ? "cursor-pointer" : ""}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
                    <Icon className="h-5 w-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-ink group-hover:text-gold-dark transition-colors">
                      {svc.title}
                      {svc.link && <ChevronRight className="ml-1 inline h-3.5 w-3.5" />}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-soft">{svc.description}</p>
                  </div>
                </div>
              );
              return svc.link ? (
                <Link key={svc.title} href={svc.link} className="block">
                  {content}
                </Link>
              ) : (
                <div key={svc.title}>{content}</div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── Restaurant Segments ── */}
      <Section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Built for Every Type of Dining Business"
            description="From independent fine dining venues to multi-location hospitality groups, our remote teams adapt to the operational requirements of each type of restaurant business."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div key={ind.title} className="group overflow-hidden rounded-xl border border-line bg-paper">
                  <div className="relative h-36 overflow-hidden bg-surface">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon className="h-10 w-10 text-ink-muted/30" />
                    </div>
                    {/* Replace with industry-specific imagery when available */}
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 text-sm font-semibold text-ink">{ind.title}</h3>
                    <p className="text-xs leading-relaxed text-ink-soft">{ind.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ── Multi-Location ── */}
      <Section className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold">
                Multi-Location Restaurant Groups
              </p>
              <h2 className="mb-6 text-3xl font-bold text-paper lg:text-4xl">
                One Reservations Desk. Every Location.
              </h2>
              <p className="mb-8 text-base leading-relaxed text-paper/70">
                Managing customer communications across multiple restaurants does not require a
                separate reservations team at every location. Guest Squad provides centralized
                guest communications and reservation support for restaurant groups, helping
                businesses maintain consistent service while respecting the individual policies,
                menus and booking requirements of each venue.
              </p>
              <ul className="space-y-3">
                {MULTI_LOCATION_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span className="text-sm text-paper/80">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <RestaurantDiscoveryButton ctaLocation="multi-location" variant="gold" />
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-paper/5">
              {/* Visual: one desk → multiple locations diagram */}
              <div className="p-8">
                <div className="mb-6 flex justify-center">
                  <div className="rounded-xl border border-gold/30 bg-gold/10 px-6 py-4 text-center">
                    <Network className="mx-auto mb-2 h-8 w-8 text-gold" />
                    <p className="text-sm font-semibold text-paper">Guest Squad Operations Desk</p>
                    <p className="mt-1 text-xs text-paper/60">Centralized guest communications</p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="h-6 w-px bg-paper/20" />
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {["Location 1", "Location 2", "Location 3", "Location 4", "Location 5", "Location 6"].map((loc) => (
                    <div
                      key={loc}
                      className="rounded-lg border border-paper/10 bg-paper/5 px-3 py-3 text-center"
                    >
                      <Utensils className="mx-auto mb-1.5 h-4 w-4 text-paper/40" />
                      <p className="text-xs text-paper/60">{loc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── AI + Human ── */}
      <Section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative h-[400px] overflow-hidden rounded-2xl bg-surface">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/10">
                    <Bot className="h-8 w-8 text-gold-dark" />
                  </div>
                  <p className="text-sm font-medium text-ink">AI + Human escalation image</p>
                  <p className="mt-1 text-xs text-ink-muted">Replace with restaurant technology imagery</p>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-dark">
                Human Support for Automated Restaurants
              </p>
              <h2 className="mb-6 text-3xl font-bold text-ink lg:text-4xl">
                Technology Handles the Routine. People Handle the Exceptional.
              </h2>
              <p className="mb-8 text-base leading-relaxed text-ink-soft">
                Restaurant automation can simplify reservations and routine guest enquiries. However,
                complex requests, sensitive conversations and exceptional circumstances still require
                human judgment. Guest Squad works alongside your existing restaurant technology and AI
                systems, providing the human support needed when automated workflows reach their limits.
              </p>
              <ul className="space-y-3">
                {AI_ESCALATION_USES.map((u) => (
                  <li key={u} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span className="text-sm text-ink-soft">{u}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/services/ai-human-escalation"
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold-dark underline underline-offset-4 hover:text-gold"
                >
                  Learn about AI Human Escalation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Delivery Models ── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Flexible Support for Your Restaurant Operations"
            description="Two engagement models designed around different restaurant operational requirements and staffing preferences."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-8">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
                <Layers className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-ink">Fully Managed Restaurant Operations</h3>
              <p className="mb-5 text-sm leading-relaxed text-ink-soft">
                Guest Squad manages your agreed guest communication and reservation workflows through a
                supervised team, supported by operator-specific training, quality assurance and ongoing
                performance monitoring.
              </p>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">Best suited for</p>
              <ul className="space-y-2">
                {["Independent restaurants", "Restaurant groups", "After-hours and overflow requirements", "Operators seeking an outsourced reservations desk"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-paper p-8">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10">
                <Users className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-3 text-lg font-semibold text-ink">Dedicated Remote Staffing</h3>
              <p className="mb-5 text-sm leading-relaxed text-ink-soft">
                Dedicated remote personnel work within your restaurant&rsquo;s existing technology, policies
                and operational structure, with staffing support from Guest Squad.
              </p>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">Best suited for</p>
              <ul className="space-y-2">
                {["High-volume restaurants", "Multi-location hospitality groups", "Dedicated reservations departments", "Businesses requiring assigned remote operational staff"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/services/dedicated-staffing"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gold-dark hover:text-gold"
                >
                  Learn about Dedicated Staffing <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Technology ── */}
      <Section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            title="Work With Your Existing Restaurant Technology"
            description="Our teams can be trained on your restaurant's existing reservation systems, communication platforms and approved operational workflows. You do not need to replace your current technology to work with Guest Squad."
          />
          <p className="mt-2 text-center text-xs text-ink-muted">
            Platform names are examples of systems that may be assessed during onboarding. This does not imply native integrations, official partnerships or certifications.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* Reservation platforms */}
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-ink-muted">
                Reservation &amp; Guest Management
              </p>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS_RESERVATION.map((p) => (
                  <span key={p} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* POS */}
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-ink-muted">
                POS &amp; Order Management
              </p>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS_POS.map((p) => (
                  <span key={p} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Communication channels */}
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-ink-muted">
                Communication Channels
              </p>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS_COMMS.map((p) => (
                  <span key={p} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Operational Excellence ── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-dark">
                Trained Teams. Consistent Guest Experiences.
              </p>
              <h2 className="mb-6 text-3xl font-bold text-ink lg:text-4xl">
                Onboarded to Your Restaurant. Not a Generic Script.
              </h2>
              <p className="mb-6 text-base leading-relaxed text-ink-soft">
                Our onboarding process is designed around your restaurant&rsquo;s brand, menu, reservations
                policies, technology and guest communication standards. Guest Squad works with your
                management team to document approved procedures, train the assigned operations team
                and establish clear escalation workflows.
              </p>
              <p className="mb-8 text-base leading-relaxed text-ink-soft">
                Our managed service model includes ongoing supervision, quality assurance, training and
                performance monitoring.
              </p>
              <ul className="space-y-3">
                {[
                  "Hospitality-trained personnel",
                  "Restaurant-specific operational onboarding",
                  "Approved menus and guest information",
                  "Reservation and cancellation policies",
                  "Documented escalation procedures",
                  "Quality assurance and supervision",
                  "Reporting and operational continuity",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <span className="text-sm text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Settings2, label: "Custom Onboarding", sub: "Tailored to your restaurant's brand and workflows" },
                { icon: ShieldCheck, label: "Quality Assurance", sub: "Ongoing supervision and performance monitoring" },
                { icon: BarChart3, label: "Operational Reporting", sub: "Clear visibility across your guest communications" },
                { icon: Globe, label: "Multi-Location Ready", sub: "Scales as you open new venues" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="rounded-xl border border-line bg-paper p-5">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10">
                    <Icon className="h-4.5 w-4.5 text-gold-dark" />
                  </div>
                  <p className="mb-1 text-sm font-semibold text-ink">{label}</p>
                  <p className="text-xs leading-relaxed text-ink-muted">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── How It Works ── */}
      <Section>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading title="Getting Started Is Simple" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.step} className="relative rounded-xl border border-line bg-surface p-6">
                <p className="mb-4 text-3xl font-bold text-gold/30">{step.step}</p>
                <h3 className="mb-3 text-sm font-semibold text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <RestaurantDiscoveryButton ctaLocation="how-it-works" />
          </div>
        </div>
      </Section>

      {/* ── White-Label Partnership ── */}
      <div className="border-y border-line bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                <Globe className="h-5 w-5 text-gold-dark" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-ink">
                  A Human Operations Partner for Restaurant Technology Providers
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Guest Squad can provide white-label customer support and human escalation services for
                  restaurant software companies, reservation platforms and AI receptionist providers
                  looking to extend their customer operations capabilities.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-gold-dark px-4 py-2.5 text-sm font-medium text-gold-dark transition-colors hover:bg-gold-dark hover:text-paper"
              >
                Discuss a Partnership <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQs ── */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading title="Restaurant Answering &amp; Reservations FAQs" />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </Section>

      {/* ── Final CTA ── */}
      <Section className="bg-ink text-paper">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-paper lg:text-4xl">
            Great Dining Experiences Start Before Guests Arrive.
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-paper/70">
            Give your guests a reliable point of contact while allowing your restaurant team to focus
            on delivering exceptional service. Whether you need after-hours answering, dedicated
            reservations support or centralized guest operations across multiple locations, Guest Squad
            can help build the right solution for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <RestaurantDiscoveryButton ctaLocation="final-cta" size="lg" className="shadow-lg shadow-gold/20" />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-paper/20 bg-paper/5 px-5 py-3 text-sm font-medium text-paper backdrop-blur-sm transition-all hover:border-paper/40 hover:bg-paper/10"
            >
              Request a Proposal <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-6 text-xs text-paper/40">
            Two-week trial available. Flexible coverage. Your existing technology.
          </p>
        </div>
      </Section>
    </>
  );
}
