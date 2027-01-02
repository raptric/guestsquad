import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { CtaSection } from "@/components/site/cta-section";
import { DownloadGate } from "@/components/site/download-gate";
import { buildMetadata, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Guest Operations Resources",
  description:
    "Practical hotel guides, comparisons, a missed booking calculator, checklists and SOP templates for guest calls, messages and front desk coverage.",
  path: "/resources",
});

const RESOURCES_FAQS = [
  {
    q: "Which resource should a hotel start with?",
    a: "Start with the [missed booking calculator](/resources/missed-booking-calculator) to estimate the revenue at stake. Then use the Coverage Gap Assessment or the [after-hours checklist](/resources/after-hours-hotel-support-checklist) to see which calls, messages and OTA inboxes need coverage first.",
  },
  {
    q: "Which resource compares human support with AI voice agents?",
    a: "The [hotel answering service vs AI voice guide](/resources/hotel-answering-service-vs-ai-voice) compares human guest support with AI voice tools for reservation calls, guest questions, escalations and after-hours situations where judgment matters.",
  },
  {
    q: "Which resource helps with Booking.com and Expedia messages?",
    a: "The [Booking.com and Expedia message checklist](/resources/booking-com-message-support) helps you set OTA response standards, reply types, escalation rules and inbox coverage.",
  },
  {
    q: "Can these resources help before requesting a quote?",
    a: "Yes. They help you understand missed revenue, after-hours gaps, OTA inbox standards and messaging SOPs before you speak to us, so the conversation starts from your own numbers.",
  },
  {
    q: "Are the templates free?",
    a: "Yes. Some downloads ask for a short form before access.",
  },
];

type Card = {
  href: string;
  type: "Guide" | "Comparison" | "Buying Guide" | "Calculator" | "Checklist" | "Template" | "Assessment" | "Report";
  topic: string;
  title: string;
  body: string;
  action: string;
  download?: { asset: string; pdf: string; label: string };
};

type Group = { id: string; heading: string; intro: string; service: { href: string; label: string }[]; cards: Card[] };

const GROUPS: Group[] = [
  {
    id: "choosing",
    heading: "Choosing a hotel answering service",
    intro: "Work out what you need, what it costs and which providers to shortlist.",
    service: [
      { href: "/services/hotel-answering-service", label: "Hotel answering service" },
    ],
    cards: [
      { href: "/resources/outsourced-hotel-reservation-vs-in-house", type: "Buying Guide", topic: "Reservations", title: "In-House vs. Outsourced Hotel Reservations", body: "Compare three ways to manage reservation demand, booking permissions and coverage.", action: "Read the guide" },
      { href: "/resources/how-to-choose-hotel-reservation-call-center", type: "Buying Guide", topic: "Reservations", title: "How to Choose a Hotel Reservation Call Center in 2027", body: "Five practical tests for accurate rates, direct bookings, cross-property coverage, exceptions and reporting.", action: "Read the guide" },
      { href: "/resources/how-to-choose-hotel-answering-service", type: "Buying Guide", topic: "Provider selection", title: "How to Choose a Hotel Answering Service: 8 Questions to Ask", body: "Questions on PMS access, reservations, escalation, coverage and pricing to put to any provider.", action: "Read the buying guide" },
      { href: "/resources/best-hotel-answering-services", type: "Comparison", topic: "Providers", title: "6 Hotel Answering Services Compared", body: "What six providers publish about reservations, channels, coverage and pricing, with sources.", action: "Compare providers" },
      { href: "/resources/best-hotel-and-vacation-rental-answering-services", type: "Comparison", topic: "Hotels and rentals", title: "6 Best Hotel and Vacation Rental Answering Services", body: "Compare providers for mixed hospitality portfolios by calls, bookings, guest messaging and pricing.", action: "Compare providers" },
      { href: "/resources/vacation-rental-answering-service-cost", type: "Buying Guide", topic: "Vacation rentals", title: "How Much Does a Vacation Rental Answering Service Cost?", body: "Compare published prices, per-listing fees and fixed monthly guest support.", action: "Check the costs" },
      { href: "/resources/airbnb-virtual-assistant-vs-managed-guest-support", type: "Buying Guide", topic: "Vacation rentals", title: "Airbnb Virtual Assistant vs. Managed Guest Support", body: "Compare staffing costs, supervision and guest coverage to choose the right outsourcing model for your vacation rental business.", action: "Read guide" },
      { href: "/resources/dedicated-hotel-staff-vs-managed-operations", type: "Buying Guide", topic: "Operating models", title: "Dedicated Hotel Staffing vs. Managed Guest Operations", body: "Compare costs, supervision and guest coverage to choose the right outsourcing model for your hotel.", action: "Read guide" },
      { href: "/resources/hotel-answering-service-cost", type: "Guide", topic: "Pricing", title: "How Much Does an Answering Service Cost for a Hotel?", body: "Pricing models, published rates and the fees to ask about before you sign.", action: "Check the costs" },
      { href: "/resources/hotel-answering-service-vs-call-center", type: "Comparison", topic: "Service models", title: "Hotel Answering Service vs. Generic Call Center", body: "Compare hotel answering services and call centers by hospitality training, property knowledge, system access and operational responsibilities.", action: "See the differences" },
      { href: "/resources/hotel-answering-service-vs-ai-voice", type: "Comparison", topic: "AI and human support", title: "Hotel Answering Service vs. AI Voice Agent", body: "Compare human hotel answering services and AI voice agents by reservation handling, guest communication, system integrations, escalation and total operating cost.", action: "Compare human and AI" },
      { href: "/resources/what-does-a-hotel-answering-service-handle", type: "Guide", topic: "Call handling", title: "What Does a Hotel Answering Service Handle?", body: "Follow 10 guest calls to see what a remote agent can resolve and when local staff step in.", action: "See the call examples" },
    ],
  },
  {
    id: "front-desk",
    heading: "Improving hotel front desk coverage",
    intro: "Cover busy periods, nights and weekends without losing track of open requests.",
    service: [
      { href: "/services/after-hours-support", label: "After-hours support" },
      { href: "/services/reservation-support", label: "Reservation support" },
      { href: "/services/central-reservations", label: "Central reservations" },
    ],
    cards: [
      { href: "/resources/hotel-front-desk-staffing-cost", type: "Guide", topic: "Staffing costs", title: "How Much Does It Cost to Staff a Hotel Front Desk 24/7?", body: "Compare reception wages, employment expenses and overnight staffing costs with outsourced guest support.", action: "Read guide" },
      { href: "/resources/hotel-front-desk-overflow-support", type: "Guide", topic: "Overflow", title: "Hotel Front Desk Overflow: When to Outsource and What to Keep In-House", body: "Plan call routing, divide remote and on-site duties and decide what to measure.", action: "Plan overflow coverage" },
      { href: "/resources/after-hours-hotel-support-checklist", type: "Checklist", topic: "After hours", title: "After-Hours Hotel Front Desk Support: A Practical Checklist", body: "Check your overnight call handling, emergency escalation and morning handover.", action: "Review your overnight setup" },
    ],
  },
  {
    id: "messaging",
    heading: "Guest messaging and OTA operations",
    intro: "Set ownership and standards for messages and OTA inboxes.",
    service: [
      { href: "/services/guest-messaging", label: "Guest messaging" },
      { href: "/services/ota-inbox-management", label: "OTA inbox management" },
      { href: "/services/vacation-rental-answering-service", label: "Vacation rental answering service" },
    ],
    cards: [
      { href: "/resources/booking-com-message-support", type: "Checklist", topic: "OTA inboxes", title: "Booking.com and Expedia Message Support Checklist", body: "Set reply types, escalation rules and inbox ownership for OTA messages.", action: "Organize your OTA inboxes" },
      { href: "/resources/hotel-guest-messaging-sop-template", type: "Template", topic: "Guest messaging", title: "Hotel Guest Messaging SOP Template", body: "Write down channels, response targets, tone, escalation and logging for your team.", action: "Build your messaging SOP" },
    ],
  },
  {
    id: "tools",
    heading: "Calculators and assessments",
    intro: "The calculator runs in your browser. The assessment is a PDF you complete yourself.",
    service: [
    ],
    cards: [
      { href: "/resources/missed-booking-calculator", type: "Calculator", topic: "Revenue", title: "Missed Booking Revenue Calculator", body: "Estimate potential booking revenue using missed reservation inquiries, average booking value, estimated conversion rate and assumed recovery rate.", action: "Open the calculator" },
      { href: "", type: "Assessment", topic: "Coverage", title: "Guest Coverage Gap Assessment", body: "A downloadable worksheet for finding uncovered hours, channels and escalation blind spots.", action: "", download: { asset: "coverage-gap-assessment", pdf: "/downloads/coverage-gap-assessment.pdf", label: "Download the assessment" } },
    ],
  },
  {
    id: "downloads",
    heading: "Downloadable operational resources",
    intro: "Printable PDFs for your team. Some downloads ask for a short form first.",
    service: [
    ],
    cards: [
      { href: "", type: "Checklist", topic: "OTA inboxes", title: "OTA Inbox Response Checklist (PDF)", body: "A working checklist for inbox access, response ownership and escalation.", action: "", download: { asset: "ota-inbox-response-checklist", pdf: "/downloads/ota-inbox-response-checklist.pdf", label: "Download the OTA checklist" } },
      { href: "", type: "Checklist", topic: "After hours", title: "After-Hours Guest Coverage Checklist (PDF)", body: "Record overnight contacts, emergency steps and the morning handover.", action: "", download: { asset: "after-hours-checklist", pdf: "/downloads/after-hours-checklist.pdf", label: "Download the after-hours checklist" } },
      { href: "", type: "Template", topic: "Guest messaging", title: "Hotel Guest Messaging SOP (PDF)", body: "A fill-in SOP covering channels, brand voice, scenarios, escalation and logging.", action: "", download: { asset: "guest-messaging-sop", pdf: "/downloads/guest-messaging-sop.pdf", label: "Download the SOP" } },
      { href: "", type: "Report", topic: "Reporting", title: "Sample Guest Operations Report (PDF)", body: "See a reporting format: calls handled, OTA replies, escalations and recommendations.", action: "", download: { asset: "sample-weekly-report", pdf: "/downloads/sample-weekly-report.pdf", label: "Download the sample report" } },
    ],
  },
];

const LINKED_CARDS = GROUPS.flatMap((g) => g.cards).filter((c) => c.href);

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Hotel Guest Operations Resources | Guest Squad",
            description: "Practical hotel guides, comparisons, a missed booking calculator, checklists and SOP templates for guest calls, messages and front desk coverage.",
            path: "/resources",
            pageType: "CollectionPage",
            primaryImageUrl: "https://guestsquad.com/brand-assets/og-image.jpg",
            primaryImageAlt: "Guest Squad resources — hotel guest coverage guides and checklists",
            about: { "@id": "https://guestsquad.com/#organization" },
            mainEntityId: "https://guestsquad.com/resources#itemlist",
            audienceTypes: ["Independent Hotel","Boutique Hotel","Inn","Resort","Serviced Apartment","Aparthotel","Airbnb Host","Vrbo Host","Short-Term Rental Operator","Vacation Rental Operator","Vacation Rental Property Manager"],
            mentions: [
              { "@type": "Organization", "name": "Booking.com" },
              { "@type": "Organization", "name": "Expedia" },
              { "@type": "Organization", "name": "Airbnb" },
            ],
          }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${SITE.url}/resources#itemlist`,
            name: "Guest Squad Hotel Resources",
            url: `${SITE.url}/resources`,
            itemListElement: LINKED_CARDS.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.title,
              url: `${SITE.url}${c.href}`,
            })),
          },
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }]),
          faqSchema(RESOURCES_FAQS),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }]} />

      {/* Hero */}
      <PageHero
        eyebrow="Resources"
        title="Hotel Guest Operations Resources"
        description="Practical guides, calculators, checklists and operating templates for hotel owners and hospitality teams evaluating guest communication, reservation support, front desk coverage and outsourced guest operations."
      />

      <nav aria-label="Resource topics" className="border-b border-line bg-[#F4F3F1]">
        <ul className="container flex flex-wrap gap-2 py-5">
          {GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-block rounded-full border border-[#E5E0D8] bg-paper px-4 py-2 text-sm text-ink-soft hover:border-gold/50 hover:text-ink">
                {g.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {GROUPS.map((g, i) => (
        <Section key={g.id} id={g.id} compact className={i % 2 ? "bg-[#F4F3F1]" : undefined}>
          <SectionHeading title={g.heading} description={g.intro} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.cards.map((c) => (
              <div key={c.title} className="flex flex-col rounded-lg border border-line bg-paper p-6">
                <p className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-surface px-2 py-1 font-medium text-ink-muted">{c.type}</span>
                  <span className="text-ink-muted">{c.topic}</span>
                </p>
                <h3 className="mt-4 text-sm font-medium text-ink">{c.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                <div className="mt-5">
                  {c.download ? (
                    <DownloadGate asset={c.download.asset} pdfHref={c.download.pdf} ctaLabel={c.download.label} block />
                  ) : (
                    <Link href={c.href} className="text-sm font-medium text-gold-dark underline underline-offset-4 hover:text-gold">
                      {c.action}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          {g.service.length > 0 && (
            <p className="mt-6 text-sm text-ink-soft">
              Related services:{" "}
              {g.service.map((sv, n) => (
                <span key={sv.href}>
                  {n > 0 && ", "}
                  <Link href={sv.href} className="text-gold-dark underline underline-offset-4 hover:text-gold">{sv.label}</Link>
                </span>
              ))}
            </p>
          )}
        </Section>
      ))}

      {/* 6 — Services link */}
      <div className="container py-6">
        <p className="text-sm text-ink-soft">
          Looking for a service?{" "}
          <Link href="/services" className="text-gold-dark underline underline-offset-4 hover:text-gold">
            See all guest support services
          </Link>{" "}
          for hotels, hotel groups and vacation rentals.
        </p>
      </div>

      {/* 7 — FAQ */}
      <Section className="bg-[#F7F5F2]">
        <SectionHeading eyebrow="Common Questions" title="Questions about these resources." />
        <div className="mt-8">
          <FaqAccordion items={RESOURCES_FAQS} defaultOpenCount={1} />
        </div>
      </Section>

      <CtaSection
        title="Not sure where your guest coverage gaps are?"
        description="Use our Coverage Gap Assessment or speak with our hospitality team about your property's operating requirements."
      />
    </>
  );
}
