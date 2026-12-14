import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, CalendarCheck, MessageSquare, Users, Coffee, ShoppingBag,
  Clock, FileText, Bot, Network, Building2, Utensils, Star, Wine,
  Umbrella, Truck, PartyPopper, ArrowRight, CheckCircle2, ShieldCheck,
  Layers, Settings2, BarChart3, Globe, Zap,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { RestaurantDiscoveryButton } from "@/components/site/restaurant-discovery-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { serviceSchema, breadcrumbSchema, faqSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

const PATH = "/services/restaurant-operations";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Outsource restaurant answering, reservations and guest communications with Guest Squad. Live human support, 24/7 coverage and dedicated remote staffing.",
    path: PATH,
    ogImage: `${SITE.url}/brand-assets/restaurant-answering-service-og.webp`,
    ogImageAlt: "Guest Squad — 24/7 restaurant answering service, reservations management and remote guest operations for restaurants and dining venues.",
  }),
  openGraph: {
    ...buildMetadata({
      title: "Restaurant Answering Service & Reservations | Guest Squad",
      description: "Outsource restaurant answering, reservations and guest communications with Guest Squad. Live human support, 24/7 coverage and dedicated remote staffing.",
      path: PATH,
    }).openGraph,
    title: "Restaurant Answering & Reservations Service | Guest Squad",
    description: "Fully managed guest communications, reservations and remote staffing for restaurants, dining venues and multi-location restaurant groups.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Answering & Reservations Service | Guest Squad",
    description: "Fully managed guest communications, reservations and remote staffing for restaurants, dining venues and multi-location restaurant groups.",
  },
  robots: { index: true, follow: true },
};

const SERVICES = [
  {
    icon: PhoneCall,
    title: "Restaurant Phone Answering Service",
    description:
      "Live human answering for incoming calls, general enquiries, opening hours, menu questions and guest requests using your restaurant's approved information and brand voice.",
  },
  {
    icon: CalendarCheck,
    title: "Outsourced Restaurant Reservations & Table Bookings",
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
    name: "Independent & Fine Dining Restaurants",
    description:
      "Personalized guest communications and reservation support that complements your restaurant's service standards.",
    image: "/images/restaurant/fine-dining.jpg",
  },
  {
    icon: Network,
    name: "Multi-Location Restaurant Groups",
    description:
      "Centralized customer communications and reservations across multiple venues, brands and locations.",
    image: "/images/restaurant/hero-dining.jpg",
  },
  {
    icon: Building2,
    name: "Hotel & Resort Restaurants",
    description:
      "Restaurant reservations and guest enquiries aligned with the wider hotel guest experience.",
    image: "/images/restaurant/hotel-restaurant.jpg",
  },
  {
    icon: Star,
    name: "Private Dining & Event Venues",
    description:
      "Dedicated enquiry handling for group bookings, celebrations, corporate events and private dining experiences.",
    image: "/images/restaurant/private-dining.jpg",
  },
  {
    icon: Wine,
    name: "Bars, Lounges & Rooftop Venues",
    description:
      "Support for table bookings, VIP enquiries, venue information and event-related guest communications.",
    image: "/images/restaurant/bar-lounge.jpg",
  },
  {
    icon: Umbrella,
    name: "Beach Clubs & Lifestyle Venues",
    description:
      "Manage guest enquiries, dining reservations and experience bookings while your team focuses on on-site service.",
    image: "/images/restaurant/beach-club.jpg",
  },
  {
    icon: Coffee,
    name: "Quick-Service & Takeaway Restaurants",
    description:
      "Support incoming order enquiries, customer communications and overflow phone coverage.",
    image: "/images/restaurant/quick-service.jpg",
  },
  {
    icon: Truck,
    name: "Catering & Banqueting Businesses",
    description:
      "Capture and qualify catering enquiries, coordinate customer follow-ups and assist with booking administration.",
    image: "/images/restaurant/private-dining.jpg",
  },
];

const PLATFORMS_RESERVATION = [
  "OpenTable", "Resy", "SevenRooms", "Tock", "TheFork",
  "Eat App", "Quandoo", "ResDiary", "TableCheck", "Zenchef",
];

const PLATFORMS_POS = [
  "Toast", "Square for Restaurants", "Lightspeed Restaurant", "Oracle MICROS",
];

const AI_ESCALATION = [
  "Complex reservations and special requests",
  "Private dining and high-value event enquiries",
  "Guest complaint handling and escalation",
  "Booking exceptions and amendments",
  "Human fallback for AI receptionists",
  "Coordination with restaurant managers",
];

const MANAGED_FEATURES = [
  "Independent restaurants and dining venues",
  "Restaurant groups with consistent standards",
  "After-hours and overflow requirements",
  "Operators seeking an outsourced reservations desk",
];

const STAFFING_FEATURES = [
  "High-volume restaurants",
  "Multi-location hospitality groups",
  "Dedicated reservations departments",
  "Businesses requiring assigned remote operational staff",
];

const STEPS = [
  { n: "01", title: "Discovery", body: "Understand your restaurant, locations, customer interaction volumes, coverage requirements and existing technology." },
  { n: "02", title: "Onboarding", body: "Document approved policies, menus, reservation procedures, communication standards and escalation rules." },
  { n: "03", title: "Two-Week Trial", body: "Evaluate the agreed service through a two-week trial and refine workflows based on operational feedback." },
  { n: "04", title: "Ongoing Operations", body: "Continue with the agreed managed service or dedicated staffing model, supported by supervision, reporting and ongoing quality improvement." },
];

const WHY_GS = [
  { icon: PhoneCall, title: "24/7 Live Human Support", body: "Real people answer your guest calls and reservation enquiries around the clock." },
  { icon: ShieldCheck, title: "Hospitality-Trained Teams", body: "Our teams are onboarded to your restaurant's brand, menus, policies and guest communication standards." },
  { icon: Network, title: "Multi-Location Coverage", body: "Centralized guest communications across multiple venues, brands and locations." },
  { icon: Settings2, title: "Technology-Independent", body: "We work with your existing reservation systems, POS and communication platforms." },
  { icon: Users, title: "Managed & Dedicated Models", body: "Choose a fully managed outcome-based service or build your own dedicated remote team." },
  { icon: Zap, title: "Two-Week Trial Available", body: "Evaluate the service through a structured trial before committing to an ongoing arrangement." },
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

export default function RestaurantOperationsPage() {
  const jsonLd = [
    {
      ...serviceSchema({
        name: "Restaurant Answering & Reservations Service",
        description:
          "Fully managed restaurant answering service, reservations management and remote guest operations for independent restaurants, dining venues and multi-location restaurant groups. Plans from $29.99/mo.",
        path: PATH,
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
      availableChannel: {
        "@type": "ServiceChannel",
        name: "Book a Restaurant Discovery Call",
        serviceUrl: `https://guestsquad.com${PATH}`,
      },
      offers: {
        "@type": "Offer",
        price: "29.99",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "29.99",
          priceCurrency: "USD",
          unitText: "MON",
        },
        description: "Entry-level restaurant answering plan. Pricing depends on coverage hours, call volumes and operational complexity.",
        availability: "https://schema.org/InStock",
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: "Restaurant Operations", path: PATH },
    ]),
    faqSchema(FAQS),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageViewTracker serviceName="restaurant-operations" />

      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Restaurant Operations", path: PATH }]} />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden border-b border-line bg-ink">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/restaurant/hero-dining.jpg"
            alt="Upscale restaurant dining room with elegant lighting and table settings"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
        </div>
        <div className="relative z-10 container py-20 md:py-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Restaurant &amp; Dining Operations
          </p>
          <h1 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-paper md:text-5xl lg:text-6xl">
            24/7 Restaurant Answering &amp; Reservations Service
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">
            Fully managed guest communications, reservations and remote operations for restaurants,
            dining venues and multi-location hospitality groups.
          </p>
          <p className="mt-4 max-w-xl text-sm font-medium tracking-wide text-paper/40 uppercase">
            Your guests deserve your attention. We&rsquo;ll take care of the calls, reservations and enquiries.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_hero">
              Book a Discovery Call
            </RestaurantDiscoveryButton>
          </div>
          <p className="mt-3 text-xs text-paper/40">Plans from $29.99/mo · Two-week trial available · No lock-in</p>
          <div className="mt-12 flex flex-wrap gap-8 border-t border-paper/15 pt-10">
            {[
              { stat: "24/7", label: "Live Human Support" },
              { stat: "Hospitality-Trained", label: "Teams" },
              { stat: "Multi-Location", label: "Coverage" },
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

      {/* ── AEO DEFINITION ── */}
      <div className="border-b border-line bg-paper py-5">
        <div className="container">
          <p className="text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Guest Squad</strong> is a specialised outsourcing provider offering 24/7 restaurant call answering, reservations management, omnichannel guest communications and remote operational staffing for independent restaurants, fine dining venues, multi-location restaurant groups and hospitality businesses.
          </p>
        </div>
      </div>

      {/* ── CHALLENGES ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Restaurants Work With Guest Squad"
          title="Focus on the Guests at Your Tables. We'll Handle the Rest."
          description="Running a restaurant means balancing exceptional guest experiences with incoming calls, reservation requests, event enquiries and customer communications. During busy service periods, your team cannot always give every enquiry the attention it deserves. Guest Squad provides a reliable extension of your front-of-house operations."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Missed Calls During Service", body: "Incoming calls can go unanswered when your restaurant is busiest, potentially resulting in lost bookings and enquiries." },
            { title: "Overloaded Front-of-House Teams", body: "Constant phone calls and messages can distract your hosts and managers from delivering exceptional in-person service." },
            { title: "Limited After-Hours Coverage", body: "Guests often make dining plans outside opening hours. Extend your availability without extending your on-site shifts." },
            { title: "Inconsistent Multi-Location Support", body: "Managing reservations and enquiries across multiple locations can create unnecessary complexity and inconsistent guest experiences." },
          ].map((card) => (
            <div key={card.title} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="mb-3 text-sm font-semibold text-ink">{card.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── SERVICES ── */}
      <Section id="our-services">
        <SectionHeading
          eyebrow="Our Services"
          title="Restaurant Call Center & Guest Operations Services"
          description="From the first reservation enquiry to post-visit guest communications, our remote teams support the customer-facing operations that keep your restaurant running smoothly."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            const card = (
              <div className="group flex flex-col gap-4 rounded-xl border border-line bg-paper p-6 transition-shadow hover:shadow-md h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
                  <Icon className="h-5 w-5 text-gold-dark" />
                </div>
                <div>
                  <p className="mb-2 text-sm font-semibold text-ink group-hover:text-gold-dark transition-colors">{svc.title}</p>
                  <p className="text-xs leading-relaxed text-ink-soft">{svc.description}</p>
                </div>
                {svc.link && (
                  <div className="mt-auto">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-dark">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                )}
              </div>
            );
            return svc.link ? (
              <Link key={svc.title} href={svc.link}>{card}</Link>
            ) : (
              <div key={svc.title}>{card}</div>
            );
          })}
        </div>
      </Section>

      {/* ── INDUSTRIES ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Built for Every Type of Dining Business"
          description="From independent fine dining venues to multi-location hospitality groups, our remote teams adapt to the operational requirements of each type of restaurant business."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div key={ind.name} className="group overflow-hidden rounded-xl border border-line bg-paper">
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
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

      {/* ── MULTI-LOCATION ── */}
      <section className="bg-ink py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                For Restaurant Groups
              </p>
              <h2 className="text-3xl font-medium leading-snug text-paper lg:text-4xl">
                One Reservations Desk. Every Location.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-paper/70">
                Centralize guest communications and reservations across your restaurant portfolio without maintaining a separate reservations team at every location. Guest Squad provides consistent service standards while respecting the individual policies, menus and booking requirements of each venue.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Centralized call handling across all venues",
                  "Location-specific reservation workflows and policies",
                  "Private dining and group enquiry management",
                  "Cross-location availability enquiries where authorized",
                  "Consistent guest communication standards",
                  "Consolidated reporting and performance oversight",
                  "Flexible coverage as new locations are added",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <RestaurantDiscoveryButton variant="gold" ctaLocation="restaurant_multilocation_cta">
                  Book a Discovery Call
                </RestaurantDiscoveryButton>
              </div>
            </div>
            <div className="rounded-2xl border border-paper/10 bg-paper/5 p-8">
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
                  <div key={loc} className="rounded-lg border border-paper/10 bg-paper/5 px-3 py-3 text-center">
                    <Utensils className="mx-auto mb-1.5 h-4 w-4 text-paper/40" />
                    <p className="text-xs text-paper/60">{loc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE DELIVERY ── */}
      <Section>
        <SectionHeading
          eyebrow="Flexible Service Delivery"
          title="Flexible Support for Your Restaurant Operations"
          description="Two engagement models designed around different restaurant operational requirements and staffing preferences."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Layers className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Fully Managed Restaurant Operations</p>
            <h3 className="text-lg font-medium text-ink">
              A supervised operations team managing your agreed guest communication and reservation workflows.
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
              <RestaurantDiscoveryButton variant="outline" size="sm" ctaLocation="restaurant_managed_cta">
                Discuss Managed Operations
              </RestaurantDiscoveryButton>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Users className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Dedicated Remote Staffing</p>
            <h3 className="text-lg font-medium text-ink">
              Dedicated remote personnel working within your restaurant&rsquo;s existing technology and operational structure.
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

      {/* ── AI HUMAN ESCALATION ── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10">
              <Bot className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Technology with a Human Touch</p>
            <h2 className="text-3xl font-medium leading-snug text-ink">
              Technology Handles the Routine. People Handle the Exceptional.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Restaurant automation can simplify reservations and routine guest enquiries. However, complex requests, sensitive conversations and exceptional circumstances still require human judgment.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad works alongside your existing restaurant technology and AI systems, providing the human support needed when automated workflows reach their limits.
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
          <div className="relative h-[420px] overflow-hidden rounded-2xl">
            <Image
              src="/images/restaurant/restaurant-agent.jpg"
              alt="Guest Squad hospitality agent handling restaurant guest calls and reservations"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-ink/10" />
            <div className="absolute bottom-3 left-4 rounded-lg bg-paper/90 px-3 py-1.5">
              <p className="text-xs font-semibold text-ink">Human escalation desk support</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── PLATFORMS ── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Your Systems. Our People."
              title="Work With Your Existing Restaurant Technology"
              description="Our teams can be trained on your restaurant's existing reservation systems, communication platforms and approved operational workflows during onboarding. You do not need to replace your current technology to work with Guest Squad."
            />
            <p className="mt-2 mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Reservation &amp; Guest Management</p>
            <div className="grid grid-cols-3 gap-3">
              {PLATFORMS_RESERVATION.map((p) => (
                <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">POS &amp; Order Management</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PLATFORMS_POS.map((p) => (
                <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Examples of industry platforms. System compatibility and training requirements are established during onboarding.
            </p>
          </div>
          <div className="relative hidden h-[400px] overflow-hidden rounded-2xl lg:block">
            <Image
              src="/images/restaurant/restaurant-reservation-tablet.jpg"
              alt="Restaurant manager viewing table plan and reservation system on tablet"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </Section>

      {/* ── WHY GUEST SQUAD ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="More Than a Restaurant Answering Service."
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

      {/* ── GETTING STARTED ── */}
      <Section>
        <SectionHeading eyebrow="Getting Started" title="Getting Started Is Simple" />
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

      {/* ── WHITE-LABEL PARTNERSHIP ── */}
      <div className="border-y border-line bg-surface">
        <div className="container py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10">
                <Globe className="h-5 w-5 text-gold-dark" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-ink">
                  A Human Operations Partner for Restaurant Technology Providers
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft max-w-2xl">
                  Guest Squad can provide white-label customer support and human escalation services for restaurant software companies, reservation platforms and AI receptionist providers looking to extend their customer operations capabilities.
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

      {/* ── FAQ ── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">Restaurant Answering &amp; Reservations FAQs</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">Next Step</p>
            <h3 className="text-xl font-medium text-ink mb-3">Discuss your restaurant operations</h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Tell us about your restaurant, locations, coverage requirements and existing technology. We&rsquo;ll scope the right arrangement for your business.
            </p>
            <RestaurantDiscoveryButton variant="gold" ctaLocation="restaurant_faq_cta" className="w-full justify-center">
              Book a Discovery Call
            </RestaurantDiscoveryButton>
            <p className="mt-4 text-xs text-ink-muted">✓ Plans from $29.99/mo · ✓ Two-week trial available · ✓ No lock-in</p>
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
                  <ArrowRight className="h-3 w-3" />Discuss your restaurant operations requirements
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── FINAL CTA ── */}
      <CtaSection
        title="Great Dining Experiences Start Before Guests Arrive."
        description="Give your guests a reliable point of contact while allowing your restaurant team to focus on delivering exceptional service. Plans from $29.99/mo. Whether you need after-hours answering, dedicated reservations support or centralized guest operations across multiple locations, Guest Squad can help."
        ctaElement={
          <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_cta_section">
            Book a Discovery Call
          </RestaurantDiscoveryButton>
        }
      />
    </>
  );
}
