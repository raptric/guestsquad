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
import { breadcrumbSchema, faqSchema, buildMetadata, webPageSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

const PATH = "/services/restaurant-operations";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    path: PATH,
    ogImage: `${SITE.url}/brand-assets/restaurant-answering-service-og.webp`,
    ogImageAlt: "Guest Squad restaurant answering service, table reservations and remote dining operations.",
  }),
  openGraph: {
    ...buildMetadata({
      title: "Restaurant Answering Service & Reservations | Guest Squad",
      description: "Live human restaurant answering, table reservations, private dining inquiries and centralized guest operations. Plans from $29.99/month, subject to service terms.",
      path: PATH,
    }).openGraph,
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description: "Live human restaurant answering, table reservations, private dining inquiries and centralized guest operations. Plans from $29.99/month, subject to service terms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Answering Service & Reservations | Guest Squad",
    description: "Live human restaurant answering, table reservations, private dining inquiries and centralized guest operations. Plans from $29.99/month, subject to service terms.",
  },
  robots: { index: true, follow: true },
};

const SERVICES = [
  {
    icon: PhoneCall,
    title: "Restaurant Phone Answering Service",
    description:
      "Our live human answering service for restaurants handles incoming calls, opening hours, menu inquiries, guest requests and missed-call recovery using your approved information and brand voice.",
    image: "/images/restaurant/restaurant-agent.jpg",
    imageAlt: "Human agent answering restaurant phone calls and guest inquiries",
  },
  {
    icon: CalendarCheck,
    title: "Outsourced Restaurant Reservations",
    description:
      "Our restaurant reservation management service handles availability checks, table bookings, party-size changes, cancellations, confirmations and waitlist communications. We assist with reservation reminders and approved deposit procedures to help improve table occupancy and reduce avoidable no-shows.",
    image: "/images/restaurant/fine-dining.jpg",
    imageAlt: "Fine dining restaurant table setting representing reservation management",
  },
  {
    icon: MessageSquare,
    title: "Guest Messaging & Virtual Reception",
    description:
      "Provide consistent restaurant virtual receptionist support across phone, email, WhatsApp, live chat and agreed messaging channels, including special occasions, guest preferences and routine pre-arrival inquiries.",
    image: "/images/restaurant/hotel-restaurant.jpg",
    imageAlt: "Restaurant reception representing virtual guest communications",
  },
  {
    icon: PartyPopper,
    title: "Private Dining & Event Sales Support",
    description:
      "Capture and qualify private dining, corporate event, group booking and catering inquiries. Collect dates, headcounts and budgets, check approved availability and coordinate proposal follow-ups with your sales team.",
    image: "/images/restaurant/private-dining.jpg",
    imageAlt: "Private dining room representing event inquiry management",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway & Order Support",
    description:
      "Our restaurant order-taking service handles approved phone orders, takeaway inquiries, menu modifiers, order confirmations and order status updates using authorized menus, POS systems and ordering procedures.",
    image: "/images/restaurant/quick-service.jpg",
    imageAlt: "Quick service restaurant representing takeaway order support",
  },
  {
    icon: Clock,
    title: "After-Hours & Peak-Hour Overflow",
    description:
      "Extend your existing restaurant team's availability during lunch and dinner service, weekends, holidays and outside normal opening hours.",
    image: "/images/restaurant/bar-lounge.jpg",
    imageAlt: "Restaurant bar representing after-hours guest coverage",
  },
  {
    icon: FileText,
    title: "Guest Relations & Back-Office Support",
    description:
      "Assist with guest feedback, complaint triage, lost property inquiries, reservation administration, customer follow-ups and operational reporting.",
    image: "/images/restaurant/restaurant-reservation-tablet.jpg",
    imageAlt: "Restaurant manager reviewing reservation administration on tablet",
  },
  {
    icon: Bot,
    title: "AI Human Fallback",
    description:
      "Provide trained human assistance when restaurant AI receptionists and automated reservation systems encounter complex bookings, sensitive requests or operational exceptions.",
    image: "/images/restaurant/beach-club.jpg",
    imageAlt: "Lifestyle dining venue representing AI human escalation support",
    link: { href: "/services/ai-human-escalation", label: "AI human escalation service" },
  },
];

const INDUSTRIES = [
  {
    icon: Utensils,
    title: "Independent & Fine Dining Restaurants",
    description:
      "Capture table bookings and provide personalized guest communications while your hosts and managers focus on delivering exceptional dining experiences.",
    image: "/images/restaurant/fine-dining.jpg",
  },
  {
    icon: Network,
    title: "Multi-Location Restaurant Groups",
    description:
      "Centralize reservations, guest communications and customer support across multiple venues, brands and locations.",
    image: "/images/restaurant/hero-dining.jpg",
  },
  {
    icon: Building2,
    title: "Hotel & Resort Restaurants",
    description:
      "Manage dining reservations, guest inquiries and restaurant communications in alignment with the wider hotel guest experience.",
    image: "/images/restaurant/hotel-restaurant.jpg",
  },
  {
    icon: Star,
    title: "Private Dining & Event Venues",
    description:
      "Capture and qualify group bookings, corporate events, celebrations and private dining opportunities through dedicated inquiry handling and follow-up.",
    image: "/images/restaurant/private-dining.jpg",
  },
  {
    icon: Wine,
    title: "Bars, Lounges & Rooftop Venues",
    description:
      "Support table reservations, VIP inquiries, venue information and event-related guest communications during busy operating periods.",
    image: "/images/restaurant/bar-lounge.jpg",
  },
  {
    icon: Umbrella,
    title: "Beach Clubs & Lifestyle Venues",
    description:
      "Coordinate dining reservations, experience bookings and guest inquiries while your on-site team focuses on service delivery.",
    image: "/images/restaurant/beach-club.jpg",
  },
  {
    icon: Coffee,
    title: "Quick-Service & Takeaway Restaurants",
    description:
      "Support peak-hour phone coverage, takeaway order inquiries, approved order-taking and customer communications.",
    image: "/images/restaurant/quick-service.jpg",
  },
  {
    icon: Truck,
    title: "Catering & Banqueting Businesses",
    description:
      "Capture catering opportunities, qualify event requirements, coordinate customer follow-ups and assist with booking administration.",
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
  "Private dining and high-value event inquiries",
  "Guest complaint handling",
  "Booking exceptions and amendments",
  "AI-to-human handoffs",
  "Coordination with restaurant managers",
];

const MANAGED_FEATURES = [
  "Shared after-hours and overflow coverage",
  "Independent restaurants and dining venues",
  "Centralized reservation support",
  "Multi-location restaurant operations",
];

const STAFFING_FEATURES = [
  "High-volume restaurant groups",
  "Dedicated restaurant reservation departments",
  "Private dining and event inquiry teams",
  "Businesses requiring assigned remote operational personnel",
];

const WHY_GS = [
  { icon: PhoneCall, title: "24/7 Live Human Support", body: "Real people answer your guest calls and reservation inquiries around the clock." },
  { icon: ShieldCheck, title: "Restaurant-Specific Agent Training", body: "Our teams are onboarded to your restaurant's brand, menus, policies and guest communication standards." },
  { icon: Network, title: "Brand-Aligned Guest Communications", body: "Agents represent your restaurant's voice and service standards across all agreed channels." },
  { icon: BarChart3, title: "Managed Quality & Reporting", body: "Operational oversight, quality management and regular reporting on agreed service performance." },
  { icon: Settings2, title: "Existing Technology Compatibility", body: "We work with your existing reservation systems, POS and communication platforms." },
  { icon: Zap, title: "Flexible Coverage & Trial Options", body: "Choose shared, managed or dedicated coverage. A two-week trial is available." },
];

const FAQS = [
  {
    q: "What is a restaurant answering service?",
    a: "A restaurant answering service handles guest calls on behalf of restaurants. Guest Squad provides live human telephone answering, table reservation assistance, guest communications and private dining inquiry support using approved restaurant procedures.",
  },
  {
    q: "Can Guest Squad manage table reservations directly?",
    a: "Yes. With authorized access and suitable workflows, our agents can manage availability checks, new table bookings, amendments, cancellations, confirmations and reservation follow-ups within your existing reservation system.",
  },
  {
    q: "Do you provide 24/7 restaurant answering?",
    a: "Yes. Guest Squad offers flexible shared and managed coverage, including peak-hour overflow, after-hours, weekends and round-the-clock support, according to your agreed service plan.",
  },
  {
    q: "Can you support multiple restaurant locations?",
    a: "Yes. Guest Squad provides centralized restaurant reservations and guest communications across multiple venues, following each location's approved menus, booking policies and operational procedures.",
  },
  {
    q: "Can you handle private dining and catering inquiries?",
    a: "Yes. Our agents can capture and qualify event inquiries, collect dates, headcounts and budgets, check approved availability and coordinate follow-ups with your restaurant's designated sales team.",
  },
  {
    q: "How do you handle food allergies and dietary inquiries?",
    a: "Our agents follow restaurant-approved information and procedures. Allergy-sensitive inquiries and uncertain ingredient information are escalated to authorized restaurant staff. Agents do not independently guarantee allergen safety.",
  },
  {
    q: "How much does restaurant answering cost, and is a trial available?",
    a: "Restaurant answering plans start from $29.99 per month for eligible entry-level workflows with a limited monthly call allowance. Final pricing depends on coverage, interaction volumes, locations and operational requirements. Full service terms are agreed before activation. A two-week trial is available.",
  },
];

export default function RestaurantOperationsPage() {
  const serviceEntity = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${PATH}#service`,
    name: "Restaurant Answering Service & Reservations",
    serviceType: "Outsourced Restaurant Answering, Reservations and Guest Operations",
    category: "Hospitality call center",
    description:
      "Guest Squad provides live human restaurant answering, table reservations, private dining inquiry support and remote guest operations for independent restaurants, dining venues and multi-location restaurant groups.",
    url: `${SITE.url}${PATH}`,
    provider: { "@id": `${SITE.url}/#organization` },
    brand: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Ireland" },
    ],
    audience: [
      { "@type": "BusinessAudience", audienceType: "Independent Restaurants" },
      { "@type": "BusinessAudience", audienceType: "Fine Dining Venues" },
      { "@type": "BusinessAudience", audienceType: "Multi-Location Restaurant Groups" },
      { "@type": "BusinessAudience", audienceType: "Hotel and Resort Restaurants" },
      { "@type": "BusinessAudience", audienceType: "Private Dining and Event Venues" },
      { "@type": "BusinessAudience", audienceType: "Bars, Lounges and Rooftop Venues" },
      { "@type": "BusinessAudience", audienceType: "Beach Clubs and Lifestyle Venues" },
      { "@type": "BusinessAudience", audienceType: "Quick-Service and Takeaway Restaurants" },
      { "@type": "BusinessAudience", audienceType: "Catering and Banqueting Businesses" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      name: "Book a Restaurant Discovery Call",
      serviceUrl: `${SITE.url}/contact`,
    },
  };

  const webPage = webPageSchema({
    path: PATH,
    name: "Restaurant Answering Service & Reservations | Guest Squad",
    description:
      "Capture more table bookings with 24/7 restaurant answering services, live reservation support, private dining inquiry management and guest communications.",
    dateModified: "2026-12-14",
    mainEntityId: `${SITE.url}${PATH}#service`,
    primaryImageUrl: `${SITE.url}/images/restaurant/hero-dining.jpg`,
    primaryImageAlt: "Upscale restaurant dining room with elegant lighting and table settings",
  });

  const jsonLd = [
    serviceEntity,
    webPage,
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
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Restaurant &amp; Dining Operations Outsourcing
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              24/7 Restaurant Answering Service &amp; Reservations
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Capture more table bookings, private dining inquiries and guest opportunities without interrupting your front-of-house team.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Hospitality-trained human agents handle restaurant calls, table reservations and guest communications using your existing systems and approved procedures.
            </p>
            <p className="mt-4 text-sm font-medium uppercase tracking-wide text-ink-muted">
              Your team serves the guests. We handle the inquiries.
            </p>
            <div className="mt-8">
              <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_hero">
                Book a Discovery Call
              </RestaurantDiscoveryButton>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Plans from $29.99/month* · Two-week trial available · No long-term commitment
            </p>
            <p className="mt-1 text-xs text-ink-muted/70">
              *Entry-level plan includes a limited monthly call allowance. Agreed workflows, coverage and service terms apply.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
            <Image
              src="/images/restaurant/hero-dining.jpg"
              alt="Upscale restaurant dining room with elegant lighting and table settings"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* ── TRUST STRIP ── */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { title: "24/7 Human Support", body: "Round-the-clock restaurant coverage." },
              { title: "Hospitality-Trained Teams", body: "Agents trained to your brand standards." },
              { title: "Multi-Location Coverage", body: "Centralized support across venues." },
              { title: "Two-Week Trial Available", body: "Evaluate coverage before committing." },
            ].map((item) => (
              <div key={item.title} className="text-center sm:text-left">
                <p className="text-sm font-semibold text-paper">{item.title}</p>
                <p className="mt-1 text-xs text-paper/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AEO DEFINITION ── */}
      <div className="border-b border-line bg-paper py-5">
        <div className="container">
          <p className="text-sm leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Guest Squad</strong> provides outsourced restaurant answering services, table reservations, private dining inquiry support and remote guest operations for independent restaurants, dining venues and multi-location restaurant groups. Our agents work within your approved systems and procedures to capture commercial opportunities and support your front-of-house team.
          </p>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <Section id="our-services" surface>
        <SectionHeading
          eyebrow="Our Services"
          title="Restaurant Call Center & Guest Operations Services"
          description="From the first table booking to post-visit guest communications, our outsourced teams help restaurants capture revenue opportunities, reduce front-of-house interruptions and maintain consistent customer support."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            const card = (
              <article className="group overflow-hidden rounded-xl border border-line bg-paper transition-shadow hover:shadow-sm">
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-paper/90 shadow-sm" aria-hidden="true">
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-ink">{svc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{svc.description}</p>
                  {svc.link && (
                    <span className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                      {svc.link.label} &rarr;
                    </span>
                  )}
                </div>
              </article>
            );
            return svc.link ? (
              <Link key={svc.title} href={svc.link.href}>{card}</Link>
            ) : (
              <div key={svc.title}>{card}</div>
            );
          })}
        </div>
        <p className="mt-8 text-xs leading-relaxed text-ink-muted max-w-3xl">
          All reservation, ordering and payment-related activities follow approved restaurant workflows and authorized system access. Allergy-sensitive inquiries and uncertain ingredient information are escalated to designated restaurant staff. Agents do not independently guarantee allergen safety or process payment card information through unapproved systems.
        </p>
      </Section>

      {/* ── INDUSTRIES ── */}
      <Section>
        <SectionHeading
          eyebrow="Industries Served"
          title="Customer Support for Restaurants & Dining Venues"
          description="From independent fine dining venues to multi-location hospitality groups, our remote teams adapt to the operational requirements of each type of restaurant business."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <article key={ind.title} className="group overflow-hidden rounded-xl border border-line bg-paper">
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-paper/90 shadow-sm" aria-hidden="true">
                    <Icon className="h-4 w-4 text-gold-dark" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-semibold text-ink">{ind.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{ind.description}</p>
                </div>
              </article>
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
                Centralized Restaurant Reservations for Every Location
              </h2>
              <p className="mt-2 text-base font-medium text-paper/60">One Reservations Desk. Every Location.</p>
              <p className="mt-5 text-sm leading-relaxed text-paper/70">
                Guest Squad provides centralized restaurant reservations and guest communications across multi-location restaurant groups. Manage incoming inquiries, table availability and booking workflows from one outsourced operations desk without maintaining separate reservation teams at every venue.
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Centralized call handling across all venues",
                  "Location-specific menus, booking policies and reservation workflows",
                  "Private dining and group inquiry management",
                  "Cross-location availability and alternative venue assistance, where authorized",
                  "Consistent guest communication standards",
                  "Consolidated reporting and operational oversight",
                  "Flexible coverage as additional locations are added",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-paper/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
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
                  <Network className="mx-auto mb-2 h-8 w-8 text-gold" aria-hidden="true" />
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
                    <Utensils className="mx-auto mb-1.5 h-4 w-4 text-paper/40" aria-hidden="true" />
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
          description="Choose flexible shared coverage, fully managed restaurant operations or dedicated remote staffing according to your guest volumes and operational requirements."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-7">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Layers className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Fully Managed Restaurant Operations</h3>
            <p className="text-lg font-medium text-ink">
              A Guest Squad-supervised operations team managing your agreed restaurant answering, reservation and guest communication workflows.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {MANAGED_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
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
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Users className="h-5 w-5 text-gold-dark" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-2">Dedicated Remote Staffing</h3>
            <p className="text-lg font-medium text-ink">
              Dedicated restaurant receptionists, reservation agents, virtual assistants and remote administrative personnel working exclusively for your business within your approved operational structure.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {STAFFING_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-muted">
              Managed operations are supervised by Guest Squad. Dedicated staffing personnel work within your agreed operational direction.
            </p>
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
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
              <Bot className="h-5 w-5 text-gold-dark" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Technology with a Human Touch</p>
            <h2 className="text-3xl font-medium leading-snug text-ink">
              Human Backup for Restaurant AI &amp; Automation
            </h2>
            <p className="mt-2 text-base font-medium text-ink-soft">Technology Handles the Routine. People Handle the Exceptional.</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad provides live human fallback for restaurant AI receptionists and automated guest communication systems. Our trained agents assist with complex reservations, high-value dining inquiries and sensitive guest requests when automated workflows require human intervention.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {AI_ESCALATION.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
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
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Our agents can be trained on your existing reservation systems, POS and communication platforms, subject to confirmed compatibility and authorized access. Training requirements and system permissions are confirmed before live coverage begins.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              In most cases, you can retain your existing restaurant telephone number through compatible call forwarding or telephone routing. Technical requirements are confirmed during onboarding.
            </p>
            <h3 className="mt-6 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Reservation &amp; Guest Management Systems</h3>
            <div className="grid grid-cols-3 gap-3">
              {PLATFORMS_RESERVATION.map((p) => (
                <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-5 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">POS &amp; Order Management Systems</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PLATFORMS_POS.map((p) => (
                <div key={p} className="flex items-center justify-center rounded-lg border border-line bg-surface px-2 py-3 text-center">
                  <p className="text-xs font-medium text-ink leading-tight">{p}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-5 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">Private Dining &amp; Event Management</h3>
            <p className="text-xs text-ink-muted">
              Agents can also be trained on event inquiry and sales management platforms such as Tripleseat, where authorized workflows can be established. All named platforms are industry examples subject to compatibility verification. No official partnerships or native integrations are implied.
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

      {/* ── WHITE-LABEL PARTNERSHIP ── */}
      <div className="border-y border-line bg-surface">
        <div className="container py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
                <Globe className="h-5 w-5 text-gold-dark" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-ink">
                  White-Label Human Support for Restaurant Technology Providers
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft max-w-2xl">
                  Add trained human customer support to your restaurant AI receptionist, reservation platform or hospitality technology solution. Partner capabilities may include branded guest communications, human escalation, shared or dedicated remote agents, multi-location support, agreed service levels and operational reporting.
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

      {/* ── WHY GUEST SQUAD ── */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Built Around Your Restaurant's Service Standards"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_GS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4 rounded-xl border border-line bg-paper p-6">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-dark/10" aria-hidden="true">
                  <Icon className="h-4 w-4 text-gold-dark" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 rounded-xl border border-line bg-paper px-6 py-4">
          <p className="text-sm text-ink-soft text-center">
            Trusted by our customers —{" "}
            <a
              href="https://www.trustpilot.com/review/guestsquad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-dark underline underline-offset-2 hover:text-gold"
            >
              read our reviews on Trustpilot
            </a>
          </p>
        </div>
      </Section>

      {/* ── COMMERCIAL OFFER ── */}
      <section id="restaurant-offer" className="bg-[#0F172A] py-16 md:py-20">
        <div className="container">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Affordable Restaurant Support
              </p>
              <h2 className="text-3xl font-medium leading-snug text-paper lg:text-4xl">
                More Bookings. Less Overhead.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-paper/70">
                Professional human restaurant answering and reservation support without the expense of a full-time receptionist.
              </p>
              <p className="mt-3 text-sm text-paper/50">Available service capabilities include:</p>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  "Live human restaurant answering",
                  "Table reservations and guest inquiries",
                  "Flexible after-hours and peak-hour overflow coverage",
                  "Private dining and event inquiry support",
                  "Two-week trial available",
                  "No long-term commitment",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-paper/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-paper/10 bg-paper/5 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Plans starting from</p>
              <p className="mt-2 text-5xl font-semibold text-paper">$29.99<span className="text-2xl font-normal text-paper/60">/month*</span></p>
              <p className="mt-3 text-sm text-paper/60">Flexible coverage. Agreed workflows. Transparent commercial terms.</p>
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-paper/70">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  Two-week trial available
                </div>
                <div className="flex items-center gap-2 text-sm text-paper/70">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  No long-term commitment
                </div>
                <div className="flex items-center gap-2 text-sm text-paper/70">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  Pricing agreed before activation
                </div>
              </div>
              <div className="mt-6">
                <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_offer_cta">
                  Book a Discovery Call
                </RestaurantDiscoveryButton>
              </div>
              <p className="mt-4 text-xs text-paper/40">
                *Entry-level plan includes a limited monthly call allowance. Eligibility, agreed workflows, coverage and service terms apply. Full pricing and included allowances are agreed before signup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── GETTING STARTED ── */}
      <Section>
        <SectionHeading eyebrow="Getting Started" title="Getting Started Is Simple" align="center" />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 list-none">
          {[
            {
              n: "01", title: "Discovery",
              body: "Discuss your restaurant locations, customer volumes, operating hours, reservation requirements and existing technology. Confirm the service scope, entry-plan eligibility, included allowances and complete commercial terms.",
            },
            {
              n: "02", title: "Onboarding",
              body: "Train agents on approved menus, reservation procedures, communication standards, payment processes and escalation policies.",
            },
            {
              n: "03", title: "Two-Week Trial",
              body: "Evaluate agreed live coverage through a two-week trial and refine workflows based on operational feedback.",
            },
            {
              n: "04", title: "Ongoing Operations",
              body: "Continue with the agreed managed service or dedicated staffing model, supported by reporting, supervision and ongoing quality improvement.",
            },
          ].map((s) => (
            <li key={s.n} className="rounded-xl border border-line bg-paper p-6">
              <p className="text-3xl font-light text-gold-dark/40" aria-hidden="true">{s.n}</p>
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── REVIEW STRIP ── */}
      <section className="border-y border-white/10 bg-ink">
        <div className="container py-5">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <div className="flex -space-x-2">
              {[
                { initials: "GM", bg: "bg-paper/20" },
                { initials: "OP", bg: "bg-gold/30" },
                { initials: "MG", bg: "bg-paper/15" },
                { initials: "OW", bg: "bg-gold/20" },
              ].map((av) => (
                <div key={av.initials} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink ${av.bg}`}>
                  <span className="text-[10px] font-semibold text-paper">{av.initials}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-paper/70">
              Trusted by our customers —{" "}
              <a
                href="https://www.trustpilot.com/review/guestsquad.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-dark underline underline-offset-2 hover:text-gold"
              >
                read our reviews on Trustpilot
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-xl border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Frequently Asked Questions</p>
            <h2 className="text-2xl font-medium text-ink">FAQs About Restaurant Answering &amp; Reservations</h2>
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
            <RestaurantDiscoveryButton variant="gold" ctaLocation="restaurant_faq_cta">
              Book a Discovery Call
            </RestaurantDiscoveryButton>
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
        description="Capture more table bookings, maintain guest availability and reduce interruptions to your front-of-house team with live human restaurant answering and reservations support. Plans from $29.99/month* · Two-week trial available"
        ctaElement={
          <RestaurantDiscoveryButton variant="gold" size="lg" ctaLocation="restaurant_cta_section">
            Book a Discovery Call
          </RestaurantDiscoveryButton>
        }
      />
    </>
  );
}
