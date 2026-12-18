import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { Section } from "@/components/site/section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { TrackedLink } from "@/components/site/tracked-link";
import { articleSchema, breadcrumbSchema, buildMetadata, webPageSchema } from "@/lib/seo";
import { RESOURCES } from "@/lib/resource-content";
import { SITE } from "@/lib/site-data";

const SLUG = "how-to-choose-hotel-answering-service";
const PATH = `/resources/${SLUG}`;
const PAGE_URL = `${SITE.url}${PATH}`;
const TITLE = "How to Choose a Hotel Answering Service: 8 Questions to Ask";
const META_TITLE = "How to Choose a Hotel Answering Service | Guest Squad";
const DESCRIPTION =
  "Choosing a hotel answering service? Ask these eight questions about PMS access, reservations, guest support, escalation, coverage and pricing before outsourcing.";
const DATE_PUBLISHED = "2026-12-18T00:00:00+00:00";
const DATE_MODIFIED = "2026-12-18T00:00:00+00:00";
const DATE_LABEL = "18 December 2026";
const IMAGE_SRC = "/images/hotel-answering-service-buying-guide.webp";
const IMAGE_ALT = "Modern hotel lobby with a reception desk and seating area, representing outsourced hotel answering service coverage";
const OG_IMAGE = `${SITE.url}/brand-assets/hotel-answering-service-buying-guide-og.jpg`;

const AUTHOR = {
  "@type": "Person",
  "@id": `${SITE.url}/about#khadija-khalid`,
  name: "Khadija Khalid",
  jobTitle: "Co-founder",
  url: `${SITE.url}/about`,
};

export const metadata: Metadata = buildMetadata({
  title: META_TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: OG_IMAGE,
  ogImageAlt: IMAGE_ALT,
  ogType: "article",
  publishedTime: DATE_PUBLISHED,
  modifiedTime: DATE_MODIFIED,
});

type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; intro?: string; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] };

type Question = { id: string; heading: string; blocks: Block[] };

const INTRO: string[] = [
  "A hotel answering service does more than pick up the phone. Guests who call a hotel ask about rates, availability, check-in, parking, accessibility and booking changes, and the person answering has to understand how a hotel works to answer well. A general answering service can take a message. A hospitality-focused team is set up to handle the call.",
  "Hotels also differ from one another. Each property has its own rooms, policies, property management system (PMS) and way of handling a late arrival or a locked-out guest. Whichever provider you choose needs to work inside your systems and follow your procedures rather than a generic script.",
  "These eight questions help you test whether a provider can do that before you sign. Use them alongside our [hotel answering service](/services/hotel-answering-service) overview, then use the evaluation checklist near the end to compare providers side by side.",
];

const QUESTIONS: Question[] = [
  {
    id: "hospitality-training",
    heading: "1. Do your agents have hospitality-specific training?",
    blocks: [
      {
        kind: "p",
        text: "Guest calls are not generic customer service. A caller asking whether early check-in is possible, what the cancellation policy is or how to change a booking needs an answer that reflects hotel operations, delivered in a tone that fits guest service.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "What training do agents complete before they take hotel calls, and is it specific to hospitality?",
          "Do the agents who answer your calls work with hotels regularly, or across unrelated industries?",
          "Will the same team be assigned to your property, or do calls go to a rotating shared pool?",
        ],
      },
      {
        kind: "p",
        text: "Look for training that covers hotel terms and workflows, such as rate plans, room types, guarantees, check-in and check-out, and cancellation policies, plus a clear process for briefing agents on your property's procedures. Ask to see how the training is documented, not only how it is described.",
      },
    ],
  },
  {
    id: "pms-access",
    heading: "2. Can your agents work directly in our hotel PMS?",
    blocks: [
      {
        kind: "p",
        text: "Many calls end in a task: checking availability, quoting a rate, creating or changing a booking. A service that can only take messages leaves your team to follow up on every one of them. A team that can work in your PMS can complete more of those tasks during the call.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "Which PMS and booking tools do your agents work in, and will they use your live rates and availability?",
          "What permissions would agents have in our system: view only, create reservations, or modify them?",
          "How is access secured, and who manages the credentials?",
          "Have your agents worked in systems like ours, such as Cloudbeds, Mews, Opera or Little Hotelier?",
        ],
      },
      {
        kind: "p",
        text: "Systems are named here as examples only. A mention does not imply a partnership or integration with any provider, so ask each service which systems its agents have actually worked in and what they would be permitted to do in yours. If reservations are a priority, look at how [reservation support](/services/reservation-support) works in practice: who quotes, who confirms, and what is recorded in your system.",
      },
    ],
  },
  {
    id: "property-knowledge",
    heading: "3. How will agents learn our property's information?",
    blocks: [
      {
        kind: "p",
        text: "Agents can only answer accurately if they know your property. That includes amenities, room types, parking, pet and deposit policies, check-in procedures, nearby transport and any special instructions for your team.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "How will the team be briefed, and is there a written knowledge base we can review and approve?",
          "How are updates made when rates, policies or procedures change, and who owns that process?",
          "What do agents do when a question is not covered: escalate, or guess?",
        ],
      },
      {
        kind: "p",
        text: "Look for documentation you have approved, a clear update process and a firm rule that agents escalate rather than improvise answers about your hotel.",
      },
    ],
  },
  {
    id: "coverage-hours",
    heading: "4. Can we customize our coverage hours?",
    blocks: [
      {
        kind: "p",
        text: "Not every hotel needs the same coverage. Some need overnight and weekend cover, some need help only when the front desk is busy, some need seasonal support, and some want 24/7 coverage. Many properties begin by closing one gap and extend the hours once they have seen how the service runs.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "Can coverage be set to our schedule, and changed for peak seasons or events?",
          "How are calls routed to you when the front desk is busy or unattended?",
          "How are public holidays covered?",
          "Are there minimum hours, volumes or contract terms?",
        ],
      },
      {
        kind: "p",
        text: "If your pressure points are busy check-in periods or staff breaks, look at [front desk overflow support](/resources/hotel-front-desk-overflow-support). If the gap is nights and weekends, compare how [after-hours hotel support](/services/after-hours-support) is set up and who handles guest requests while the property is unstaffed.",
      },
    ],
  },
  {
    id: "urgent-requests",
    heading: "5. How do you handle urgent guest requests?",
    blocks: [
      {
        kind: "p",
        text: "Urgent situations are where an answering service is tested: a guest locked out of a room, a maintenance problem, a noise complaint, a safety concern or a guest who is unwell. Agents should not diagnose problems or make promises on your behalf. They need a documented path to the right person.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "What counts as urgent, and who decides that?",
          "Who is contacted first, and what happens if that person does not respond?",
          "What instructions apply to emergencies that need emergency services?",
          "How are incidents recorded and passed to your team the next morning?",
        ],
      },
      {
        kind: "p",
        text: "Look for a written escalation procedure agreed before go-live, with contact details your team has confirmed. Our [after-hours hotel front desk checklist](/resources/after-hours-hotel-support-checklist) can help you list the situations an overnight plan needs to cover.",
      },
    ],
  },
  {
    id: "hotel-branding",
    heading: "6. Will agents answer calls under our hotel brand?",
    blocks: [
      {
        kind: "p",
        text: "Guests calling your number expect to reach your hotel. A good provider answers on behalf of your property, with a greeting and tone you have approved, while remaining honest about its role if a guest asks.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "Can the greeting use our hotel name and the wording we approve?",
          "Are calls forwarded from our own number, so guests see no change?",
          "What tone and style guidelines will agents follow?",
          "Do written replies, such as emails and messages, also go out in our brand voice?",
        ],
      },
      {
        kind: "p",
        text: "Consistency matters here. Guests should get the same experience from your own team and from the service covering for them.",
      },
    ],
  },
  {
    id: "quality-performance",
    heading: "7. How do you measure call quality and performance?",
    blocks: [
      {
        kind: "p",
        text: "Once calls are outsourced, you need visibility into what is happening. Without reporting you are relying on trust alone.",
      },
      {
        kind: "list",
        intro: "Ask the provider:",
        items: [
          "How are calls reviewed, scored and coached?",
          "What do you report: call volumes, reasons for calling, bookings, escalations and unresolved items?",
          "How often will we receive reports, and in what format?",
          "How do you define and track response times?",
          "Can we review call recordings or summaries ourselves?",
        ],
      },
      {
        kind: "p",
        text: "Look for reports that are short enough to read quickly and detailed enough to show you what to change, along with a regular review conversation about the findings.",
      },
    ],
  },
  {
    id: "pricing",
    heading: "8. How does your pricing work?",
    blocks: [
      {
        kind: "p",
        text: "Providers price in different ways, and two quotes are only comparable when they cover the same workload. Ask every provider to price the same hours, call volume and tasks.",
      },
      {
        kind: "table",
        headers: ["Pricing model", "How it works", "Ask about"],
        rows: [
          ["Per minute", "You pay for the time agents spend on calls.", "Minimum billing per call, rounding and how long reservation calls run."],
          ["Per call", "You pay a set amount for each call handled.", "What counts as a call, and the rate for calls above the allowance."],
          ["Monthly plan", "A fixed fee covers an agreed scope, volume or set of hours.", "What happens when volume goes over the plan."],
          ["Dedicated staffing", "Assigned agents cover a defined schedule for an agreed monthly fee.", "Hours covered, how absences are handled and what the agents may do in your systems."],
        ],
      },
      {
        kind: "list",
        intro: "Whichever model you compare, also ask about:",
        items: [
          "Setup or onboarding fees.",
          "Contract length and cancellation terms.",
          "Charges for system access or additional channels.",
          "Reporting fees, taxes and telecom charges.",
        ],
      },
      {
        kind: "p",
        text: "For a closer look at the models and the fees that tend to appear after signing, read our guide to [hotel answering service pricing](/resources/hotel-answering-service-cost).",
      },
    ],
  },
];

const CHECKLIST: { label: string; detail: string }[] = [
  { label: "Hospitality-trained agents.", detail: "Training specific to hotel calls, documented and assigned to your property." },
  { label: "Existing PMS and reservation workflows.", detail: "Clear permissions and a defined way of working in your booking system." },
  { label: "Property-specific operational knowledge.", detail: "An approved knowledge base with an update process." },
  { label: "Flexible coverage hours.", detail: "Overnight, overflow, seasonal or 24/7 cover set to your schedule." },
  { label: "Documented escalation procedures.", detail: "Agreed contacts and steps for urgent guest situations." },
  { label: "Hotel-branded communication.", detail: "Greetings and written replies in your hotel's name and tone." },
  { label: "Performance reporting and quality monitoring.", detail: "Regular reports, call review and a feedback loop." },
  { label: "Transparent pricing and service scope.", detail: "A written quote that states what is and is not included." },
];

const CHOOSING: string[] = [
  "Start from your own gap rather than the provider's package. List the hours when calls go unanswered, the calls your team cannot handle during busy periods and the tasks that currently wait until someone is free. That list tells you whether you need overnight cover, overflow support or both.",
  "Many properties begin with one gap, such as nights or peak check-in periods, and extend coverage once they have seen how the service runs. Whatever you choose, ask each provider to answer the eight questions in writing and to quote the same scope, so you are comparing like with like.",
  "A provider that answers these questions clearly and specifically is easier to trust. If answers stay vague about systems, escalation or reporting, treat that as useful information before you commit.",
];

const RELATED_SLUGS = [
  "hotel-answering-service-cost",
  "hotel-answering-service-vs-call-center",
  "hotel-answering-service-vs-ai-voice",
  "after-hours-hotel-support-checklist",
];

function stripLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

function countWords(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

const ALL_TEXT = [
  TITLE,
  ...INTRO,
  ...QUESTIONS.flatMap((q) => [
    q.heading,
    ...q.blocks.flatMap((b) => {
      if (b.kind === "p") return [b.text];
      if (b.kind === "list") return [b.intro ?? "", ...b.items];
      return [...b.headers, ...b.rows.flat()];
    }),
  ]),
  ...CHECKLIST.flatMap((c) => [c.label, c.detail]),
  ...CHOOSING,
]
  .map(stripLinks)
  .join(" ");

const READING_MINUTES = Math.max(1, Math.ceil(countWords(ALL_TEXT) / 220));

const TOC = [
  ...QUESTIONS.map((q) => ({ id: q.id, label: q.heading })),
  { id: "evaluation-checklist", label: "Hotel Answering Service Evaluation Checklist" },
  { id: "choosing-coverage", label: "Choosing the Right Coverage for Your Hotel" },
];

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="text-gold-dark underline underline-offset-4 hover:text-gold">
            {m[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

export default function HowToChooseHotelAnsweringServicePage() {
  const related = RELATED_SLUGS.map((slug) => RESOURCES.find((r) => r.slug === slug)).filter(
    (r): r is NonNullable<typeof r> => Boolean(r),
  );

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: TITLE,
            description: DESCRIPTION,
            path: PATH,
            datePublished: DATE_PUBLISHED,
            dateModified: DATE_MODIFIED,
            articleSection: "Buying Guides",
            wordCount: countWords(ALL_TEXT),
            timeRequired: `PT${READING_MINUTES}M`,
            about: { "@id": `${SITE.url}/services/hotel-answering-service#service` },
            author: AUTHOR,
            image: [
              { url: OG_IMAGE, width: 1200, height: 630 },
              { url: `${SITE.url}${IMAGE_SRC}`, width: 1600, height: 900 },
            ],
          }),
          webPageSchema({
            name: META_TITLE,
            description: DESCRIPTION,
            path: PATH,
            inLanguage: "en",
            dateModified: DATE_MODIFIED,
            primaryImageUrl: `${SITE.url}${IMAGE_SRC}`,
            primaryImageAlt: IMAGE_ALT,
            about: { "@id": `${SITE.url}/services/hotel-answering-service#service` },
            mainEntityId: `${PAGE_URL}#article`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "How to Choose a Hotel Answering Service", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "How to Choose a Hotel Answering Service", path: PATH },
        ]}
      />

      <article>
        <header className="border-b border-line bg-paper py-14 md:py-20">
          <div className="container max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Buying Guide</p>
            <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">{TITLE}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              What to ask about PMS access, reservations, guest support, escalation, coverage and pricing before you outsource your hotel&rsquo;s telephone operations.
            </p>
            <p className="mt-6 text-xs text-ink-muted">
              By{" "}
              <Link href="/about" className="font-medium text-ink-soft underline underline-offset-4 hover:text-ink">
                Khadija Khalid
              </Link>
              , Co-founder · Published <time dateTime="2026-12-18">{DATE_LABEL}</time> · {READING_MINUTES} min read
            </p>
          </div>
        </header>

        <div className="container max-w-3xl pt-10">
          <figure>
            <Image
              src={IMAGE_SRC}
              alt={IMAGE_ALT}
              width={1600}
              height={900}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full rounded-lg border border-line"
            />
          </figure>
        </div>

        <Section compact>
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Table of contents" className="rounded-lg border border-line bg-surface p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">In this guide</p>
              <ol className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {TOC.map((item) => (
                  <li key={item.id} className="text-sm leading-snug">
                    <a href={`#${item.id}`} className="text-ink-soft hover:text-gold-dark">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="mt-10">
              {INTRO.map((p, i) => (
                <p key={i} className="mb-5 text-base leading-relaxed text-ink-soft">
                  <RichText text={p} />
                </p>
              ))}
            </div>

            {QUESTIONS.map((q) => (
              <section key={q.id} id={q.id} aria-labelledby={`${q.id}-heading`} className="mt-12 scroll-mt-24">
                <h2 id={`${q.id}-heading`} className="text-2xl font-medium leading-snug text-ink">
                  {q.heading}
                </h2>
                <div className="mt-4">
                  {q.blocks.map((b, i) => {
                    if (b.kind === "p") {
                      return (
                        <p key={i} className="mb-4 text-base leading-relaxed text-ink-soft">
                          <RichText text={b.text} />
                        </p>
                      );
                    }
                    if (b.kind === "list") {
                      return (
                        <div key={i} className="mb-4">
                          {b.intro && <p className="mb-2 text-base font-medium text-ink">{b.intro}</p>}
                          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft marker:text-gold-dark">
                            {b.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="mb-4 overflow-x-auto">
                        <table className="w-full text-sm">
                          <caption className="sr-only">Common hotel answering service pricing models</caption>
                          <thead>
                            <tr>
                              {b.headers.map((h) => (
                                <th
                                  key={h}
                                  scope="col"
                                  className="border-b border-line pb-2 pr-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted last:pr-0"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {b.rows.map((row) => (
                              <tr key={row[0]} className="border-b border-line/40 last:border-0">
                                {row.map((cell, ci) =>
                                  ci === 0 ? (
                                    <th key={ci} scope="row" className="py-3 pr-5 text-left align-top font-medium text-ink">
                                      {cell}
                                    </th>
                                  ) : (
                                    <td key={ci} className="py-3 pr-5 align-top leading-relaxed text-ink-soft last:pr-0">
                                      {cell}
                                    </td>
                                  ),
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            <section id="evaluation-checklist" aria-labelledby="evaluation-checklist-heading" className="mt-14 scroll-mt-24">
              <h2 id="evaluation-checklist-heading" className="text-2xl font-medium leading-snug text-ink">
                Hotel Answering Service Evaluation Checklist
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                Use this checklist to compare providers on the same criteria. Each item should be a clear yes, backed by something you can see in writing.
              </p>
              <ul className="mt-6 divide-y divide-line rounded-lg border border-line bg-paper">
                {CHECKLIST.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 p-5">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-dark" />
                    <p className="text-sm leading-relaxed text-ink-soft">
                      <strong className="font-semibold text-ink">{item.label}</strong> {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="choosing-coverage" aria-labelledby="choosing-coverage-heading" className="mt-14 scroll-mt-24">
              <h2 id="choosing-coverage-heading" className="text-2xl font-medium leading-snug text-ink">
                Choosing the Right Coverage for Your Hotel
              </h2>
              <div className="mt-4">
                {CHOOSING.map((p, i) => (
                  <p key={i} className="mb-4 text-base leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          </div>
        </Section>
      </article>

      <section className="bg-ink py-16 md:py-22" aria-labelledby="buying-guide-cta-heading">
        <div className="container max-w-3xl text-center">
          <h2 id="buying-guide-cta-heading" className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            Find the Right Answering Service for Your Hotel
          </h2>
          <p className="mt-3 text-base leading-relaxed text-paper/65">
            Guest Squad provides hospitality-trained teams that support guest calls, reservations, after-hours coverage and front desk overflow within your existing systems and approved property procedures.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="buying_guide_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
            <TrackedLink
              href="/services/hotel-answering-service"
              eventName="resource_to_service_click"
              eventParams={{ resource_name: SLUG, service_name: "hotel-answering-service" }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-paper hover:text-gold"
            >
              Explore Hotel Answering Service <ArrowUpRight className="h-4 w-4" />
            </TrackedLink>
          </div>
        </div>
      </section>

      <Section surface>
        <h2 className="text-2xl font-medium text-ink">Related resources</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <li key={r.slug}>
              <TrackedLink
                href={`/resources/${r.slug}`}
                eventName="related_resource_click"
                eventParams={{ resource_name: SLUG, related_resource: r.slug }}
                className="group flex h-full flex-col justify-between rounded-lg border border-line bg-paper p-5 transition-colors hover:border-gold/50"
              >
                <span>
                  <span className="block text-sm font-medium text-ink transition-colors group-hover:text-gold-dark">{r.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{r.description}</span>
                </span>
                <span className="mt-4 flex items-center gap-1 text-xs font-medium text-gold-dark group-hover:text-gold">
                  Read <ArrowUpRight className="h-3 w-3" />
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
