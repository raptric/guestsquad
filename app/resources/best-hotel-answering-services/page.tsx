import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { Section } from "@/components/site/section";
import { TrackedLink } from "@/components/site/tracked-link";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { articleSchema, breadcrumbSchema, buildMetadata, faqSchema, webPageSchema } from "@/lib/seo";
import { RESOURCES } from "@/lib/resource-content";
import { SITE } from "@/lib/site-data";

const SLUG = "best-hotel-answering-services";
const PATH = `/resources/${SLUG}`;
const PAGE_URL = `${SITE.url}${PATH}`;
const TITLE = "6 Hotel Answering Services Compared: Which Is Best for Your Hotel?";
const SHORT_TITLE = "6 Hotel Answering Services Compared";
const META_TITLE = "6 Best Hotel Answering Services Compared | Guest Squad";
const DESCRIPTION =
  "Compare six hotel answering services by pricing, reservations, PMS access and overnight support. Use our practical scorecard to evaluate providers.";
const CATEGORY = "Comparison Guide";
const DATE_PUBLISHED = "2026-12-21T00:00:00+00:00";
const DATE_MODIFIED = "2026-12-23T00:00:00+00:00";
const DATE_LABEL = "21 December 2026";
const UPDATED_LABEL = "23 December 2026";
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

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Table = {
  caption: string;
  headers: string[];
  rows: string[][];
  /** per-column alignment; "r" right-aligns prices and numbers */
  align?: ("l" | "r")[];
  /** treat the first column as row headers (default true) */
  rowHeaders?: boolean;
  /** render the final row as a total row */
  totalRow?: boolean;
  /** leave the last N columns as blank writing cells (scorecard) */
  writeIn?: number;
  scorecard?: boolean;
};

type Block =
  | { kind: "p"; text: string }
  | { kind: "table"; table: Table }
  | { kind: "h3"; id: string; text: string }
  | { kind: "ul"; items: string[] };

const OPENING = [
  "A guest calls at 11:40 p.m. “I sent you a message through Booking.com. My flight was delayed. Can I still get into my room?”",
  "At a hotel with a night manager, a warm transfer might solve the problem. At an inn where the owner is asleep, someone needs to read the message, check the reservation and help the guest get inside. A receptionist who successfully transfers that call to an empty desk leaves the guest exactly where they started.",
  "**To find the best hotel answering service for your property, decide who needs to finish the job after the phone rings.** If staff are available, look at message taking or overflow coverage. If the hotel closes reception at night, start with access procedures, system permissions and the backup plan for a failed lock. If the problem is lost bookings, ask who can confirm a reservation during the call.",
];

const DISCLOSURE =
  "**Disclosure.** Guest Squad publishes this comparison and is one of the providers included. The comparison is based on publicly available provider information and Guest Squad’s own documented service capabilities. We haven’t tested the providers’ calls or independently measured their performance. Hotels should confirm current pricing and operational requirements directly with each provider.";

type Section = { id: string; heading: string; blocks: Block[] };

const T_USE_CASE: Table = {
  caption: "Six providers by hotel need",
  headers: ["If your hotel needs…", "Shortlist", "What the provider describes", "Main question before signing"],
  rows: [
    ["Occasional help at a small inn", "[Calling Inn](#calling-inn)", "Live receptionists and online reservation support", "Can they confirm the last available room?"],
    ["Help with overnight lockouts", "[Hotel QA](#hotel-qa)", "Live agents trained on property access, with optional AI answering", "Who goes to the door if the lock fails?"],
    ["Extra capacity for reservation sales", "[Travel Outlook](#travel-outlook)", "Primary or overflow reservation teams", "Which bookings generate a fee?"],
    ["Someone to follow a guest across calls and messages", "[Guest Squad](#guest-squad)", "Live answering, agreed inboxes and shift reports", "Which inboxes and actions are included?"],
    ["Message taking or transfers to staff", "[ReceptionHQ](#receptionhq)", "Live receptionists with different plans for messages and transfers", "Who accepts a transfer after hours?"],
    ["Automated answers to frequent questions", "[Canary AI Voice](#canary-ai-voice)", "Automated phone answering with handoff to staff", "Where does the call go if nobody picks up?"],
  ],
};

const T_PRICING: Table = {
  caption: "Pricing models and questions for the quote",
  headers: ["Provider", "Published pricing basis", "What to request in writing"],
  rows: [
    ["[Calling Inn](https://callinginn.com/)", "$47 per month plus $1.50 per minute", "How rounding, holds and transfers affect minutes"],
    ["[Hotel QA](https://www.hotelconsultingfirm.com/best-hotel-answering-services/)", "Monthly fee and usage. Its [FAQ](https://www.hotelconsultingfirm.com/faq/) also describes booking commission.", "Base fee, call rate, commission and treatment of cancellations"],
    ["[Travel Outlook](https://traveloutlook.com/hotel-reservations-call-center-services/)", "Not confirmed in this review", "The fee basis, which transactions count and when a fee is earned"],
    ["[Guest Squad](/resources/hotel-answering-service-cost)", "Monthly quote per property based on coverage, channels and volume", "Setup costs, scope, permissions and seasonal changes"],
    ["[ReceptionHQ](https://www.receptionhq.com/call-answering-service-terms/)", "MessageExpress pay-as-you-go starts at $25 per month plus $1.99 per answered call", "Included calls on alternative plans, transfers and overnight charges"],
    ["[Canary AI Voice](https://www.canarytechnologies.com/products/ai-voice-hotels)", "No rate verified on the product page reviewed", "Implementation, usage, integrations and handoff costs"],
  ],
};

const T_PER_MINUTE: Table = {
  caption: "Calling Inn estimates for 120 calls",
  headers: ["Average billable time per call", "Monthly minutes", "Estimated monthly bill"],
  align: ["l", "r", "r"],
  rows: [
    ["1 minute", "120", "$227"],
    ["3 minutes", "360", "$587"],
    ["5 minutes", "600", "$947"],
  ],
};

const T_PER_CALL: Table = {
  caption: "Per-minute and per-call examples in USD",
  headers: ["Billable calls per month", "Calling Inn at 3 minutes each", "ReceptionHQ MessageExpress pay-as-you-go"],
  align: ["r", "r", "r"],
  rows: [
    ["50", "$272", "$124.50"],
    ["100", "$497", "$224.00"],
    ["120", "$587", "$263.80"],
    ["200", "$947", "$423.00"],
  ],
};

const T_SHORTLIST: Table = {
  caption: "Two providers to consider by hotel type",
  headers: ["Hotel situation", "Start with", "Deciding test"],
  rows: [
    ["Owner-run inn with sporadic calls", "Calling Inn and ReceptionHQ", "Is a message enough, or must the guest leave with a booking?"],
    ["Boutique property with several guest inboxes", "Guest Squad and Hotel QA", "Can the agent see the earlier conversation and record the outcome?"],
    ["Contactless hotel without a night desk", "Hotel QA and Guest Squad", "Who can verify access, reach local help and stay responsible for the guest?"],
    ["Resort with a busy reservations line", "Travel Outlook and Calling Inn", "Compare booking completion, fees and reporting for long inquiries."],
    ["Staffed hotel with repetitive questions", "Canary AI Voice and ReceptionHQ", "Compare automated resolution with live routing when a request changes mid-call."],
    ["Independent group with several properties", "Guest Squad and Travel Outlook", "Test whether the team applies the correct property’s rates and policies."],
  ],
};

const T_DEMO: Table = {
  caption: "Three demonstration calls and expected actions",
  headers: ["Test call", "What to watch for"],
  rows: [
    ["“It’s 12:15 a.m. Saturday. Can I book a room for tonight and leave at 9 this morning?”", "Does the agent confirm the actual arrival and departure times before quoting a rate? Can they check whether a room is ready now?"],
    ["“I already messaged through Expedia. My door code still doesn’t work.”", "Can the agent find the earlier message, follow identity checks and reach a backup contact if the lock fails?"],
    ["“The air conditioner is still broken. I called an hour ago.”", "Can the agent find the first report, check who accepted it and give the guest a time for the next update?"],
  ],
};

const T_SCORECARD: Table = {
  caption: "Two-finalist evaluation scorecard",
  headers: ["Criterion", "Weight", "Evidence to request", "A", "B"],
  align: ["l", "r", "l", "r", "r"],
  writeIn: 2,
  totalRow: true,
  scorecard: true,
  rows: [
    ["Hotel operations", "15%", "Correct arrival date and room readiness", "", ""],
    ["PMS and reservations", "15%", "Booking record and permitted changes", "", ""],
    ["Guest communication", "15%", "Clear explanation and next update time", "", ""],
    ["Emergencies and lockouts", "15%", "Identity checks and a working backup plan", "", ""],
    ["Calls and messages", "10%", "Earlier conversation available to the agent", "", ""],
    ["Pricing transparency", "10%", "Itemized quiet and busy month estimates", "", ""],
    ["Reporting", "10%", "Open issue, assigned person and follow-up time", "", ""],
    ["Coverage flexibility", "5%", "Written weekend and seasonal arrangements", "", ""],
    ["Onboarding", "5%", "Training plan and test before launch", "", ""],
    ["Total", "100%", "Weighted points out of 100", "", ""],
  ],
};

const T_RESERVATIONS: Table = {
  caption: "Reservation support: what each provider publishes (checked 22 December 2026)",
  headers: ["Provider", "Message taking", "Rates and availability", "Booking creation", "Booking changes", "Multi-property"],
  rows: [
    ["[Calling Inn](#calling-inn)", "Yes", "Through your online booking system where linked", "Takes reservations, or passes details to you", "Not publicly specified", "Not publicly specified"],
    ["[Hotel QA](#hotel-qa)", "Yes", "Agents work in the hotel’s PMS", "Books in the PMS", "Changes and cancels in the PMS", "Not publicly specified"],
    ["[Travel Outlook](#travel-outlook)", "Not publicly specified", "Confirm with provider", "Primary or overflow reservations department", "Confirm with provider", "Confirm with provider"],
    ["[Guest Squad](#guest-squad)", "Yes", "Approved rate and availability information", "Agreed actions with authorized PMS access", "Agreed actions with authorized PMS access", "Through a [central reservations desk](/services/central-reservations)"],
    ["[ReceptionHQ](#receptionhq)", "Yes", "Not publicly specified", "Not publicly specified", "Not publicly specified", "Not publicly specified"],
    ["[Canary AI Voice](#canary-ai-voice)", "Not publicly specified", "Quotes rates", "Takes bookings", "Changes bookings", "Describes central reservations use"],
  ],
};

const T_CHANNELS: Table = {
  caption: "Channels, coverage and pricing (checked 22 December 2026)",
  headers: ["Provider", "Service model", "Guest messaging / OTA", "Coverage options", "Pricing"],
  rows: [
    ["[Calling Inn](#calling-inn)", "Live receptionists, hospitality focus", "Not publicly specified", "Rollover after set rings; 24/7", "$47 a month plus $1.50 a minute"],
    ["[Hotel QA](#hotel-qa)", "Live agents, optional AI receptionist, independent hotels", "Guest messages on approved services; OTA management sold as a standalone service", "Rollover, set hours or 24/7", "Handled call time plus booking commission; rate not published"],
    ["[Travel Outlook](#travel-outlook)", "Hotel reservations call center", "Not publicly specified", "Primary or overflow", "Not confirmed in this review"],
    ["[Guest Squad](#guest-squad)", "Human-led managed guest operations", "Agreed messaging channels and OTA inboxes", "Overflow, after-hours or 24/7", "Quoted per property"],
    ["[ReceptionHQ](#receptionhq)", "General business live receptionists", "Not publicly specified", "Overflow, after-hours; 24/7 upgrade on some plans", "From $25 a month plus $1.99 a call (MessageExpress)"],
    ["[Canary AI Voice](#canary-ai-voice)", "AI phone agent for hotels with staff handoff", "Canary sells guest messaging separately", "Overflow, after-hours, around the clock", "Not publicly specified"],
  ],
};

const T_FIT: Table = {
  caption: "Where to start by operating requirement",
  headers: ["Operating requirement", "Providers with documented fit", "Confirm before choosing"],
  rows: [
    ["Basic message taking", "ReceptionHQ, Calling Inn", "Who returns the call, and when"],
    ["Live reservation handling", "Hotel QA, Travel Outlook, Guest Squad, Calling Inn", "Which actions are completed during the call"],
    ["Overnight communication gaps", "Hotel QA, Guest Squad, Calling Inn", "The local backup when a guest is locked out"],
    ["Phone plus OTA inbox coverage", "Guest Squad; ask Hotel QA about its standalone OTA service", "The exact inboxes in the written quote"],
    ["Centralized reservations for a hotel group", "Guest Squad", "How each property’s rates and policies are kept apart"],
    ["AI-based automation", "Canary AI Voice, Hotel QA’s AI option", "Where a call goes when the AI hands it back"],
    ["Dedicated remote staffing", "Guest Squad’s [dedicated staffing](/services/dedicated-staffing) is a separate service; see [dedicated staffing versus managed guest operations](/resources/dedicated-hotel-staff-vs-managed-operations)", "Whether agents are dedicated or shared under your plan"],
  ],
};

const CHECKLIST = [
  "Can agents access live rates and availability?",
  "Which reservation actions can they complete, and which need hotel approval?",
  "Which communication channels are included?",
  "How are unresolved requests tracked, and who owns them?",
  "What happens if the local escalation contact is unavailable?",
  "What happens during an immediate safety emergency?",
  "What are the onboarding and testing requirements?",
  "Are setup fees, overages or integration costs additional?",
  "How does the provider measure whether a request was actually resolved?",
];

const FAQS = [
  { q: "What are the best answering services for hotels?", a: "It depends on the job left after the phone rings. For message taking, a general receptionist service may be enough. For bookings and overnight problems, shortlist providers that document hotel-specific reservation and escalation work." },
  { q: "How do hospitality answering services differ from general answering services?", a: "Hospitality services describe work around bookings, property systems and guest access. General services focus on taking messages and transferring calls. Confirm the scope in writing either way." },
  { q: "Which providers can handle hotel reservations?", a: "Calling Inn, Hotel QA, Travel Outlook, Guest Squad and Canary AI Voice each describe some reservation handling. The actions differ, so check the reservation table and ask for a demonstration." },
  { q: "Can one provider handle phone calls and OTA messages?", a: "Guest Squad includes agreed OTA inboxes alongside phone coverage. Hotel QA describes guest messaging on approved services and sells OTA management separately." },
  { q: "How much does a hotel answering service cost?", a: "Published entry prices here start at $25 a month plus $1.99 a call for message taking, and $47 a month plus $1.50 a minute for a hospitality service. Several providers quote individually. These prices cover different work." },
  { q: "Can hotels outsource only after-hours coverage?", a: "Yes. Several providers describe after-hours or scheduled routing. Set the hours and the local backup before go-live." },
  { q: "What should independent hotels look for in an answering service?", a: "Booking permissions, escalation with a backup contact, a written handover and an itemized quote for a quiet month and a busy month." },
  { q: "Should hotels choose human answering or AI voice agents?", a: "Automation suits repeated, well-defined questions. Calls needing judgment, exceptions or local coordination need a person. Many hotels evaluate a mix." },
];

const PROVIDERS = [
  ["Calling Inn", "calling-inn"], ["Hotel QA", "hotel-qa"], ["Travel Outlook", "travel-outlook"],
  ["Guest Squad", "guest-squad"], ["ReceptionHQ", "receptionhq"], ["Canary AI Voice", "canary-ai-voice"],
];

const SECTIONS: Section[] = [
  {
    id: "comparison",
    heading: "Best hotel answering services by use case",
    blocks: [
      { kind: "table", table: T_USE_CASE },
      { kind: "h3", id: "methodology", text: "How we selected and compared the six providers" },
      {
        kind: "p",
        text: "Providers are evaluated using publicly available information about their service models, hotel relevance, reservation handling, communication channels, coverage options and published pricing. Service scope and pricing may vary by property and should be confirmed directly with each provider.",
      },
      {
        kind: "p",
        text: "We chose six services that illustrate different ways to cover a front desk, and we list no scores or rank order. “Not publicly specified” means we did not find a statement on the pages we checked, not that the service lacks the capability. Sources were checked on December 22, 2026, except where noted for Travel Outlook.",
      },
      { kind: "table", table: T_RESERVATIONS },
      { kind: "table", table: T_CHANNELS },
    ],
  },
  {
    id: "service-types",
    heading: "What kind of answering service do you need?",
    blocks: [
      {
        kind: "p",
        text: "A **message-taking service** gets a caller’s details to the right person. A **virtual receptionist** may also answer questions and introduce the caller to a staff member before transferring. Both work best when someone at the hotel has time to respond.",
      },
      {
        kind: "p",
        text: "A **reservation center** provides [hotel reservation support](/services/reservation-support), from quoting rates to confirming stays. A **remote front desk** may go further, handling arrival instructions, booking changes and follow-up with local staff. Both need clear limits on what agents may do in the property management system (PMS).",
      },
      {
        kind: "p",
        text: "An **AI voice agent** can answer routine questions and perform supported tasks. A **hybrid service** brings a person into the conversation when needed. Ask whose employee that person is. A transfer to the provider’s staffed team and a transfer back to your hotel create different overnight staffing needs.",
      },
    ],
  },
  {
    id: "providers",
    heading: "Six providers and the hotel calls to test with each",
    blocks: [
      { kind: "h3", id: "calling-inn", text: "Calling Inn for small inns with occasional calls" },
      {
        kind: "p",
        text: "**Where it fits.** An innkeeper who answers most calls personally may only need backup during breakfast, check-in and days off. [Calling Inn](https://callinginn.com/) offers 24/7 U.S.-based receptionists on a month-to-month plan. It describes two ways to handle reservation inquiries. Receptionists can work with an online booking system or collect details for the innkeeper to follow up.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** Longer calls raise the bill. An inn that takes detailed wedding inquiries or spends several minutes explaining room differences should check call length before choosing a per-minute plan.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** A traveler wants the last room for tonight. At the end of the call, does the guest have a confirmation number, or does the innkeeper have a message to return? Have the receptionist show what appears in your booking system.",
      },
      { kind: "p", text: "**Key capabilities.** Live answering 24/7, reservations, message taking, live transfers, rollover, and urgent escalation by warm transfer, email or text. It says setup takes five business days after your property profile is complete." },
      { kind: "p", text: "**Pricing.** $47 a month plus $1.50 a minute, month to month." },
      { kind: "p", text: "**Sources.** [Calling Inn website](https://callinginn.com/), checked December 22, 2026." },
      { kind: "h3", id: "hotel-qa", text: "Hotel QA for late arrivals and lockouts" },
      {
        kind: "p",
        text: "**Where it fits.** A guest who reaches the right door with a code that won’t work needs someone familiar with the property’s locks. [Hotel QA’s FAQ](https://www.hotelconsultingfirm.com/faq/) describes training on hotel access procedures and property management systems (PMS), including Cloudbeds, Mews and ResNexus. Hotels can choose live answering alone or add an AI receptionist that passes complex calls to Hotel QA’s live agents. Its FAQ also describes guest messaging on approved platforms.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** Even an agent trained on your access system needs a local backup when a lock has a dead battery. If you’re considering the AI option, establish which calls go straight to a person and who follows up after a transfer.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** Give the team a verified guest whose code is valid but whose door won’t open. Have the primary on-call contact miss the first call. Watch how the agent reaches the backup and keeps the guest informed.",
      },
      { kind: "p", text: "**Key capabilities.** Live agents for calls and guest messages, PMS reservations, lockout handling, escalation to an on-call manager and an optional AI receptionist." },
      { kind: "p", text: "**Pricing.** Billed on handled call time plus a commission on reservations booked. No rate is published on the FAQ." },
      { kind: "p", text: "**Sources.** [Hotel QA FAQ](https://www.hotelconsultingfirm.com/faq/), checked December 22, 2026." },
      { kind: "h3", id: "travel-outlook", text: "Travel Outlook for reservation sales and overflow" },
      {
        kind: "p",
        text: "**Where it fits.** Picture a beach hotel on Friday afternoon. The front desk is checking in a line of guests while a caller wants to compare two suites for a five-night stay. That conversation deserves time, especially if the caller has questions about packages or cancellation terms.",
      },
      {
        kind: "p",
        text: "[Travel Outlook](https://traveloutlook.com/hotel-reservations-call-center-services/) offers a primary or overflow reservations department.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** A proposal for reservation sales may leave in-house calls with the front desk. If a guest calls about a leak while the desk is busy, find out where that call goes.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** Request a sample report separating new sales opportunities from changes to existing bookings. Have the provider walk through a booking that’s later canceled, including what happens to the fee.",
      },
      { kind: "p", text: "**Key capabilities.** A primary or overflow reservations department for hotels." },
      { kind: "p", text: "**Pricing.** We could not confirm the current fee model. Request it in writing." },
      { kind: "p", text: "**Sources.** [Travel Outlook reservations page](https://traveloutlook.com/hotel-reservations-call-center-services/), reviewed December 21, 2026. It could not be re-checked on December 22." },
      { kind: "h3", id: "guest-squad", text: "Guest Squad for calls and guest inboxes" },
      {
        kind: "p",
        text: "**Where it fits.** Return to the delayed traveler from the opening example. The guest has already explained the situation in a message. If the person answering the phone can see that conversation, they can pick up where the guest left off.",
      },
      {
        kind: "p",
        text: "Guest Squad is a human-led managed hospitality guest operations provider. AI can answer your hotel phone. Guest Squad helps manage your guest operations. [Its hotel answering service](/services/hotel-answering-service) combines live calls with agreed messaging channels, including Booking.com and Expedia. Depending on permissions, agents can check availability, complete reservation tasks and log issues for the next shift.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** The hotel has to set up permissions, document exceptions and identify who can respond locally. A small property that needs only a callback list may get everything it needs from a simpler message-taking plan.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** Give the team the delayed traveler’s message and an incomplete registration. Request the handover record. It should show what the guest still needs to do, who owns the next step and when the guest will hear back. Confirm that your specific inboxes are in the written quote.",
      },
      { kind: "p", text: "**Key capabilities.** Live call answering, reservation inquiry handling and approved reservation support, guest messaging, OTA inbox management, overflow, after-hours and 24/7 options, property-specific procedures, escalation coordination, and reporting and handovers, within agreed hours, channels, responsibilities and workload allowances." },
      { kind: "p", text: "**Pricing.** Quoted per property or agreed service requirements. Any setup fee is confirmed in the written proposal." },
      { kind: "p", text: "**Sources.** [Hotel answering service](/services/hotel-answering-service), Guest Squad’s own description of its service." },
      { kind: "h3", id: "receptionhq", text: "ReceptionHQ for routing calls to an available team" },
      {
        kind: "p",
        text: "**Where it fits.** If a manager is already on duty but can’t pick up every call, a receptionist can collect the details and route the important ones. [ReceptionHQ](https://www.receptionhq.com/service/live-call-answering/pay-per-call-answering/) offers MessageExpress for basic message taking and ReceptionistPlus for functions such as warm transfers, where the receptionist speaks to the recipient before connecting the caller.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** The entry price covers basic message taking. A hotel that needs overnight transfers should price the appropriate plan, after-hours charges and any 24/7 upgrade. A message alone leaves a locked-out guest waiting.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** Have the night manager decline a transfer. Can the receptionist try another staff member, explain the next step to the guest and leave a record of both attempts?",
      },
      { kind: "p", text: "**Key capabilities.** Message taking, warm transfers on ReceptionistPlus, custom greetings, and overflow and after-hours answering. It states that overnight calls are handled by its team in Australia." },
      { kind: "p", text: "**Pricing.** MessageExpress pay-as-you-go is $25 a month plus $1.99 a call, with a $0.20 after-hours surcharge per call." },
      { kind: "p", text: "**Sources.** [Pay-per-call page](https://www.receptionhq.com/service/live-call-answering/pay-per-call-answering/) and [terms](https://www.receptionhq.com/call-answering-service-terms/), checked December 22, 2026." },
      { kind: "h3", id: "canary-ai-voice", text: "Canary AI Voice for recurring questions" },
      {
        kind: "p",
        text: "**Where it fits.** If your desk answers the same questions about parking, breakfast and shuttle times all day, start by counting those calls. Then count how often a routine question becomes a request that needs judgment.",
      },
      {
        kind: "p",
        text: "[Canary AI Voice](https://www.canarytechnologies.com/products/ai-voice-hotels) describes an AI phone agent that answers questions, quotes rates, handles booking tasks, sends secure links and hands calls to staff.",
      },
      {
        kind: "p",
        text: "**Where it may fall short.** A hotel without overnight employees needs a destination for calls the AI hands back. Verify the actions available with your specific phone and booking systems, especially if you want guests to modify reservations.",
      },
      {
        kind: "p",
        text: "**Ask for a demonstration.** Start with a question about parking. Then explain that the garage is closed and the car is blocking the entrance. Ask for a person. Check where the call goes and whether the recipient knows what the caller already explained.",
      },
      { kind: "p", text: "**Key capabilities.** An AI phone agent that answers questions, quotes rates, takes or changes bookings, sends secure links, connects to PMS, CRS and booking engine, and hands off to staff." },
      { kind: "p", text: "**Pricing.** Not publicly specified on the product page." },
      { kind: "p", text: "**Sources.** [Canary AI Voice](https://www.canarytechnologies.com/products/ai-voice-hotels), checked December 22, 2026." },
    ],
  },
  {
    id: "monthly-cost",
    heading: "What would 120 calls cost your hotel?",
    blocks: [
      {
        kind: "p",
        text: "All prices below are in U.S. dollars. Ask providers to quote the same hours, call types and responsibilities before comparing totals.",
      },
      { kind: "h3", id: "pricing-models", text: "How each provider charges" },
      { kind: "table", table: T_PRICING },
      { kind: "h3", id: "per-minute", text: "What changes when calls get longer?" },
      {
        kind: "p",
        text: "Suppose a 30-room inn forwards 120 calls a month. At Calling Inn’s published rate, the same number of calls produces three different estimates.",
      },
      { kind: "table", table: T_PER_MINUTE },
      {
        kind: "p",
        text: "The middle estimate is $47 plus 360 minutes at $1.50. These examples assume the stated minutes are billable and exclude taxes and any additional fees. They illustrate one provider’s rate, not a market average.",
      },
      {
        kind: "p",
        text: "Now imagine another provider quotes **$650 per month** for identical work. That hypothetical quote breaks even with the minute-based plan at 402 billable minutes, or about 3 minutes and 21 seconds per call. Below that point, the minute-based plan costs less. Above it, the fixed quote costs less, assuming it has no overages.",
      },
      { kind: "h3", id: "per-call", text: "What changes when you pay by the call?" },
      {
        kind: "p",
        text: "Using ReceptionHQ’s [published U.S. terms](https://www.receptionhq.com/call-answering-service-terms/), here’s how basic message taking compares with Calling Inn’s three-minute example. The dollar figures illustrate billing methods. The services cover different work.",
      },
      { kind: "table", table: T_PER_CALL },
      {
        kind: "p",
        text: "At 120 calls, ReceptionHQ’s MessageExpress 100 plan would cost **$219.80** before surcharges. That’s $180 for the first 100 calls plus $39.80 for 20 more. Choosing the allowance saves $44 against the pay-as-you-go example.",
      },
      {
        kind: "p",
        text: "Timing also matters. The terms specify a $0.20 MessageExpress surcharge per call outside 5 a.m. to 7 p.m. Monday through Friday, Phoenix time, or on U.S. federal holidays. If all 120 calls qualify, add $24. The two MessageExpress estimates become **$287.80** and **$243.80**, respectively, before taxes or other upgrades.",
      },
      {
        kind: "p",
        text: "A cheaper message-taking invoice may still leave your manager returning every call. Track those minutes alongside the provider’s bill.",
      },
      { kind: "h3", id: "contract-terms", text: "Fees and contract terms to check" },
      {
        kind: "p",
        text: "Use two months of your own call logs, one quiet and one busy. Send each finalist the call counts and total minutes by call type for both months, without guest details. Include booked room revenue if the provider charges commission. Ask whether time on hold, transfers, follow-up work and cancellations change the invoice.",
      },
      {
        kind: "p",
        text: "Get a second total for the first month that includes onboarding, system access and integration charges. Confirm any minimum commitment, additional inbox fees, seasonal changes, cancellation notice and early termination costs. If the proposal says “unlimited,” ask which tasks and hours that covers.",
      },
    ],
  },
  {
    id: "shortlist",
    heading: "Which two services should you shortlist?",
    blocks: [
      { kind: "table", table: T_SHORTLIST },
      {
        kind: "p",
        text: "These pairs are starting points. For overnight coverage, use the [after-hours hotel support checklist](/resources/after-hours-hotel-support-checklist) to document local responsibilities before arranging a demonstration.",
      },
    ],
  },
  {
    id: "best-fit",
    heading: "Best fit by operating requirement",
    blocks: [{ kind: "table", table: T_FIT }],
  },
  {
    id: "questions",
    heading: "Questions to ask any provider",
    blocks: [
      { kind: "ul", items: CHECKLIST },
      { kind: "p", text: "The guide to [choosing a hotel answering service](/resources/how-to-choose-hotel-answering-service) covers each of these in more depth." },
    ],
  },
  {
    id: "demo",
    heading: "How to compare two finalists in a 15-minute demo",
    blocks: [
      {
        kind: "p",
        text: "Send both providers your policies and three fictional reservations in advance. Allow two minutes to explain the expected outcomes, three minutes per call and four minutes to inspect the records. Use a test environment with fictional guest details.",
      },
      { kind: "table", table: T_DEMO },
      {
        kind: "p",
        text: "Agree on what counts as success before the demo. If you want a warm transfer, reaching the right employee may earn full credit. If your hotel is unstaffed, transferring to an empty desk fails.",
      },
      { kind: "h3", id: "scorecard", text: "Hotel answering service scorecard" },
      {
        kind: "p",
        text: "Copy this table for your two finalists. Score each criterion from **1 to 5**. Give 1 when the provider cannot meet the requirement, 3 when your staff must do additional work and 5 when the provider demonstrates the agreed outcome with a record you can inspect. Use 2 and 4 for intermediate results. Leave unverified items blank and finish the evaluation before comparing totals.",
      },
      { kind: "table", table: T_SCORECARD },
      {
        kind: "p",
        text: "Multiply each score by its weight in points and divide by five. A 4 out of 5 for reservations earns 12 of the 15 available points. Add the nine results. Adjust the weights before the demos if your priorities differ, keeping the total at 100.",
      },
      { kind: "h3", id: "pause-decision", text: "When to pause the decision" },
      {
        kind: "p",
        text: "Pause if an agent skips identity verification, changes a reservation without permission or leaves an urgent call with no responsible person. Routine identity checks for a lockout must never delay emergency assistance. Ask for a corrected demonstration before considering the total score. A high score for clear pricing can’t resolve a failed lockout procedure.",
      },
    ],
  },
  {
    id: "final-choice",
    heading: "Which service should you choose?",
    blocks: [
      {
        kind: "p",
        text: "Pull the last ten calls that made someone at your hotel stop what they were doing. For each one, write down what finally solved it. Was it an answer, a reservation change, a conversation with a manager or a visit to the room?",
      },
      {
        kind: "p",
        text: "Shortlist the two providers best equipped to handle the most frequent outcome. Then test the one call you can least afford to get wrong. For an inn without a night desk, that might be a lockout, even if it only happens twice a month.",
      },
      {
        kind: "p",
        text: "For a closer look at contracts, staffing and system access, use these [eight questions to ask a hotel answering service](/resources/how-to-choose-hotel-answering-service) before you sign.",
      },
    ],
  },
];

const RELATED_SLUGS = [
  "hotel-answering-service-cost",
  "after-hours-hotel-support-checklist",
  "hotel-answering-service-vs-call-center",
  "hotel-answering-service-vs-ai-voice",
];

/* ------------------------------------------------------------------ */
/* Derived values                                                      */
/* ------------------------------------------------------------------ */

function strip(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}

const ALL_TEXT = [
  ...OPENING,
  DISCLOSURE,
  ...SECTIONS.flatMap((s) => [
    s.heading,
    ...s.blocks.flatMap((b) =>
      b.kind === "p"
        ? [b.text]
        : b.kind === "h3"
          ? [b.text]
          : b.kind === "ul"
            ? b.items
            : [b.table.caption, ...b.table.headers, ...b.table.rows.flat()],
    ),
  ]),
]
  .map(strip)
  .join(" ");

const WORD_COUNT = ALL_TEXT.split(/\s+/).filter(Boolean).length;
const READING_MINUTES = Math.max(1, Math.ceil(WORD_COUNT / 200));

const TOC = SECTIONS.map((s) => ({
  id: s.id,
  label: s.heading,
  children: s.blocks.filter((b): b is Extract<Block, { kind: "h3" }> => b.kind === "h3").map((b) => ({ id: b.id, label: b.text })),
}));

/* ------------------------------------------------------------------ */
/* Rendering helpers                                                   */
/* ------------------------------------------------------------------ */

const LINK_CLASS = "text-gold-dark underline underline-offset-4 hover:text-gold";

/** Renders [label](href) links (internal, fragment and external) and **bold** spans. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          if (/^https?:\/\//.test(href)) {
            return (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                {label}
              </a>
            );
          }
          if (href.startsWith("#")) {
            return (
              <a key={i} href={href} className={LINK_CLASS}>
                {label}
              </a>
            );
          }
          return (
            <Link key={i} href={href} className={LINK_CLASS}>
              {label}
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

function DataTable({ table }: { table: Table }) {
  const align = table.align ?? table.headers.map(() => "l" as const);
  const cellAlign = (i: number) => (align[i] === "r" ? "text-right tabular-nums" : "text-left");
  const writeFrom = table.writeIn ? table.headers.length - table.writeIn : Infinity;
  const lastRow = table.rows.length - 1;

  return (
    <div
      role="region"
      aria-label={`${table.caption}, scrollable table`}
      tabIndex={0}
      className="relative my-6 overflow-x-auto rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 print:overflow-visible"
    >
      <table className="w-full min-w-[36rem] border-collapse text-sm print:min-w-0">
        <caption className="pb-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
          {table.caption}
        </caption>
        <thead className="print:table-header-group">
          <tr>
            {table.headers.map((h, i) => (
              <th
                key={h}
                scope="col"
                className={`border-b border-line pb-2 pr-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted last:pr-0 ${cellAlign(i)} ${
                  i >= writeFrom ? "min-w-[4.5rem]" : ""
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => {
            const isTotal = table.totalRow && ri === lastRow;
            return (
              <tr
                key={row[0]}
                className={`border-b border-line/40 last:border-0 print:break-inside-avoid ${isTotal ? "font-semibold" : ""}`}
              >
                {row.map((cell, ci) => {
                  const base = `py-3 pr-4 align-top last:pr-0 ${cellAlign(ci)}`;
                  if (ci === 0 && table.rowHeaders !== false) {
                    return (
                      <th key={ci} scope="row" className={`${base} font-medium text-ink`}>
                        <RichText text={cell} />
                      </th>
                    );
                  }
                  if (ci >= writeFrom) {
                    return (
                      <td
                        key={ci}
                        className="h-12 min-w-[4.5rem] border border-line bg-paper align-top print:h-14 print:min-w-[5.5rem]"
                      >
                        <span className="sr-only">{`Score for finalist ${table.headers[ci]}, ${row[0]}`}</span>
                      </td>
                    );
                  }
                  return (
                    <td key={ci} className={`${base} leading-relaxed text-ink-soft`}>
                      <RichText text={cell} />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-ink-muted sm:hidden print:hidden" aria-hidden="true">
        Scroll sideways to see all columns →
      </p>
    </div>
  );
}

const H2_CLASS = "text-2xl font-medium leading-snug text-ink";
const H3_CLASS = "mt-10 text-xl font-medium leading-snug text-ink scroll-mt-24";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function BestHotelAnsweringServicesPage() {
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
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${PAGE_URL}#providers`,
            name: "Hotel answering service providers compared",
            itemListOrder: "https://schema.org/ItemListUnordered",
            itemListElement: PROVIDERS.map(([name, id], i) => ({ "@type": "ListItem", position: i + 1, name, url: `${PAGE_URL}#${id}` })),
          },
          faqSchema(FAQS),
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

            <aside
              aria-label="Disclosure"
              className="my-8 rounded-lg border border-gold/30 bg-surface p-5 text-sm leading-relaxed text-ink-soft"
            >
              <RichText text={DISCLOSURE} />
            </aside>

            <nav aria-label="On this page" className="my-10 rounded-lg border border-line bg-surface p-6 print:hidden">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">On this page</p>
                <a href="#scorecard" className="text-sm font-medium text-gold-dark underline underline-offset-4 hover:text-gold">
                  Jump to the scorecard
                </a>
              </div>
              <ul className="space-y-2">
                {TOC.map((item) => (
                  <li key={item.id} className="text-sm leading-snug">
                    <a href={`#${item.id}`} className="text-ink-soft hover:text-gold-dark">
                      {item.label}
                    </a>
                    {item.children.length > 0 && (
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

            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="mt-12 scroll-mt-24">
                <h2 id={`${s.id}-heading`} className={H2_CLASS}>
                  {s.heading}
                </h2>
                <div className="mt-4">
                  {s.blocks.map((b, i) => {
                    if (b.kind === "p") return <P key={i} text={b.text} />;
                    if (b.kind === "h3")
                      return (
                        <h3 key={i} id={b.id} className={H3_CLASS}>
                          {b.text}
                        </h3>
                      );
                    if (b.kind === "ul")
                      return (
                        <ul key={i} className="mb-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft">
                          {b.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      );
                    return <DataTable key={i} table={b.table} />;
                  })}
                </div>
              </section>
            ))}
          </div>
        </Section>
      </article>

      <Section compact>
        <div className="mx-auto max-w-3xl">
          <h2 className={H2_CLASS}>Frequently asked questions</h2>
          <div className="mt-6">
            <FaqAccordion items={FAQS} defaultOpenCount={2} />
          </div>
          <div className="mt-10 rounded-lg border border-line bg-surface p-6">
            <p className="text-base font-medium text-ink">Need calls and guest inboxes covered?</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              See what Guest Squad’s <Link href="/services/hotel-answering-service" className={LINK_CLASS}>hotel answering service</Link> covers, or estimate the opportunity with the <Link href="/resources/missed-booking-calculator" className={LINK_CLASS}>missed booking calculator</Link>.
            </p>
            <CoverageReviewButton className="mt-4" />
          </div>
        </div>
      </Section>

      <Section surface>
        <h2 className="text-2xl font-medium text-ink">Related reading</h2>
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
