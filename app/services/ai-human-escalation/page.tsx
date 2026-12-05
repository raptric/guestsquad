import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight, Phone, MessageSquare, AlertCircle, CreditCard, Settings, FileText, Zap, Users, PhoneForwarded, Inbox, Mail, Database, Webhook } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

// Stripe payment link placeholders — replace with live Stripe URLs before launch
const PAYMENT_LINKS = {
  payg: "/contact",
  shared: "/contact",
  dedicated: "/contact",
};

export const metadata: Metadata = buildMetadata({
  title: "AI Human Escalation Desk for Hospitality | Guest Squad",
  description:
    "Add 24/7 human fallback to your hospitality AI. Guest Squad handles complex guest inquiries, AI escalations and unresolved guest issues.",
  path: "/services/ai-human-escalation",
});

const PATH = "/services/ai-human-escalation";

const FAQS = [
  {
    q: "What is an AI Human Escalation Desk?",
    a: "An AI Human Escalation Desk is a managed human support service that takes over guest conversations, operational exceptions and unresolved requests transferred from AI-powered hospitality systems. When an AI receptionist, chatbot or voice agent cannot resolve an issue, a trained human agent steps in.",
  },
  {
    q: "How does human fallback for hospitality AI work?",
    a: "When your AI system identifies a conversation it cannot handle, it transfers the interaction to Guest Squad through your agreed escalation method — call forwarding, shared inbox, ticket routing or API webhook. A hospitality-trained agent takes ownership and resolves the issue or coordinates with your designated contacts.",
  },
  {
    q: "Does Guest Squad replace our existing AI receptionist?",
    a: "No. Guest Squad is designed to complement your existing AI technology, not replace it. Successful automated interactions stay within your current system. Only exceptions, complex inquiries and unresolved issues are escalated to our team.",
  },
  {
    q: "Can Guest Squad provide 24/7 human escalation coverage?",
    a: "Yes. Human escalation coverage is available 24/7 across all plans, including overnight, weekends and peak periods.",
  },
  {
    q: "Can we integrate our existing hospitality AI platform?",
    a: "Guest Squad is AI-agnostic and designed to work alongside different hospitality technology platforms. Supported integration approaches include call forwarding, shared guest messaging inboxes, email-based escalation, helpdesk ticket routing, PMS and CRM access, and API or webhook-based integrations subject to technical assessment.",
  },
  {
    q: "What types of guest requests can Guest Squad handle?",
    a: "Guest Squad handles complex guest complaints, sensitive inquiries, reservation exceptions, check-in and access issues, maintenance and emergency coordination, payment and refund escalations and any request requiring human judgment or operational intervention.",
  },
  {
    q: "Do you offer white-label services to AI technology companies?",
    a: "Yes. Hospitality AI companies can partner with Guest Squad to deliver white-label human escalation capabilities under their own brand. Partnership arrangements include dedicated escalation teams, shared coverage, exception handling and reporting.",
  },
  {
    q: "Can we have dedicated human escalation agents?",
    a: "Yes. The Dedicated Desk plan provides exclusive agents for higher-volume operations and enterprise AI partners requiring priority handling and guaranteed availability.",
  },
  {
    q: "How are escalated conversations reported?",
    a: "Guest Squad provides interaction logs, escalation records, resolution outcomes and recurring issue summaries at the agreed reporting cadence. This gives your team and AI platform visibility into where automated systems are transferring and why.",
  },
  {
    q: "How is AI human escalation priced?",
    a: "Plans start from $49/month. Each plan includes a monthly subscription fee plus per-interaction billing for escalations handled. Voice escalations are priced above text and messaging escalations. The Dedicated Desk plan is custom-quoted based on volume and requirements.",
  },
  {
    q: "Can a hotel AI chatbot transfer directly to an outsourced human agent?",
    a: "Yes. Guest Squad integrates with hospitality AI platforms through call forwarding, shared inboxes, ticket routing or API webhook. When an escalation trigger is met, the conversation or call is routed to a trained Guest Squad agent without requiring hotel staff to be available.",
  },
  {
    q: "How quickly can an AI escalation desk be deployed?",
    a: "Deployment timeline depends on the number of properties, channels, integrations and the complexity of approved procedures. A standard onboarding — covering escalation rule configuration, property knowledge and integration testing — typically takes one to three weeks. Pilot coverage can begin once procedures and routing are confirmed.",
  },
  {
    q: "Can human agents resolve requests inside a hotel PMS?",
    a: "Yes, where authorized access is provided. Guest Squad agents can access the property's reservation system to handle permitted booking actions, check availability and process agreed changes, subject to the access and permissions confirmed during onboarding.",
  },
  {
    q: "What happens if the AI platform goes offline?",
    a: "Guest Squad's coverage is configured at the channel level — phone, messaging or inbox — not solely through the AI platform. Where agreed, direct routing can be set up so guest contacts reach our team even if the AI system is unavailable. Business continuity arrangements are confirmed during onboarding.",
  },
];

const SERVICES_INCLUDED = [
  { icon: Zap, title: "AI-to-Human Handover", description: "Take ownership of conversations escalated by AI receptionists, voice agents and chatbots across all channels." },
  { icon: Users, title: "Complex Guest Support", description: "Resolve guest complaints, sensitive inquiries and requests requiring human judgment or emotional intelligence." },
  { icon: FileText, title: "Reservation Exceptions", description: "Handle booking changes, cancellations, special requests and reservation discrepancies within approved policies." },
  { icon: Phone, title: "Check-in and Access Support", description: "Assist guests experiencing digital check-in, smart lock, access code or arrival-related issues." },
  { icon: AlertCircle, title: "Maintenance and Emergency Coordination", description: "Follow property-specific escalation procedures and coordinate with authorized local contacts." },
  { icon: CreditCard, title: "Payment and Refund Escalation", description: "Handle payment-related inquiries and coordinate approved actions with property management." },
  { icon: Settings, title: "Automation Exception Handling", description: "Intervene when automated hospitality workflows fail, loop or require manual assistance." },
  { icon: MessageSquare, title: "AI Escalation Reporting", description: "Visibility into escalated conversations, recurring issues, resolution outcomes and operational improvement opportunities." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Guest contacts AI", description: "Your guest reaches your existing AI receptionist, chatbot or voice agent." },
  { step: "02", title: "AI attempts resolution", description: "The AI handles the request within its configured capabilities and approved scope." },
  { step: "03", title: "Exception is escalated", description: "Unresolved or predefined exceptions are transferred to Guest Squad through your agreed escalation method." },
  { step: "04", title: "Human agent takes over", description: "A hospitality-trained agent receives the escalation with full context and takes ownership." },
  { step: "05", title: "Issue is resolved", description: "Guest Squad resolves the issue or coordinates with your designated property team." },
  { step: "06", title: "Outcome is documented", description: "The interaction is logged and included in your escalation report for review and AI improvement." },
];

const WHO_HOSPITALITY = [
  { title: "Independent and boutique hotels", description: "Add human reliability to AI reception or chatbot deployments without replacing existing technology." },
  { title: "Hotel groups and portfolios", description: "Centralized human escalation across multiple AI-managed properties under one arrangement." },
  { title: "Vacation rental operators", description: "Human fallback for AI guest communication platforms and STR automation tools." },
];

const WHO_TECHNOLOGY = [
  { title: "AI receptionist providers", description: "White-label human escalation built directly into your product offering." },
  { title: "Hospitality chatbot companies", description: "Extend your platform with 24/7 human handling of conversations your AI cannot resolve." },
  { title: "Voice AI companies", description: "Warm transfer to trained hospitality agents when voice AI reaches its operational limits." },
  { title: "Guest experience platforms", description: "Operational human support for technology platforms managing the guest journey." },
];

const ESCALATION_SCENARIOS = [
  { situation: "Guest locked out at 2 AM", aiLimit: "Access instructions unsuccessful", resolution: "Agent verifies guest identity and coordinates access with approved property contact" },
  { situation: "Guest demanding a refund", aiLimit: "Human judgment required", resolution: "Agent reviews policy, handles service recovery within approved authority" },
  { situation: "AI unable to complete a booking", aiLimit: "Reservation exception outside AI scope", resolution: "Agent assists using approved rates and PMS access" },
  { situation: "Maintenance issue reported", aiLimit: "Requires operational coordination", resolution: "Agent contacts authorized local maintenance team and logs outcome" },
  { situation: "AI conversation loops repeatedly", aiLimit: "Automated resolution fails", resolution: "Agent takes over the conversation and resolves directly" },
];

const ONBOARDING_STEPS = [
  { step: "01", title: "Operational discovery", description: "Review your AI platform, properties, channels and escalation volumes." },
  { step: "02", title: "Escalation rule configuration", description: "Define triggers, permissions and operational boundaries for handoffs." },
  { step: "03", title: "Property knowledge and agent training", description: "Prepare property-specific procedures, rates and escalation contacts." },
  { step: "04", title: "Integration and routing", description: "Configure agreed voice, messaging, ticket or API-based handoff methods." },
  { step: "05", title: "Testing and pilot", description: "Test representative guest scenarios before production coverage begins." },
  { step: "06", title: "Go-live and continuous improvement", description: "Activate coverage and review escalation performance at agreed intervals." },
];

const INTEGRATION_METHODS = [
  { icon: PhoneForwarded, label: "Call forwarding and warm transfers" },
  { icon: Inbox, label: "Shared guest messaging inboxes" },
  { icon: Mail, label: "Email-based escalation routing" },
  { icon: FileText, label: "Helpdesk and ticket systems" },
  { icon: Database, label: "PMS and CRM access" },
  { icon: Webhook, label: "API and webhook integrations" },
];

const PLANS = [
  {
    name: "Pay As You Go",
    price: "$49",
    period: "/mo",
    description: "Human escalation coverage with no volume commitment. Higher per-interaction rate.",
    bestFor: "Low volume, testing, seasonal operations",
    features: [
      "24/7 human escalation coverage",
      "Voice and text channel support",
      "All escalation types handled",
      "Per-interaction billing",
      "Voice interactions priced above text",
      "Monthly escalation report",
      "Email onboarding",
    ],
    cta: "Get Started",
    href: PAYMENT_LINKS.payg,
    featured: false,
  },
  {
    name: "Shared Desk",
    price: "$79",
    period: "/mo",
    description: "Shared 24/7 human escalation with lower per-interaction rates than Pay As You Go.",
    bestFor: "Consistent volume and growing AI platforms",
    features: [
      "Everything in Pay As You Go",
      "Lower per-interaction rate",
      "Voice and text escalation",
      "Priority handling during business hours",
      "Weekly escalation summary",
      "Dedicated onboarding support",
      "Integration assistance",
    ],
    cta: "Get Started",
    href: PAYMENT_LINKS.shared,
    featured: false,
  },
  {
    name: "Dedicated Desk",
    price: "Custom",
    period: "",
    description: "Exclusive agents for high-volume operations and enterprise AI partners.",
    bestFor: "Enterprise AI companies and high-volume portfolios",
    features: [
      "Everything in Shared Desk",
      "Exclusive dedicated agents",
      "Lowest per-interaction rate",
      "Priority 24/7 handling",
      "White-label delivery available",
      "Custom SLAs and reporting",
      "Enterprise integration support",
    ],
    cta: "Get a Quote",
    href: PAYMENT_LINKS.dedicated,
    featured: false,
  },
];

export default function AiHumanEscalationPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="ai-human-escalation" />
      <JsonLd
        data={[
          serviceSchema({
            name: "AI Human Escalation Desk",
            serviceType: "Hospitality AI Human Escalation",
            description:
              "Guest Squad provides a fully managed AI human escalation desk for hospitality businesses. Hospitality-trained agents handle complex guest inquiries, AI escalations and unresolved requests transferred from AI receptionists, chatbots and voice agents, available 24/7 across all channels.",
            path: PATH,
            audienceTypes: [
              "Hotel",
              "BedAndBreakfast",
              "LodgingBusiness",
              "VacationRental",
              "SoftwareCompany",
            ],
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: "AI Human Escalation Desk for Hospitality | Guest Squad",
            description:
              "Add 24/7 human fallback to your hospitality AI. Guest Squad handles complex guest inquiries, AI escalations and unresolved guest issues.",
            inLanguage: "en",
            dateModified: "2026-12-05",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntity: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/og-image.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "AI Human Escalation Desk", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "AI Human Escalation Desk", path: PATH },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gold-dark">
              AI Human Escalation
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-ink md:text-5xl">
              AI Human Escalation Desk for Hospitality
            </h1>
            <p className="mt-5 text-xl font-medium text-ink-soft">
              AI Handles the Routine. We Handle the Exceptions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Give your hospitality AI the reliability of real human support. Guest Squad provides
              a fully managed human escalation desk that takes over when automated systems cannot
              resolve guest requests, ensuring continuity of guest service around the clock.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {["24/7 human fallback", "AI-agnostic delivery", "Hospitality-trained agents", "White-label options", "Multichannel escalation"].map((item) => (
                <li key={item} className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft">
                  <Check className="h-3.5 w-3.5 text-gold-dark flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark transition-colors"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink-soft hover:border-ink hover:text-ink transition-colors"
              >
                See Pricing
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-surface">
            <Image
              src="/brand-assets/ai-human-escalation-hero.svg"
              alt="Diagram showing AI receptionist escalating to a human agent at Guest Squad"
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      </section>

      {/* What Is It */}
      <Section className="bg-surface">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionHeading title="What Is an AI Human Escalation Desk?" />
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              An AI Human Escalation Desk is a managed human support service that handles guest
              conversations, operational exceptions and unresolved requests transferred from
              AI-powered hospitality systems.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Guest Squad works alongside existing AI receptionists, chatbots, voice agents and
              automated guest communication platforms. When an issue requires human judgment,
              operational intervention or coordination, our hospitality team takes over and sees
              it through to resolution.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              The service complements your existing AI technology rather than replacing it.
              Successful automated interactions stay within your current system — only exceptions
              reach us.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image
              src="/reservation-agent.webp"
              alt="Human agent reviewing and resolving a guest escalation transferred from an AI system"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* AI Handoff vs Human Resolution */}
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">What most AI platforms offer</p>
            <h3 className="text-xl font-medium text-ink">AI Handoff</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Many hospitality AI platforms can identify an unresolved guest request and transfer it to a human. The conversation moves. But transferring a conversation does not guarantee anyone is there to resolve it.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Conversation is flagged and transferred",
                "Relies on hotel staff being available",
                "No coverage overnight or at peak demand",
                "Escalation outcome is not tracked",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-0.5 h-4 w-4 flex-shrink-0 rounded-full border border-line flex items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-muted" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-gold/40 bg-paper p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">What Guest Squad provides</p>
            <h3 className="text-xl font-medium text-ink">Managed Human Resolution</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Guest Squad is the managed operations layer behind your hospitality AI. Trained agents receive escalations, resolve guest requests within approved policies, coordinate with property teams and document every outcome — 24/7, without requiring you to build your own support operation.
            </p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {[
                "Trained agents ready to receive every escalation",
                "24/7 coverage — overnight, weekends, peak periods",
                "Issues resolved, not just transferred",
                "Every interaction documented and reported",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Escalation Scenarios */}
      <Section surface>
        <SectionHeading
          title="Real-World Escalation Scenarios"
          description="Illustrative examples of the situations hospitality AI systems typically cannot resolve on their own."
        />
        <div className="mt-8 overflow-hidden rounded-lg border border-line">
          <div className="grid grid-cols-3 gap-px bg-line text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            <div className="bg-surface px-5 py-3">Guest situation</div>
            <div className="bg-surface px-5 py-3">AI limitation</div>
            <div className="bg-surface px-5 py-3">Guest Squad resolution</div>
          </div>
          {ESCALATION_SCENARIOS.map((s, i) => (
            <div key={i} className="grid grid-cols-3 gap-px bg-line">
              <div className="bg-paper px-5 py-4 text-sm font-medium text-ink">{s.situation}</div>
              <div className="bg-paper px-5 py-4 text-sm text-ink-soft">{s.aiLimit}</div>
              <div className="bg-paper px-5 py-4 text-sm text-ink-soft">{s.resolution}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-muted">These are illustrative scenarios, not actual client case studies.</p>
      </Section>

      {/* Services Included */}
      <Section>
        <SectionHeading
          title="What Is Included"
          description="Every escalation type handled by hospitality-trained agents, 24/7, across voice and text channels."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_INCLUDED.map((s) => (
            <div key={s.title} className="rounded-lg border border-line bg-paper p-6">
              <s.icon className="h-5 w-5 text-gold-dark" />
              <h3 className="mt-3 text-sm font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section surface>
        <SectionHeading
          title="How It Works"
          description="Your AI handles what it can. Guest Squad handles the rest."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="bg-paper p-7">
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-dark">
                {s.step}
              </span>
              <h3 className="mt-3 text-base font-medium text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Onboarding Process */}
      <Section>
        <SectionHeading
          title="Getting Started"
          description="From first conversation to live coverage, typically one to three weeks."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {ONBOARDING_STEPS.map((s) => (
            <div key={s.step} className="bg-paper p-7">
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-dark">{s.step}</span>
              <h3 className="mt-3 text-base font-medium text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who We Support — Hospitality */}
      <Section>
        <SectionHeading
          eyebrow="Who We Support"
          title="Hospitality Operators"
          description="From independent hotels to vacation rental portfolios — add human reliability to your existing AI without replacing a single tool."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {WHO_HOSPITALITY.map((w) => (
            <div key={w.title} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who We Support — Technology Companies */}
      <Section surface id="partnership">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="For AI Technology Companies"
              title="Human Operations Behind Your Hospitality Technology"
              description="Hospitality AI companies can partner with Guest Squad to introduce human escalation capabilities without building their own round-the-clock support teams. We deliver the human layer under your brand, within your platform experience."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {WHO_TECHNOLOGY.map((w) => (
                <div key={w.title} className="rounded-lg border border-line bg-paper p-6">
                  <h3 className="text-sm font-semibold text-ink">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark mb-2">White-Label Partnership</p>
            <h3 className="text-xl font-medium text-ink mb-3">
              Launch human escalation under your own brand
            </h3>
            <p className="text-sm leading-relaxed text-ink-soft mb-5">
              Offer 24/7 human fallback as part of your product — no internal ops team required.
              We handle the people, the procedures and the reporting. You own the customer experience.
            </p>
            <ul className="flex flex-col gap-2.5 mb-6">
              {[
                "White-label human fallback",
                "Dedicated escalation teams",
                "Shared human escalation coverage",
                "Hospitality operational support",
                "Exception handling and reporting",
                "Customer onboarding support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                  <Check className="h-4 w-4 flex-shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-ink px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-paper transition-colors"
            >
              Explore a Partnership
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <SectionHeading
          title="Flexible, Usage-Based Pricing"
          description="Every plan includes 24/7 human escalation coverage. Monthly subscription plus per-interaction billing. A billable interaction is one escalated guest contact — a call, a messaging thread or a ticketed request handled by an agent. Voice escalations are billed above text and messaging."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-lg border p-8 ${
                plan.featured
                  ? "border-gold/40 bg-paper shadow-soft md:-translate-y-3"
                  : "border-line bg-paper"
              }`}
            >
              <h3 className="text-xl font-medium text-ink">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-semibold text-ink">{plan.price}</span>
                {plan.period && <span className="text-sm text-ink-muted">{plan.period}</span>}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{plan.description}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-wide text-ink-muted">
                {plan.bestFor}
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-dark" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-gold text-white hover:bg-gold-dark"
                    : "border border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-muted">
          Per-interaction rates vary by plan and channel. Voice escalations billed above text
          and messaging. All plans include 24/7 coverage. No long-term contract required.
        </p>
      </Section>

      {/* Integration */}
      <Section surface>
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <SectionHeading
              title="Integration and Compatibility"
              description="Guest Squad is AI-agnostic. We connect to your existing hospitality technology through the methods your platform already supports — no new software stack required."
            />
            <p className="mt-4 text-sm text-ink-muted">
              Integration approaches are confirmed during onboarding. Guest Squad does not claim
              native integrations or certified partnerships with third-party platforms.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {INTEGRATION_METHODS.map((item) => (
              <div key={item.label} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-gold/10">
                  <item.icon className="h-4 w-4 text-gold-dark" />
                </div>
                <span className="text-sm leading-snug text-ink-soft">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SLA, Reporting and Security */}
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Performance and reporting"
              title="SLA and Operational Reporting"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Service levels and reporting requirements are established during onboarding based on your coverage hours, escalation volumes and operational needs. Specific metrics depend on your channels, integrations and agreed scope.
            </p>
            <div className="mt-6 flex flex-col divide-y divide-line rounded-lg border border-line overflow-hidden">
              {[
                { metric: "Escalation acknowledgment", detail: "Agreed time to accept each handoff" },
                { metric: "Voice and messaging response", detail: "Response targets by channel and plan" },
                { metric: "Resolution rate", detail: "Issues resolved without further escalation" },
                { metric: "Escalation compliance", detail: "Adherence to agreed procedures and boundaries" },
                { metric: "Interaction logs", detail: "Full records of every escalated guest contact" },
                { metric: "Escalation reports", detail: "Volume, outcomes and recurring issues at agreed cadence" },
              ].map((item) => (
                <div key={item.metric} className="flex items-start justify-between gap-4 bg-paper px-5 py-3.5">
                  <span className="text-sm font-medium text-ink">{item.metric}</span>
                  <span className="text-sm text-ink-soft text-right">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Data and access"
              title="Security and Data Handling"
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Guest Squad operates under agreed access controls and confidentiality terms. The following principles apply to all arrangements.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Role-based system access — agents access only the systems and data required for the agreed scope",
                "Guest verification procedures followed before taking any account or booking action",
                "Payment card data is not handled or stored by agents — payment actions are routed to authorized property contacts",
                "All interactions are logged with timestamps, agent identifiers and outcome records",
                "Confidentiality terms covering guest data and property information are included in the service agreement",
                "Data retention and deletion practices are confirmed in the written agreement",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ + Why Guest Squad sidebar */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* FAQ */}
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Questions</p>
            <h2 className="text-2xl font-medium text-ink">AI Human Escalation questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={2} />
            </div>
          </div>

          {/* Why Guest Squad sticky card */}
          <div className="rounded-lg border border-line bg-paper p-7 h-fit lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark mb-2">Why Guest Squad</p>
            <h3 className="text-xl font-medium text-ink mb-4">
              The human layer your hospitality AI needs
            </h3>
            <div className="flex flex-col gap-4">
              {[
                { title: "Hospitality-focused", body: "Agents trained on hospitality operations, not generic call center procedures." },
                { title: "Property-specific procedures", body: "Every escalation handled according to your approved workflows and escalation paths." },
                { title: "Flexible coverage models", body: "Shared and dedicated arrangements available to match your volume and budget." },
                { title: "Multichannel support", body: "Voice, SMS, WhatsApp, email and OTA messaging covered under a single arrangement." },
                { title: "Defined escalation paths", body: "Clear procedures for when and how to involve your designated property contacts." },
                { title: "Operational reporting", body: "Documented interaction logs, escalation records and recurring issue summaries." },
              ].map((item) => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <a
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-white hover:bg-gold-dark transition-colors"
              >
                Book a Consultation
              </a>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-3">Related Services</p>
              <div className="flex flex-col gap-2">
                <Link href="/services/hotel-answering-service" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Hotel Answering Service</Link>
                <Link href="/services/guest-messaging" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Hotel Guest Messaging</Link>
                <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-Hours Support</Link>
                <Link href="/services/ota-inbox-management" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">OTA Inbox Management</Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <CtaSection
        title="Make Your Hospitality AI More Reliable With Human Support"
        description="Keep your existing AI technology while adding trained hospitality professionals to handle the situations that require a human touch."
        primaryCta="Book a Consultation"
      />
    </>
  );
}
