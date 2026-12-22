import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { Section } from "@/components/site/section";
import { TrackedLink } from "@/components/site/tracked-link";
import { buttonVariants } from "@/components/ui/button";
import { articleSchema, breadcrumbSchema, buildMetadata, webPageSchema } from "@/lib/seo";
import { RESOURCES } from "@/lib/resource-content";
import { SITE } from "@/lib/site-data";

const SLUG = "what-does-a-hotel-answering-service-handle";
const PATH = `/resources/${SLUG}`;
const PAGE_URL = `${SITE.url}${PATH}`;
const TITLE = "What Does a Hotel Answering Service Handle? 10 Common Hotel Calls";
const SHORT_TITLE = "What Does a Hotel Answering Service Handle?";
const META_TITLE = "What Does a Hotel Answering Service Handle? | Guest Squad";
const DESCRIPTION =
  "Learn how a hotel answering service handles 10 common guest calls, from reservations and late arrivals to lockouts, complaints and emergency escalation.";
const CATEGORY = "Operational Guides";
const DATE_PUBLISHED = "2026-12-21T00:00:00+00:00";
const DATE_MODIFIED = "2026-12-22T00:00:00+00:00";
const DATE_LABEL = "21 December 2026";
const UPDATED_LABEL = "22 December 2026";
const SHOW_UPDATED = DATE_MODIFIED.slice(0, 10) !== DATE_PUBLISHED.slice(0, 10);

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
  ogType: "article",
  publishedTime: DATE_PUBLISHED,
  modifiedTime: DATE_MODIFIED,
});

const OPENING = [
  "A hotel answering service handles reservation inquiries, booking changes, late arrivals, lockouts, property questions, special requests, maintenance reports, complaints, group bookings and urgent calls. How much the agent can resolve during the call depends on the hotel’s systems, the decisions it authorizes and who’s available on site.",
  "Consider two guests who call at midnight and say, “I can’t get in.” One is at the wrong entrance. The other is at the right door with a valid code, but the lock won’t respond. Directions may solve the first problem in seconds. The second guest may need someone at the door.",
];

const ROUTING = {
  id: "call-routing",
  heading: "How to decide who handles a call",
  lead: "Start with one question. **What has to happen before the guest considers this resolved?**",
  items: [
    "**An answer.** The guest needs reliable information, such as where to park after the garage closes.",
    "**A decision or a system update.** Someone must check the reservation, apply a policy or change a record.",
    "**Action on site.** A staff member or local responder needs to inspect, deliver, repair or otherwise intervene.",
  ],
  after:
    "A single call can involve all three. If someone else needs to act, tell the guest who will follow up and when to expect an update. If anyone is in immediate danger, emergency action comes first.",
};

type Call = { id: string; heading: string; paragraphs: string[] };

const CALLS: Call[] = [
  {
    id: "new-reservations",
    heading: "1. New reservations",
    paragraphs: [
      "At 12:20 a.m. on Saturday, a traveler asks, “Do you have a room for tonight?”",
      "Ask when they plan to arrive and when they expect to check out. Someone who needs a bed right away may accidentally book a Saturday afternoon check-in.",
      "Check the property management system (PMS) for a room the hotel can release immediately. Confirm the correct stay dates, total price, checkout time and after-hours entry arrangements. If the hotel requires approval for overnight bookings, get it before promising a room.",
    ],
  },
  {
    id: "booking-changes",
    heading: "2. Reservation changes and cancellations",
    paragraphs: [
      "A guest wants to stay another night. The hotel has a vacancy, but another guest is due to check into that particular room.",
      "Check availability for the guest’s current room before offering an extension. If a move is necessary, explain the price difference, when the second room will be ready and where the guest can leave luggage in the meantime.",
      "For changes or cancellations, check the original booking channel and rate terms. If the booking platform must process the request, explain the steps and how the guest will know the change is confirmed. [Reservation support](/services/reservation-support) covers these changes within the permissions your hotel grants.",
    ],
  },
  {
    id: "late-arrivals",
    heading: "3. Late arrivals and incomplete check-in",
    paragraphs: [
      "A delayed flight puts a guest at the hotel two hours after reception closes. The guest has a confirmation email but never received arrival instructions.",
      "Check the reservation for outstanding steps, such as online registration. If the guest has already completed the form, check whether the hotel’s system recorded it before asking them to start over.",
      "Record the revised arrival time and confirm how the guest will enter the building. If an outstanding requirement needs staff approval, contact the duty manager while the guest is still traveling.",
    ],
  },
  {
    id: "lockouts",
    heading: "4. Lockouts and failed door codes",
    paragraphs: [
      "First, establish which door is causing trouble. A guest may be trying a room code at the building entrance.",
      "Follow the hotel’s identity verification procedure before discussing room assignments or access details. Once verified, check the assigned room, the code’s validity period and, where available, whether the lock received the latest update.",
      "If the lock is offline, repeatedly sending the same code wastes the guest’s time. Call the designated local contact and agree on a safe meeting point. If verification fails, follow the hotel’s in-person verification procedure.",
    ],
  },
  {
    id: "parking-and-directions",
    heading: "5. Parking, amenities and directions",
    paragraphs: [
      "“Do you have parking?” can mean “Will my van fit?” or “Can I get into the garage at 1 a.m.?”",
      "Ask when the guest will arrive and what they’re driving. Consult the hotel’s current parking instructions for clearance, fees, overnight access and alternatives if the lot is full. If parking is first come, first served, say so before the guest drives over.",
      "Repeated calls about the same entrance are a good reason to revise the arrival email.",
      "For a review of what guests need once reception closes, use this [after-hours hotel front desk checklist](/resources/after-hours-hotel-support-checklist).",
    ],
  },
  {
    id: "special-requests",
    heading: "6. Early check-in and special requests",
    paragraphs: [
      "A family arrives at noon. The previous guest has checked out, but housekeeping hasn’t released the room.",
      "A vacant room may still need cleaning or inspection. Check the room status and the hotel’s early arrival policy, including any fee. If housekeeping can’t confirm a time, offer a specific time for the next update and explain any luggage storage options.",
      "Record the request as pending until someone confirms it. The same distinction matters for extra bedding, cribs and late checkout.",
    ],
  },
  {
    id: "maintenance-and-housekeeping",
    heading: "7. Maintenance and housekeeping issues",
    paragraphs: [
      "A guest calls about water near the window during heavy rain. Ask whether water is still coming in, whether it’s spreading and whether anyone is at risk. The answers determine how quickly the hotel needs to respond.",
      "For an active leak, alert the designated on-site contact promptly and confirm they received the report. Check whether an alternative room is available under the hotel’s relocation policy. Even if the guest prefers to stay, keep the maintenance issue open until staff assess it.",
    ],
  },
  {
    id: "complaints",
    heading: "8. Guest complaints",
    paragraphs: [
      "A guest calls for the second time about a noisy air conditioner. The first agent offered a room change, but the guest’s children were asleep.",
      "Read the previous notes before asking the guest to repeat the story. A useful opening is, “I see you’d prefer to stay in the room. Would you like us to arrange a maintenance visit in the morning?”",
      "Confirm a suitable time, record any restrictions on room entry and assign the follow-up. If the guest also requests compensation, explain who will review it and when they can expect a response.",
    ],
  },
  {
    id: "group-bookings",
    heading: "9. Group and corporate booking inquiries",
    paragraphs: [
      "A wedding organizer asks for “ten rooms for the weekend.” The group needs four rooms on Friday, all ten on Saturday and just two on Sunday.",
      "Collect the number of rooms needed **for each night**, along with room preferences, billing arrangements, the organizer’s contact details and the deadline for a decision. This gives the sales team enough information to check availability and prepare a quote.",
      "Before ending the call, clarify whether the hotel has placed any rooms on hold. An organizer may otherwise assume the dates are secured. For groups that book across several properties, a [central reservations desk](/services/central-reservations) can handle these inquiries.",
    ],
  },
  {
    id: "emergencies",
    heading: "10. Urgent situations and emergencies",
    paragraphs: [
      "A caller reports smoke in a hallway. Anyone at the property who can safely do so should call local emergency services immediately. In the United States, call 911. Hotel approval and routine verification can wait.",
      "Remote agents need a plan for reaching responders where the hotel is located. [U.S. 911 guidance](https://www.911.gov/calling-911/frequently-asked-questions/) explains why a call placed from another city may be difficult to transfer. Keep verified local emergency contact numbers and the hotel’s full street address readily available.",
      "Follow the property’s emergency procedures and alert on-site staff without delaying emergency assistance.",
    ],
  },
];

const MATRIX = {
  caption: "Remote and on-site responsibilities",
  headers: ["Guest request", "What the remote agent can do with permission", "When someone else needs to act"],
  rows: [
    ["“Can I stay another night?”", "Confirm availability, quote the rate and update an eligible booking.", "A manager must approve a rate exception or staff must prepare a different room."],
    ["“Can I check in now?”", "Check room status and apply the early check-in policy.", "Housekeeping still needs to release the room."],
    ["“My code won’t work.”", "Verify identity and check the door, timing and lock status.", "The lock needs physical attention or identity must be verified in person."],
    ["“The room is leaking.”", "Assess urgency, arrange an authorized move and track the response.", "Local staff must inspect the room and address the leak."],
  ],
};

const INFO = {
  id: "property-information",
  heading: "What information does the answering team need?",
  lead: "Give the team a short property guide they can use while speaking with a guest. Include four essentials. A [guest messaging SOP](/resources/hotel-guest-messaging-sop-template) helps you record them.",
  items: [
    "**Property details.** List entrances, parking restrictions, reception hours, amenities and temporary closures.",
    "**System permissions.** Specify who can view reservations, change bookings, update room assignments and manage access.",
    "**Decision limits.** Document which fees apply, who can waive them and when a room move requires approval.",
    "**On-call contacts.** List the primary and backup contacts for each shift, how to reach them and when to try the backup.",
  ],
  after:
    "Test the guide with a midnight arrival. If the listed contact doesn’t answer, can the agent identify the next person to call without searching old messages?",
};

const ESCALATION = {
  id: "escalation",
  heading: "When should a call be escalated?",
  paragraphs: [
    "Escalate when the guest’s safety is at risk, a decision exceeds the agent’s authority or the next step requires someone on site. For time-sensitive issues, follow the hotel’s backup procedure if the first contact misses the agreed response window.",
    "A useful shift handover makes it clear who owes the guest the next update. Here’s an example for the leaking window.",
  ],
  handover: [
    "**10:15 p.m.** Guest reported water entering around the window. Offered a room move. Guest prefers to stay for now.",
    "**10:20 p.m.** Maintenance acknowledged the call and expects to arrive by 10:40 p.m.",
    "**Next action.** Overnight front desk agent to call the guest by 10:45 p.m. If maintenance hasn’t arrived, contact the duty manager. Keep the repair request open pending inspection.",
  ],
};

const TAKEAWAYS = {
  id: "key-takeaways",
  heading: "Key takeaways for hotel managers",
  paragraphs: [
    "Review a week of front desk calls. Mark which ones ended with an answer, which required a system update and which needed someone on site. Then look at repeat calls. Did the guest call back because instructions were unclear, approval was delayed or nobody followed up?",
    "That review tells you which calls you can delegate today and where your team needs better instructions or clearer authority.",
    "For help mapping those responsibilities to your property, explore Guest Squad’s [hotel answering service](/services/hotel-answering-service).",
  ],
  cta: "Get a Coverage Quote",
};

const COMMON_CALLS = { id: "common-calls", heading: "10 common hotel calls and how to handle them" };
const REMOTE = { id: "remote-resolution", heading: "Which hotel calls can be resolved remotely?" };

const TOC = [
  { id: ROUTING.id, label: ROUTING.heading },
  {
    id: COMMON_CALLS.id,
    label: COMMON_CALLS.heading,
    children: CALLS.map((c) => ({ id: c.id, label: c.heading })),
  },
  { id: REMOTE.id, label: REMOTE.heading },
  { id: INFO.id, label: INFO.heading },
  { id: ESCALATION.id, label: ESCALATION.heading },
  { id: TAKEAWAYS.id, label: TAKEAWAYS.heading },
];

const RELATED_SLUGS = ["how-to-choose-hotel-answering-service", "after-hours-hotel-support-checklist"];

function strip(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}

const ALL_TEXT = [
  ...OPENING,
  ROUTING.heading,
  ROUTING.lead,
  ...ROUTING.items,
  ROUTING.after,
  COMMON_CALLS.heading,
  ...CALLS.flatMap((c) => [c.heading, ...c.paragraphs]),
  REMOTE.heading,
  MATRIX.caption,
  ...MATRIX.headers,
  ...MATRIX.rows.flat(),
  INFO.heading,
  INFO.lead,
  ...INFO.items,
  INFO.after,
  ESCALATION.heading,
  ...ESCALATION.paragraphs,
  ...ESCALATION.handover,
  TAKEAWAYS.heading,
  ...TAKEAWAYS.paragraphs,
  TAKEAWAYS.cta,
]
  .map(strip)
  .join(" ");

const WORD_COUNT = ALL_TEXT.split(/\s+/).filter(Boolean).length;
const READING_MINUTES = Math.max(1, Math.ceil(WORD_COUNT / 200));

/** Renders [label](href) links and **bold** spans. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = /^https?:\/\//.test(link[2]);
          return external ? (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-dark underline underline-offset-4 hover:text-gold"
            >
              {link[1]}
            </a>
          ) : (
            <Link key={i} href={link[2]} className="text-gold-dark underline underline-offset-4 hover:text-gold">
              {link[1]}
            </Link>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        return bold ? (
          <strong key={i} className="font-semibold text-ink">
            {bold[1]}
          </strong>
        ) : (
          part
        );
      })}
    </>
  );
}

function P({ text }: { text: string }) {
  return (
    <p className="mb-4 text-base leading-relaxed text-ink-soft">
      <RichText text={text} />
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mb-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-ink-soft marker:text-gold-dark">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

const H2_CLASS = "text-2xl font-medium leading-snug text-ink";

export default function WhatDoesAHotelAnsweringServiceHandlePage() {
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
            articleSection: CATEGORY,
            wordCount: WORD_COUNT,
            timeRequired: `PT${READING_MINUTES}M`,
            about: { "@id": `${SITE.url}/services/hotel-answering-service#service` },
            author: AUTHOR,
          }),
          webPageSchema({
            name: META_TITLE,
            description: DESCRIPTION,
            path: PATH,
            inLanguage: "en-US",
            dateModified: DATE_MODIFIED,
            about: { "@id": `${SITE.url}/services/hotel-answering-service#service` },
            mainEntityId: `${PAGE_URL}#article`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: SHORT_TITLE, path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: SHORT_TITLE, path: PATH },
        ]}
      />

      <article>
        <header className="border-b border-line bg-paper py-14 md:py-20">
          <div className="container max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{CATEGORY}</p>
            <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">{TITLE}</h1>
            <p className="mt-6 text-xs text-ink-muted">
              By{" "}
              <Link href="/about" className="font-medium text-ink-soft underline underline-offset-4 hover:text-ink">
                Khadija Khalid
              </Link>
              , Co-founder · Published <time dateTime={DATE_PUBLISHED.slice(0, 10)}>{DATE_LABEL}</time>
              {SHOW_UPDATED && (
                <>
                  {" "}· Updated <time dateTime={DATE_MODIFIED.slice(0, 10)}>{UPDATED_LABEL}</time>
                </>
              )}{" "}
              · {READING_MINUTES} min read
            </p>
          </div>
        </header>

        <Section compact>
          <div className="mx-auto max-w-3xl">
            {OPENING.map((t) => (
              <P key={t} text={t} />
            ))}

            <nav aria-label="On this page" className="my-10 rounded-lg border border-line bg-surface p-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">On this page</p>
              <ul className="space-y-2">
                {TOC.map((item) => (
                  <li key={item.id} className="text-sm leading-snug">
                    <a href={`#${item.id}`} className="text-ink-soft hover:text-gold-dark">
                      {item.label}
                    </a>
                    {item.children && (
                      <ul className="mt-2 grid gap-x-6 gap-y-1.5 pl-4 sm:grid-cols-2">
                        {item.children.map((c) => (
                          <li key={c.id} className="text-sm leading-snug">
                            <a href={`#${c.id}`} className="text-ink-muted hover:text-gold-dark">
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <section id={ROUTING.id} aria-labelledby={`${ROUTING.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${ROUTING.id}-heading`} className={H2_CLASS}>
                {ROUTING.heading}
              </h2>
              <div className="mt-4">
                <P text={ROUTING.lead} />
                <List items={ROUTING.items} />
                <P text={ROUTING.after} />
              </div>
            </section>

            <section id={COMMON_CALLS.id} aria-labelledby={`${COMMON_CALLS.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${COMMON_CALLS.id}-heading`} className={H2_CLASS}>
                {COMMON_CALLS.heading}
              </h2>
              {CALLS.map((c) => (
                <div key={c.id} id={c.id} className="mt-8 scroll-mt-24">
                  <h3 className="text-xl font-medium leading-snug text-ink">{c.heading}</h3>
                  <div className="mt-3">
                    {c.paragraphs.map((t) => (
                      <P key={t} text={t} />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section id={REMOTE.id} aria-labelledby={`${REMOTE.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${REMOTE.id}-heading`} className={H2_CLASS}>
                {REMOTE.heading}
              </h2>
              <div
                role="region"
                aria-label="Remote and on-site responsibilities table, scrollable"
                tabIndex={0}
                className="mt-6 overflow-x-auto rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <table className="w-full min-w-[34rem] text-sm">
                  <caption className="pb-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    {MATRIX.caption}
                  </caption>
                  <thead>
                    <tr>
                      {MATRIX.headers.map((h) => (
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
                    {MATRIX.rows.map((row) => (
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
            </section>

            <section id={INFO.id} aria-labelledby={`${INFO.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${INFO.id}-heading`} className={H2_CLASS}>
                {INFO.heading}
              </h2>
              <div className="mt-4">
                <P text={INFO.lead} />
                <List items={INFO.items} />
                <P text={INFO.after} />
              </div>
            </section>

            <section id={ESCALATION.id} aria-labelledby={`${ESCALATION.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${ESCALATION.id}-heading`} className={H2_CLASS}>
                {ESCALATION.heading}
              </h2>
              <div className="mt-4">
                {ESCALATION.paragraphs.map((t) => (
                  <P key={t} text={t} />
                ))}
                <blockquote className="mb-4 space-y-3 rounded-r-lg border-l-4 border-gold bg-surface p-5 text-base leading-relaxed text-ink-soft">
                  {ESCALATION.handover.map((t) => (
                    <p key={t}>
                      <RichText text={t} />
                    </p>
                  ))}
                </blockquote>
              </div>
            </section>

            <section id={TAKEAWAYS.id} aria-labelledby={`${TAKEAWAYS.id}-heading`} className="mt-12 scroll-mt-24">
              <h2 id={`${TAKEAWAYS.id}-heading`} className={H2_CLASS}>
                {TAKEAWAYS.heading}
              </h2>
              <div className="mt-4">
                {TAKEAWAYS.paragraphs.map((t) => (
                  <P key={t} text={t} />
                ))}
                <TrackedLink
                  href="/contact"
                  eventName="article_cta_click"
                  eventParams={{ article_slug: SLUG, placement: "article_close", destination: "/contact" }}
                  className={`${buttonVariants({ variant: "gold", size: "lg" })} mt-2`}
                >
                  {TAKEAWAYS.cta}
                </TrackedLink>
              </div>
            </section>
          </div>
        </Section>
      </article>

      <Section surface>
        <h2 className="text-2xl font-medium text-ink">Related resources</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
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
