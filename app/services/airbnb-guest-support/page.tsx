import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "Airbnb Guest Services & 24/7 Guest Support for Hosts";
const PATH = "/services/airbnb-guest-support";

export const metadata: Metadata = {
  ...buildMetadata({
    title: PAGE_TITLE,
    description:
      "Managed Airbnb guest support for hosts and property managers. Outsource guest messaging, booking inquiries, check-in assistance and overnight coverage.",
    path: PATH,
  }),
  title: { absolute: PAGE_TITLE },
  openGraph: {
    images: [{ url: `${SITE.url}/brand-assets/airbnb-guest-support-og.jpg`, width: 1200, height: 630 }],
  },
};

const FAQS = [
  {
    q: "Can I outsource Airbnb guest messaging without hiring a full-service co-host?",
    a: "Yes. Guest Squad provides managed Airbnb guest communication within an agreed scope while you retain ownership of your listings and control of your property management decisions.",
  },
  {
    q: "Can Guest Squad work through my existing Airbnb inbox or PMS?",
    a: "Yes, subject to system compatibility and authorized access. We confirm supported workflows and permissions during onboarding.",
  },
  {
    q: "How much does Airbnb guest messaging support cost?",
    a: "Pricing depends on listing count, coverage hours, message volume and operational responsibilities. Guest Squad provides a written proposal tailored to your requirements.",
  },
];

export default function AirbnbGuestSupportPage() {
  return (
    <>
      <ServicePageViewTracker serviceName="airbnb-guest-support" />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${SITE.url}${PATH}#service`,
            name: "Airbnb Guest Services",
            alternateName: ["Airbnb Guest Support", "Managed Airbnb Guest Messaging"],
            serviceType: "Managed Airbnb Guest Communication",
            category: "Hospitality Business Process Outsourcing",
            description:
              "Guest Squad provides managed Airbnb guest support for hosts and property managers including guest messaging, booking inquiry handling, check-in assistance, in-stay support and post-stay communication within agreed procedures.",
            url: `${SITE.url}${PATH}`,
            provider: { "@id": `${SITE.url}/#organization` },
            areaServed: "Worldwide",
            audience: [
              { "@type": "Audience", audienceType: "Airbnb Host" },
              { "@type": "BusinessAudience", businessType: "Short-Term Rental Operator" },
              { "@type": "BusinessAudience", businessType: "Vacation Rental Property Manager" },
            ],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
              opens: "00:00",
              closes: "23:59",
            },
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: `${SITE.url}${PATH}`,
              availableLanguage: { "@type": "Language", name: "English" },
            },
            mainEntityOfPage: { "@id": `${SITE.url}${PATH}#webpage` },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${SITE.url}${PATH}#webpage`,
            url: `${SITE.url}${PATH}`,
            name: PAGE_TITLE,
            description:
              "Managed Airbnb guest support for hosts and property managers. Outsource guest messaging, booking inquiries, check-in assistance and overnight coverage.",
            inLanguage: "en",
            dateModified: "2026-12-14",
            isPartOf: { "@id": `${SITE.url}/#website` },
            about: { "@id": `${SITE.url}${PATH}#service` },
            breadcrumb: { "@id": `${SITE.url}${PATH}#breadcrumb` },
            mainEntityOfPage: { "@id": `${SITE.url}${PATH}#service` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              "@id": `${SITE.url}${PATH}#primaryimage`,
              url: `${SITE.url}/brand-assets/airbnb-guest-support-og.jpg`,
              width: 1200,
              height: 630,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Airbnb Guest Services", path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Airbnb Guest Services", path: PATH },
        ]}
      />

      {/* 1. HERO */}
      <section className="border-b border-line bg-paper">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Managed Airbnb Guest Communication
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
              Airbnb Guest Services for Hosts and Property Managers
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Guest Squad provides 24/7 Airbnb guest support and managed guest messaging services for hosts, co-hosts and short-term rental property managers.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Our hospitality-trained agents handle booking inquiries, guest messages, check-in assistance and in-stay requests using your existing systems, listing-specific instructions and approved procedures.
            </p>
            <ul className="mt-5 flex flex-col gap-2">
              {[
                "Live human Airbnb guest messaging",
                "Overnight, overflow and 24/7 coverage",
                "Listing-specific guest communication",
                "Managed support without full property management",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CoverageReviewButton variant="gold" size="lg" ctaLocation="airbnb_hero">
                Get a Coverage Quote
              </CoverageReviewButton>
            </div>
            <p className="mt-5 text-sm text-ink-muted">Your listings. Your brand. Your guest support team.</p>
            <p className="mt-3 text-xs text-ink-soft">
              Need phone answering alongside messaging?{" "}
              <Link href="/services/vacation-rental-answering-service" className="text-gold-dark underline underline-offset-2 hover:text-gold">
                Vacation Rental Answering Service →
              </Link>
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/airbnb-guest-messaging-hero.webp"
              alt="Host managing Airbnb guest messages on laptop — inquiry about late check-in handled promptly."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. REASSURANCE STRIP */}
      <div className="border-b border-line bg-ink">
        <div className="container grid grid-cols-2 gap-5 py-7 md:grid-cols-4">
          {[
            { title: "Hospitality-Trained Agents", note: "Trained in guest communication and STR operations" },
            { title: "Listing-Specific Knowledge", note: "Individual property briefs for every listing" },
            { title: "Flexible Managed Coverage", note: "After-hours, overflow or continuous 24/7" },
            { title: "Host Ownership and Control", note: "You retain your listings and all property decisions" },
          ].map((p) => (
            <div key={p.title}>
              <p className="text-sm font-semibold text-paper">{p.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-paper/50">{p.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SUPPORTED SYSTEMS */}
      <Section id="systems">
        <SectionHeading
          eyebrow="Supported Systems"
          title="Airbnb Guest Support Within Your Existing Systems"
        />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Guest Squad works through compatible property management systems or appropriately authorized Airbnb co-host access, confirmed during onboarding. Access is configured around your existing tools and workflows rather than requiring a platform change.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { name: "Airbnb", ico: "/images/platforms/airbnb.png" },
            { name: "Guesty", ico: "/images/platforms/guesty.ico" },
            { name: "Hostaway", ico: "/images/platforms/hostaway.ico" },
            { name: "OwnerRez", ico: "/images/platforms/ownerrez.ico" },
            { name: "iGMS", ico: "/images/platforms/igms.ico" },
            { name: "Hospitable", ico: null },
            { name: "Lodgify", ico: null },
            { name: "Hostfully", ico: null },
          ].map((p) => (
            <span key={p.name} className="flex items-center gap-1.5 rounded border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-soft">
              {p.ico && <img src={p.ico} alt="" aria-hidden="true" className="h-3.5 w-3.5 object-contain" />}
              {p.name}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">Subject to compatibility confirmation. Guest Squad is not an official Airbnb integration partner or member of the Airbnb Co-Host Network.</p>
      </Section>

      {/* 4. CAPABILITIES */}
      <Section surface id="capabilities">
        <SectionHeading
          eyebrow="What We Handle"
          title="Managed Airbnb Guest Messaging and Support"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              label: "Airbnb Guest Messaging",
              body: "Monitor and respond to guest messages using your listing instructions, approved information and brand voice.",
              href: "/services/guest-messaging",
              linkLabel: "Guest messaging service →",
            },
            {
              label: "Booking Inquiry Support",
              body: "Handle property questions, availability inquiries and authorized reservation workflows.",
              href: "/services/reservation-support",
              linkLabel: "Reservation support →",
            },
            {
              label: "Pre-Arrival Communication",
              body: "Provide arrival guidance, property information, house rules and approved check-in instructions.",
              href: null,
              linkLabel: null,
            },
            {
              label: "Check-In and Access Assistance",
              body: "Assist with access questions, late arrivals and approved remote troubleshooting.",
              href: null,
              linkLabel: null,
            },
            {
              label: "In-Stay Guest Support",
              body: "Respond to guest requests, document reported issues and coordinate agreed local escalations.",
              href: "/services/ota-inbox-management",
              linkLabel: "OTA inbox management →",
            },
            {
              label: "Post-Stay Communication",
              body: "Handle departure messages, approved follow-ups and authorized review responses.",
              href: null,
              linkLabel: null,
            },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              {item.href && (
                <Link href={item.href} className="mt-2 inline-block text-xs text-gold-dark underline underline-offset-2 hover:text-gold">
                  {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 5. LIFECYCLE */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="Guest Communication Lifecycle"
          title="Guest Communication Before, During and After Every Stay"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-5">
          {[
            { stage: "01", label: "Pre-booking", note: "Inquiry responses, property questions, availability" },
            { stage: "02", label: "Pre-arrival", note: "Arrival instructions, check-in details, house rules" },
            { stage: "03", label: "Check-in", note: "Access assistance, late arrivals, troubleshooting" },
            { stage: "04", label: "During the stay", note: "In-stay requests, issue triage, escalation" },
            { stage: "05", label: "Post-stay", note: "Departure follow-up, authorized review responses" },
          ].map((s) => (
            <div key={s.stage} className="rounded-lg border border-line bg-paper p-5 text-center">
              <p className="text-xs font-medium text-ink-muted">{s.stage}</p>
              <h3 className="mt-2 text-sm font-semibold text-ink">{s.label}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. MID-PAGE CTA */}
      <div className="bg-ink">
        <div className="container flex flex-col items-start justify-between gap-5 py-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-medium text-paper">Take Guest Messaging Off Your Daily Workload</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/60">
              Delegate your Airbnb guest communications to a trained hospitality support team while retaining control of your listings and property operations.
            </p>
          </div>
          <div className="shrink-0">
            <CoverageReviewButton variant="gold" size="sm" ctaLocation="airbnb_mid_cta">
              Get a Coverage Quote
            </CoverageReviewButton>
          </div>
        </div>
      </div>

      {/* 7. COVERAGE OPTIONS */}
      <Section surface id="coverage">
        <SectionHeading
          eyebrow="Coverage Options"
          title="Airbnb Guest Messaging Coverage That Fits Your Operation"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "After-Hours and Weekend Coverage",
              body: "Handle guest messages outside your normal operating hours, including evenings, overnight periods and public holidays.",
            },
            {
              label: "Inbox Overflow Support",
              body: "Extend your capacity during peak periods, back-to-back turnovers and busy booking windows when messages stack up.",
            },
            {
              label: "Continuous 24/7 Guest Communication",
              body: "Maintain agreed Airbnb inbox coverage around the clock across your participating listings and channels.",
            },
          ].map((opt) => (
            <div key={opt.label} className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-sm font-semibold text-ink">{opt.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{opt.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-soft">
          Coverage hours, listing count, message volume and operational responsibilities are agreed during scoping.{" "}
          <Link href="/services/after-hours-support" className="text-gold-dark underline underline-offset-2 hover:text-gold">
            After-hours support →
          </Link>
        </p>
      </Section>

      {/* 8. RESPONSE RATE */}
      <Section id="response-rate">
        <SectionHeading
          eyebrow="Response Rate and Superhost"
          title="Support Your Airbnb Response Rate"
        />
        <div className="mt-5 max-w-2xl space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>
            Airbnb measures response rate on first replies to new inquiries and reservation requests within 24 hours, reviewed quarterly. Responding promptly to initial contact — especially new booking inquiries and reservation requests — matters more than reply speed on routine follow-up conversations already in progress.
          </p>
          <p>
            Guest Squad helps maintain agreed communication coverage across your participating listings. We do not guarantee Superhost status, search rankings, review outcomes or booking performance, which depend on factors beyond guest messaging alone.
          </p>
          <p className="text-xs text-ink-muted">
            Sources:{" "}
            <a href="https://www.airbnb.com/help/article/430" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Airbnb response rate requirements</a>
            {" · "}
            <a href="https://www.airbnb.com/help/article/829" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Superhost criteria</a>
          </p>
        </div>
      </Section>

      {/* 9. GOVERNANCE */}
      <Section surface id="governance">
        <SectionHeading
          eyebrow="Operational Governance"
          title="Delegate Guest Communication. Retain Property Control."
        />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">Guest Squad handles</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Guest messages and approved booking inquiries",
                "Arrival and check-in communication",
                "Guest issue triage and approved escalation",
                "Authorized post-stay communication",
                "Interaction records and handovers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-paper p-6">
            <h3 className="text-sm font-semibold text-ink mb-4">You retain control of</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                "Airbnb account and listing ownership",
                "Pricing and payouts",
                "Refund approvals",
                "Property policies and exceptions",
                "On-site services and commercial decisions",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/40" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-ink-soft">
          <p>
            Access is configured through compatible property management systems or appropriately authorized Airbnb co-host permissions. For more information on co-host access levels, see{" "}
            <a href="https://www.airbnb.com/help/article/1534" target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-2 hover:text-gold">Airbnb co-host permissions</a>.
          </p>
          <p>
            Guest Squad can work alongside your existing automated guest messaging tools, handling agreed conversations and operational exceptions requiring human judgment.{" "}
            <Link href="/services/ai-human-escalation" className="text-gold-dark underline underline-offset-2 hover:text-gold">AI-human escalation →</Link>
          </p>
          <p>
            For operators who need a dedicated team trained exclusively on their portfolio, see{" "}
            <Link href="/services/dedicated-staffing" className="text-gold-dark underline underline-offset-2 hover:text-gold">dedicated staffing</Link>
            {" "}as an alternative to hiring and supervising an individual Airbnb virtual assistant.
          </p>
        </div>
      </Section>

      {/* 10. TRUSTPILOT STRIP */}
      <div className="border-t border-line bg-paper">
        <div className="container flex items-center justify-center gap-3 py-6">
          <div className="flex -space-x-1.5">
            {["GM", "OP", "MG", "OW"].map((initials) => (
              <div key={initials} className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-paper bg-gold-dark/20 text-[9px] font-semibold text-gold-dark">
                {initials}
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            Trusted by hospitality and property management operators —{" "}
            <a
              href="https://www.trustpilot.com/review/guestsquad.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-2 hover:text-gold-dark"
            >
              read our customer reviews on Trustpilot
            </a>
          </p>
        </div>
      </div>

      {/* 11. GETTING STARTED */}
      <Section id="pricing">
        <div className="mb-10">
          <h2 className="text-2xl font-medium text-ink">Getting Started With Guest Squad</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">Flexible coverage, straightforward onboarding and pricing tailored to your Airbnb listings and guest communication requirements.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Listing-Based Pricing</p>
            <h3 className="mt-3 text-xl font-medium text-ink">Airbnb Guest Support Pricing</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Pricing depends on your listing count, coverage hours, message volume and operational scope. Guest Squad provides a written proposal confirming your agreed coverage and pricing before onboarding begins.
            </p>
            <div className="mt-5 border-t border-line pt-5">
              <ul className="flex flex-col gap-2">
                {[
                  "Coverage aligned to your listing count and message volume",
                  "After-hours, overflow or 24/7 options",
                  "Written proposal before onboarding",
                  "No obligation to continue",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 border-t border-line pt-5">
              <CoverageReviewButton variant="gold" ctaLocation="airbnb_pricing_cta" className="w-full justify-center">
                Get a Coverage Quote
              </CoverageReviewButton>
              <p className="mt-3 text-xs text-ink-muted">Written proposal before onboarding · No obligation to continue</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-line bg-paper p-7">
              <h3 className="text-sm font-semibold text-ink mb-3">What shapes your pricing:</h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  "Number of participating listings",
                  "Coverage hours and time zones",
                  "Message volume and channel scope",
                  "Reservation and operational responsibilities",
                  "Shared or dedicated staffing requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-paper p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark mb-4">From Listing Review to Live Coverage</h3>
              <div className="flex flex-col divide-y divide-line">
                {[
                  { step: "01", title: "Listing Review", note: "Properties, house rules, access procedures and escalation contacts." },
                  { step: "02", title: "Systems and Permissions", note: "Inbox access, PMS workflows and authorized co-host permissions." },
                  { step: "03", title: "Training and Go-Live", note: "Agent training, workflow validation and coverage activation." },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium text-ink-muted w-5 shrink-0 mt-0.5">{s.step}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-ink">{s.title}</h4>
                      <p className="text-xs text-ink-soft mt-0.5">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 12. FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div className="rounded-lg border border-line bg-paper p-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Questions</p>
            <h2 className="text-2xl font-medium text-ink">Airbnb guest services questions, answered.</h2>
            <div className="mt-6">
              <FaqAccordion items={FAQS} defaultOpenCount={3} />
            </div>
          </div>
          <div className="h-fit rounded-lg border border-line bg-paper p-7 lg:sticky lg:top-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">Related Services</p>
            <div className="flex flex-col gap-2 mt-3">
              <Link href="/services/vacation-rental-answering-service" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Vacation rental answering service</Link>
              <Link href="/services/ota-inbox-management" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">OTA inbox management</Link>
              <Link href="/services/guest-messaging" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Guest messaging service</Link>
              <Link href="/services/after-hours-support" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">After-hours support</Link>
              <Link href="/services/dedicated-staffing" className="text-sm text-gold-dark underline underline-offset-2 hover:text-gold">Dedicated staffing</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 13. FINAL CTA */}
      <CtaSection
        title="Outsource Your Airbnb Guest Communications"
        description="Keep your listings, systems and property decisions under your control while Guest Squad manages your agreed guest communication workload."
      />
    </>
  );
}
