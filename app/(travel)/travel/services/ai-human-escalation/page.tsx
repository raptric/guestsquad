import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { TRAVEL_SITE } from "@/lib/travel-data";
import { JsonLd } from "@/components/site/json-ld";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";

const PATH = "/travel/services/ai-human-escalation";

export const metadata: Metadata = buildMetadata({
  title: "AI Human Escalation for Travel | Guest Squad Travel",
  description:
    "Live human backup for AI chatbots and virtual assistants in travel operations. When your automated system can't resolve it, Guest Squad agents step in — so no traveller is ever left without help.",
  path: PATH,
  noindex: true,
});

const ESCALATION_TRIGGERS = [
  "Guest expresses frustration or distress that requires empathy beyond a scripted response",
  "Booking modification or cancellation falls outside the AI&apos;s permitted resolution scope",
  "Emergency situation — missed connection, medical issue, or on-ground safety concern",
  "Complex multi-leg itinerary question the bot cannot accurately answer from its training",
  "Payment dispute or refund request requiring a human judgement call",
  "Guest explicitly asks to speak to a person",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "AI handles routine queries",
    body: "Your chatbot or virtual assistant covers FAQs, availability checks, booking confirmations, and standard requests — the high-volume, low-complexity interactions.",
  },
  {
    step: "02",
    title: "Escalation trigger detected",
    body: "When the AI detects it cannot resolve the situation — by intent, keyword, sentiment, or explicit guest request — it triggers the escalation handoff.",
  },
  {
    step: "03",
    title: "Guest Squad agent steps in",
    body: "A trained travel agent receives the full conversation context and continues seamlessly. The guest never has to repeat themselves.",
  },
  {
    step: "04",
    title: "Resolution and handback",
    body: "The agent resolves the situation and logs the outcome. The AI resumes where appropriate, or the conversation closes. Full interaction recorded.",
  },
];

const WHAT_WE_HANDLE = [
  {
    title: "Emotional & complaint escalations",
    body: "Frustrated or distressed travellers need a human. Guest Squad agents are trained to de-escalate and resolve with empathy.",
  },
  {
    title: "Complex booking changes",
    body: "Multi-leg itinerary modifications, group booking amendments, and out-of-policy requests that require a human judgement call.",
  },
  {
    title: "Emergency & safety escalations",
    body: "Medical situations, missed connections, and on-ground safety concerns triaged and escalated through your defined emergency protocol.",
  },
  {
    title: "Refund & payment disputes",
    body: "Payment queries, refund requests, and billing disputes handled by agents with the authority and context to resolve.",
  },
  {
    title: "High-value guest handling",
    body: "VIP travellers, repeat clients, and high-value accounts identified and handled with the appropriate level of care.",
  },
  {
    title: "Fallback coverage",
    body: "When your AI is down, misconfigured, or processing an edge case — Guest Squad provides the safety net that keeps guests covered.",
  },
];

const FAQS = [
  {
    q: "Which AI or chatbot platforms does Guest Squad integrate with?",
    a: "We work with any AI or chatbot platform that supports a handoff mechanism — whether that is a webhook, an API trigger, a live chat transfer, or a simple notification. We define the escalation logic together during setup.",
  },
  {
    q: "Will the guest have to repeat their issue when transferred to an agent?",
    a: "No. The agent receives the full conversation transcript before engaging. Guests experience a seamless transition — not a restart.",
  },
  {
    q: "How quickly does an agent pick up an escalated conversation?",
    a: "Response times are defined during setup based on your SLA requirements. For travel operations, we typically target under two minutes for escalated live conversations.",
  },
  {
    q: "Can Guest Squad cover escalations 24/7?",
    a: "Yes. AI escalation coverage is available around the clock, which is particularly important for travel businesses serving guests across multiple time zones.",
  },
  {
    q: "What if our AI volume is low — is it still worth having escalation coverage?",
    a: "Even low-volume AI deployments benefit from escalation coverage. The situations that reach a human tend to be your highest-stakes interactions — the ones where a poor experience causes the most damage.",
  },
  {
    q: "How is pricing structured for AI human escalation?",
    a: "Pricing is based on escalation volume and coverage hours. It is typically lower than full call coverage since agents only handle complex interactions. Book a discovery call for a figure within 24 hours.",
  },
];

export default function TravelAiHumanEscalationPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="travel-ai-human-escalation" />
      <JsonLd
        data={[
          compactOrganizationSchema(),
          serviceSchema({
            name: "AI Human Escalation — Travel",
            description:
              "Live human backup for AI chatbots and virtual assistants in travel operations. When your automated system cannot resolve it, Guest Squad agents step in.",
            path: PATH,
            audienceTypes: ["Tour operators", "Travel agencies", "Cruise lines", "Airlines", "Ground transport companies"],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "AI Human Escalation", path: PATH },
          ]),
          faqSchema(FAQS),
        ]}
      />

      {/* Hero */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container">
          <div className="mb-6 text-paper/50">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Travel", path: "/travel" },
                { name: "AI Human Escalation", path: PATH },
              ]}
            />
          </div>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              AI Human Escalation
            </p>
            <h1 className="text-4xl font-medium leading-tight text-paper md:text-5xl">
              Human Backup for AI &amp; Chatbots in Travel Operations
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/70">
              When your AI assistant reaches its limits, Guest Squad agents step in — with full conversation context, no repeat questions, and the empathy and authority to resolve what a bot cannot.
            </p>
            <div className="mt-8">
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Book a Discovery Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* AEO */}
      <Section compact>
        <div className="max-w-2xl rounded-xl border border-line bg-surface px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">What this service covers</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            AI Human Escalation for Travel means trained Guest Squad agents receive handoffs from your chatbot or virtual assistant and resolve the conversations it cannot — complaints, emergencies, complex changes, and any situation that requires a human judgement call. The traveller never notices the join.
          </p>
        </div>
      </Section>

      {/* Escalation triggers */}
      <Section surface>
        <SectionHeading
          eyebrow="When escalation happens"
          title="The moments that need a human."
          description="These are the situations where automation reaches its limit and a trained person changes the outcome."
        />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ESCALATION_TRIGGERS.map((s) => (
            <li key={s} className="flex items-start gap-3 rounded-lg border border-line bg-paper p-4">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
              <span className="text-sm leading-relaxed text-ink-soft">{s}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading eyebrow="How it works" title="Seamless handoff, every time." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.step}>
              <p className="text-3xl font-light text-gold-dark">{step.step}</p>
              <h3 className="mt-3 text-base font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* What we handle */}
      <Section surface>
        <SectionHeading eyebrow="What Guest Squad resolves" title="Every escalation type covered." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_HANDLE.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="text-base font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      {/* CTA */}
      <section className="bg-ink py-16 md:py-22">
        <div className="container text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            No traveller left without a resolution.
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base leading-relaxed text-paper/65">
            Book a discovery call and see how Guest Squad integrates with your AI system to handle every escalation seamlessly.
          </p>
          <div className="mt-6">
            <a
              href={TRAVEL_SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
