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
const IMAGE_ALT = "Hotel manager at a reception desk reviewing a checklist beside a video call with a support agent, with eight icons for the questions to ask before choosing a hotel answering service";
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
  | { kind: "table"; caption: string; headers: string[]; rows: string[][] };

type Question = { id: string; heading: string; blocks: Block[]; midCta?: boolean };

const INTRO =
  "A hotel answering service should do more than take messages. Guests call to check rates, book rooms and ask about check-in, and every unanswered call can be a lost booking. These eight questions help you choose a service that covers your hotel the way your own team would.";

const QUESTIONS: Question[] = [
  {
    id: "live-hospitality-agents",
    heading: "1. Are the agents live, hospitality-trained people?",
    blocks: [
      {
        kind: "p",
        text: "Guests want an answer from a person who understands hotels, not a voicemail box or a script. Guest Squad's agents are live, hospitality-trained humans. If you are weighing automation, see how [human agents compare with AI voice](/resources/hotel-answering-service-vs-ai-voice).",
      },
    ],
  },
  {
    id: "reservations",
    heading: "2. Can they take reservations, not just messages?",
    blocks: [
      {
        kind: "p",
        text: "A booking is easiest to win while the guest is still on the line. Look for agents who can quote rates, check availability and handle changes under your booking policies. Our [reservation support](/services/reservation-support) covers inbound booking calls and rate inquiries.",
      },
    ],
  },
  {
    id: "messages-and-otas",
    heading: "3. Do they cover guest messages and OTA inboxes too?",
    blocks: [
      {
        kind: "p",
        text: "Guests also write, through Booking.com, Expedia, email and text. A provider that only answers calls leaves those inboxes waiting. Check that one team covers [guest messaging](/services/guest-messaging) and [OTA inbox management](/services/ota-inbox-management) as well.",
      },
    ],
  },
  {
    id: "existing-systems",
    heading: "4. Will they work with our existing systems?",
    blocks: [
      {
        kind: "p",
        text: "You should not have to replace your PMS or phone system. Ask how the service works with what you already use, whether that is forwarding calls from your current number or working in your reservation system. Access and permissions are agreed with you before coverage starts.",
      },
    ],
  },
  {
    id: "coverage-hours",
    heading: "5. Can we choose our coverage hours?",
    blocks: [
      {
        kind: "p",
        text: "Not every hotel needs the same coverage. Guest Squad's [hotel answering service](/services/hotel-answering-service) can be set to the hours you need, so match the option to your gap:",
      },
      {
        kind: "table",
        caption: "Hotel answering service coverage options",
        headers: ["Coverage", "Best for", "How it works"],
        rows: [
          ["Overnight", "Hotels with no night staff", "Agents answer calls and guest requests while your front desk is closed."],
          ["Overflow", "Busy check-ins and staff breaks", "Calls reach the team when your staff cannot get to the phone."],
          ["24/7", "Hotels that want every call answered", "Live coverage around the clock, every day."],
        ],
      },
    ],
    midCta: true,
  },
  {
    id: "property-knowledge",
    heading: "6. Do agents know our property?",
    blocks: [
      {
        kind: "p",
        text: "Callers ask about parking, pets, deposits and late arrival. Agents are briefed on your rooms, policies and escalation contacts, so answers match what your own front desk would say and urgent issues reach the right person. This matters most for [after-hours hotel support](/services/after-hours-support), when no one on site can step in.",
      },
    ],
  },
  {
    id: "flexible-pricing",
    heading: "7. Is the pricing flexible?",
    blocks: [
      {
        kind: "p",
        text: "Look for monthly coverage you can adjust as your needs change, not a long fixed commitment. Ask what the quote includes and how hours or channels can be changed later. Our guide to [hotel answering service pricing](/resources/hotel-answering-service-cost) explains the common models.",
      },
    ],
  },
  {
    id: "visibility",
    heading: "8. Will we see what is happening on our calls?",
    blocks: [
      {
        kind: "p",
        text: "Ask for regular summaries of calls handled, requests escalated and open items. They show what guests are asking and help you adjust coverage over time.",
      },
    ],
  },
];

const CHECKLIST: string[] = [
  "Live, hospitality-trained agents",
  "Reservation handling",
  "Guest messaging and OTA inbox coverage",
  "Works with your existing systems",
  "Overnight, overflow or 24/7 hours",
  "Briefed on your property",
  "Flexible monthly pricing",
  "Regular activity summaries",
];

const MID_CTA = {
  heading: "Only pay for the coverage your hotel needs.",
  description: "Explore flexible overnight, overflow and 24/7 hotel support.",
  label: "Explore Hotel Answering Service",
};

const FINAL_CTA = {
  heading: "Let's Find the Right Coverage for Your Hotel",
  description:
    "Tell us about your property and the hours you need support. We'll recommend a coverage plan that fits your operations.",
  button: "Get a Coverage Quote",
  support: "Live human agents · Flexible monthly coverage · Your existing systems",
};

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
  INTRO,
  ...QUESTIONS.flatMap((q) => [
    q.heading,
    ...q.blocks.flatMap((b) => (b.kind === "p" ? [b.text] : [...b.headers, ...b.rows.flat()])),
  ]),
  MID_CTA.heading,
  MID_CTA.description,
  "Quick Checklist: What to Look For",
  ...CHECKLIST,
]
  .map(stripLinks)
  .join(" ");

const WORD_COUNT = countWords(ALL_TEXT);
const READING_MINUTES = Math.max(1, Math.ceil(WORD_COUNT / 220));

const TOC = [
  ...QUESTIONS.map((q) => ({ id: q.id, label: q.heading })),
  { id: "quick-checklist", label: "Quick Checklist: What to Look For" },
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
            wordCount: WORD_COUNT,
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
              , Co-founder · Published <time dateTime="2026-12-18">{DATE_LABEL}</time> · Updated{" "}
              <time dateTime={DATE_MODIFIED.slice(0, 10)}>{DATE_LABEL}</time> · {READING_MINUTES} min read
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

            <p className="mt-10 text-base leading-relaxed text-ink-soft">{INTRO}</p>

            {QUESTIONS.map((q) => (
              <section key={q.id} id={q.id} aria-labelledby={`${q.id}-heading`} className="mt-12 scroll-mt-24">
                <h2 id={`${q.id}-heading`} className="text-2xl font-medium leading-snug text-ink">
                  {q.heading}
                </h2>
                <div className="mt-4">
                  {q.blocks.map((b, i) =>
                    b.kind === "p" ? (
                      <p key={i} className="mb-4 text-base leading-relaxed text-ink-soft">
                        <RichText text={b.text} />
                      </p>
                    ) : (
                      <div key={i} className="mb-4 overflow-x-auto">
                        <table className="w-full text-sm">
                          <caption className="sr-only">{b.caption}</caption>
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
                    ),
                  )}
                </div>

                {q.midCta && (
                  <aside
                    aria-label={MID_CTA.heading}
                    className="mt-6 flex flex-col gap-4 rounded-lg border border-gold/30 bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-base font-semibold text-ink">{MID_CTA.heading}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{MID_CTA.description}</p>
                    </div>
                    <TrackedLink
                      href="/services/hotel-answering-service"
                      eventName="resource_commercial_link_click"
                      eventParams={{
                        resource_name: SLUG,
                        link_location: "mid_article",
                        service_name: "hotel-answering-service",
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-gold-dark hover:text-gold"
                    >
                      {MID_CTA.label} <ArrowUpRight className="h-4 w-4" />
                    </TrackedLink>
                  </aside>
                )}
              </section>
            ))}

            <section id="quick-checklist" aria-labelledby="quick-checklist-heading" className="mt-14 scroll-mt-24">
              <h2 id="quick-checklist-heading" className="text-2xl font-medium leading-snug text-ink">
                Quick Checklist: What to Look For
              </h2>
              <ul className="mt-6 grid gap-3 rounded-lg border border-line bg-paper p-6 sm:grid-cols-2">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </Section>
      </article>

      <section className="bg-ink py-16 md:py-22" aria-labelledby="buying-guide-cta-heading">
        <div className="container max-w-3xl text-center">
          <h2 id="buying-guide-cta-heading" className="text-3xl font-medium leading-tight text-paper md:text-4xl">
            {FINAL_CTA.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-paper/65">{FINAL_CTA.description}</p>
          <div className="mt-6 flex justify-center">
            <CoverageReviewButton variant="gold" size="lg" ctaLocation="buying_guide_final_cta">
              {FINAL_CTA.button}
            </CoverageReviewButton>
          </div>
          <p className="mt-4 text-xs text-paper/55">{FINAL_CTA.support}</p>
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
