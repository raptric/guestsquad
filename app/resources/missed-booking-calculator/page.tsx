import type { Metadata } from "next";
import Link from "next/link";
import { DownloadGate } from "@/components/site/download-gate";
import { buildMetadata } from "@/lib/seo";
import { MissedBookingCalculator } from "@/components/site/missed-booking-calculator";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaSection } from "@/components/site/cta-section";
import { JsonLd } from "@/components/site/json-ld";
import { faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/seo";

const FAQS = [
  {
    q: "How does missed booking analysis work?",
    a: "Missed booking analysis estimates the booking revenue opportunity behind reservation inquiries you did not answer or help. You enter eligible missed reservation inquiries per month, average gross booking value, inquiry-to-booking conversion rate and an assumed recovery rate. The result is an illustrative estimate for judging whether a coverage gap is worth looking into.",
  },
  {
    q: "What counts as a missed call for this calculator?",
    a: "Count only eligible missed reservation inquiries: booking inquiries that rang out, reached voicemail, were abandoned or were not helped. Exclude spam and irrelevant calls, support calls about existing reservations, duplicate inquiries, guests who went on to complete their booking, and non-reservation inquiries.",
  },
  {
    q: "What should I use as my average booking value?",
    a: "Use average gross booking revenue per reservation. For hotels, this is typically ADR multiplied by average length of stay. For short-term rentals, use the gross booking value per stay, before OTA commission and other deductions.",
  },
  {
    q: "What is a realistic conversion rate for hotel reservation calls?",
    a: "Use your property's measured conversion rate if you track it. If not, start with 20 percent as an illustrative planning assumption — the calculator's purpose is to show the shape of the opportunity, not to give you a precise figure.",
  },
  {
    q: "How is the recovery estimate calculated?",
    a: "Recoverable revenue is the monthly opportunity multiplied by the recovery rate you set. The default of 50% is an illustrative assumption, not an industry benchmark or a guaranteed result.",
  },
  {
    q: "How many calls does the average hotel actually miss?",
    a: "Don't rely on an average. Review your own phone system's call logs by hour and day, then count the unanswered calls that were eligible reservation inquiries.",
  },
  {
    q: "Can I use this calculator for short-term rentals and vacation rentals?",
    a: "Yes. Enter the average gross booking value per stay, and set the conversion rate to reflect how often an answered inquiry becomes a confirmed booking.",
  },
  {
    q: "How do I compare this number with the cost of coverage?",
    a: "Take the recoverable estimate to your coverage review and weigh it against the quote. It is booking revenue, not profit, and rests on the assumptions you entered.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Hotel Missed Call Revenue Calculator",
  description:
    "Estimate the booking revenue opportunity behind missed reservation inquiries. Adjust inquiry volume, booking value, conversion and recovery rates.",
  path: "/resources/missed-booking-calculator",
});

export default function CalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Hotel Missed Call Revenue Calculator | Guest Squad",
            description: "Estimate the booking revenue opportunity behind missed reservation inquiries. Adjust inquiry volume, booking value, conversion and recovery rates.",
            path: "/resources/missed-booking-calculator",
            dateModified: "2026-12-22T00:00:00+00:00",
            primaryImageUrl: "https://guestsquad.com/brand-assets/og-image.jpg",
            primaryImageAlt: "Missed booking revenue calculator for hotels",
            about: { "@id": "https://guestsquad.com/services/reservation-support#service" },
            mentions: [
              { "@type": "Service", "@id": "https://guestsquad.com/services/hotel-answering-service#service", "name": "Hotel Answering Service" },
              { "@type": "Service", "@id": "https://guestsquad.com/services/central-reservations#service", "name": "Hotel Reservation Call Center" },
              { "@type": "Service", "@id": "https://guestsquad.com/services/after-hours-support#service", "name": "After-Hours Hotel Front Desk Support" },
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Missed Booking Calculator", path: "/resources/missed-booking-calculator" },
          ]),
          faqSchema(FAQS),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Missed Booking Calculator", path: "/resources/missed-booking-calculator" },
        ]}
      />

      <PageHero
        eyebrow="Revenue Calculator"
        title="How much are missed reservation inquiries costing you each month?"
        description="Use this missed booking analysis to estimate the monthly and annual booking revenue opportunity behind unanswered calls and messages. Adjust the inputs below for your property. No email required."
      />

      <Section>
        <MissedBookingCalculator />
      </Section>

      <Section surface>
        <div className="mx-auto max-w-2xl">
          <h2 className="text-lg font-medium text-ink">How the calculator works</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            A reservation inquiry that goes unanswered may or may not come back. This calculator estimates the monthly and annualized booking revenue opportunity behind those inquiries, and how much of it you assume could be recovered, using four inputs you control.
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {[
              {
                step: "01",
                title: "Eligible missed reservation inquiries per month",
                body: "Booking inquiries that got no response or no help in a typical month. Exclude spam and irrelevant calls, support calls about existing reservations, duplicates, guests who went on to book, and non-reservation inquiries.",
              },
              {
                step: "02",
                title: "Average gross booking value",
                body: "Average gross booking revenue per reservation, typically ADR multiplied by average length of stay.",
              },
              {
                step: "03",
                title: "Inquiry-to-booking conversion rate",
                body: "The share of answered reservation inquiries that become confirmed bookings. Use your measured figure if you track it; 20% is an illustrative assumption.",
              },
              {
                step: "04",
                title: "Assumed opportunity recovery rate",
                body: "The share of the opportunity you assume answering could recover. It is adjustable from 0% to 100%; 50% is an illustrative starting point.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-lg border border-line bg-paper p-5">
                <span className="shrink-0 text-xl font-medium text-gold-dark">{item.step}</span>
                <div>
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            Monthly opportunity = eligible inquiries × gross booking value × conversion rate. Annualized = monthly × 12, assuming consistent monthly performance. Recoverable = monthly opportunity × recovery rate. All defaults are illustrative assumptions, not industry benchmarks.{" "}
            <Link href="/contact" className="text-gold-dark underline underline-offset-4 hover:text-gold">
              Talk to us for a property-specific assessment.
            </Link>
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl">
          <h2 className="text-lg font-medium text-ink">Why missed calls cost more than the call itself</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            A guest who calls about a booking is showing real interest. If nobody answers, you may lose the reservation, along with the effort that brought the guest to the phone.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Review your own call logs to see how often calls go unanswered overnight, at peak periods or during overflow. The calculator above turns your figures into an estimate you can weigh against the cost of coverage.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Guest Squad is a hospitality call center for hotels and vacation rentals: we answer those calls in your property&apos;s name during the hours you choose.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            If you want to see where your specific gaps are before requesting a quote, the{" "}
            <DownloadGate
              asset="coverage-gap-assessment"
              pdfHref="/downloads/coverage-gap-assessment.pdf"
              ctaLabel="Coverage Gap Assessment"
              inline
            />{" "}
            walks through your hours, channels, and escalation readiness and tells you which service to start with.
          </p>
        </div>
      </Section>

      <Section className="bg-[#F7F5F2]">
        <SectionHeading eyebrow="Common Questions" title="How operators use this calculator." />
        <div className="mt-8">
          <FaqAccordion items={FAQS} />
        </div>
      </Section>

      <Section surface>
        <SectionHeading eyebrow="Close the Gap" title="Services that recover missed bookings" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            {
              href: "/services/reservation-support",
              label: "Hotel reservation support",
              body: "Availability checks, quotes, bookings and changes for one property, handled live to your rates and policies.",
            },
            {
              href: "/services/hotel-answering-service",
              label: "Hotel answering service",
              body: "A hotel call center answering in your hotel's name 24/7, after hours or on overflow.",
            },
            {
              href: "/services/central-reservations",
              label: "Hotel reservation call center",
              body: "One team for quotes, bookings and changes across your hotel group.",
            },
            {
              href: "/services/after-hours-support",
              label: "After-hours hotel front desk support",
              body: "Overnight and weekend calls, late check-ins and guest messages answered live, with emergencies escalated to your team.",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-lg border border-line bg-paper p-6 transition-colors hover:border-gold/50"
            >
              <div>
                <h3 className="text-sm font-medium text-ink">{item.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </div>
              <p className="mt-4 text-xs font-medium text-gold-dark group-hover:text-gold">View service →</p>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          Read next:{" "}
          <Link href="/resources/hotel-answering-service-cost" className="text-gold-dark underline underline-offset-4 hover:text-gold">
            How much does an answering service cost for a hotel?
          </Link>
        </p>
      </Section>

      <CtaSection
        title="Know your number. Now close the gap."
        description="See which service fits your coverage gap, then request a quote scoped to your volume."
      />
    </>
  );
}
