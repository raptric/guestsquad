import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { PrintLayout } from "@/components/site/print-layout";
import { JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Guest Coverage Gap Assessment",
  description:
    "Self-assessment for hotel and STR operators to identify uncovered hours, unmanned channels, escalation gaps, and which Guest Squad service fits.",
  path: "/resources/coverage-gap-assessment",
});

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-2 print:break-inside-avoid print:py-1.5">
      <span className="mt-0.5 shrink-0 h-4 w-4 rounded border-2 border-ink-muted" />
      <span className="text-sm leading-relaxed text-ink-soft">{children}</span>
    </div>
  );
}

function FillLine({ label, wide }: { label: string; wide?: boolean }) {
  return (
    <div className={`flex items-end gap-3 pb-1 pt-5 print:break-inside-avoid ${wide ? "sm:col-span-2 print:col-span-2" : ""}`}>
      <span className="shrink-0 text-sm text-ink-soft">{label}:</span>
      <span className="flex-1 border-b border-line" />
    </div>
  );
}

function WriteBox({ label }: { label: string }) {
  return (
    <div className="mt-3 print:break-inside-avoid">
      <p className="text-sm text-ink-soft">{label}:</p>
      <div className="mt-1 h-16 rounded border border-line" />
    </div>
  );
}

function DocSection({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 print:mt-5 print:break-inside-avoid">
      <h2 className="border-b-2 border-gold pb-2 text-sm font-semibold text-ink">{title}</h2>
      {subtitle && <p className="mt-2 text-xs text-ink-muted">{subtitle}</p>}
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function CoverageGapAssessmentPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Hotel Guest Coverage Gap Assessment | Guest Squad",
            description: "Self-assessment for hotel and STR operators to identify uncovered hours, unmanned channels, escalation gaps, and which Guest Squad service fits.",
            path: "/resources/coverage-gap-assessment",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Coverage Gap Assessment", path: "/resources/coverage-gap-assessment" },
          ]),
        ]}
      />
      <PrintLayout
      title="Guest Coverage Gap Assessment"
      subtitle="Identify guest communication coverage gaps and potential booking revenue opportunities."
      badge="Self-Assessment"
      asset="coverage-gap-assessment"
      downloadHref="/downloads/coverage-gap-assessment.pdf"
    >
      <div className="print:[zoom:0.86]">
      <p className="text-sm leading-relaxed text-ink-soft">
        Complete this assessment to map your current guest communication coverage against what guests actually expect. Work through each section honestly. The gaps you identify are the starting point for deciding which coverage to add first.
      </p>

      <DocSection title="Section 1 — Property Profile" subtitle="Fill in your property details for reference.">
        <div className="grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
          <FillLine label="Property name" />
          <FillLine label="Property type" />
          <FillLine label="Number of rooms / units" />
          <FillLine label="Location / market" />
          <FillLine label="OTA platforms listed on" />
          <FillLine label="PMS in use" />
          <FillLine label="Team size (front desk / operations)" />
          <FillLine label="Peak season months" />
        </div>
      </DocSection>

      <DocSection
        title="Section 2 — Current Coverage Hours"
        subtitle="Write in your own coverage windows so that together they cover all 24 hours. Mark what is actually staffed, not what you intend to have covered."
      >
        <div className="overflow-hidden rounded-lg border border-line">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-surface">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Period</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Hours (from – to)</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Fully staffed</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Partially covered</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">No coverage</th>
              </tr>
            </thead>
            <tbody>
              {[
                "Weekday daytime",
                "Weekday evening",
                "Weekday overnight",
                "Saturday daytime",
                "Saturday evening / overnight",
                "Sunday daytime",
                "Sunday evening / overnight",
                "Public holidays",
                "Peak season weekends",
              ].map((period, i, arr) => (
                <tr key={period} className={i < arr.length - 1 ? "border-b border-line" : ""}>
                  <td className="px-4 py-2.5 print:py-1.5 text-ink-soft">{period}</td>
                  <td className="px-4 py-2.5"><span className="block h-4 w-28 border-b border-line" /></td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        title="Section 3 — Channel Coverage"
        subtitle="For each channel, mark current coverage level and volume."
      >
        <div className="overflow-hidden rounded-lg border border-line">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-surface">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Channel</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Active</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Fully managed</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Gaps exist</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Est. weekly volume</th>
              </tr>
            </thead>
            <tbody>
              {[
                "Inbound phone — main",
                "Inbound phone — reservations",
                "SMS / text",
                "WhatsApp",
                "Email (reservations)",
                "Booking.com inbox",
                "Expedia inbox",
                "Airbnb messages",
                "Vrbo messages",
                "PMS guest messaging",
              ].map((ch, i, arr) => (
                <tr key={ch} className={i < arr.length - 1 ? "border-b border-line" : ""}>
                  <td className="px-4 py-2.5 print:py-1.5 text-ink-soft">{ch}</td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                  <td className="px-4 py-2.5 print:py-1.5 text-center"><span className="inline-block h-4 w-4 rounded border-2 border-ink-muted" /></td>
                  <td className="px-4 py-2.5"><span className="block w-20 border-b border-line" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection title="Section 4 — Volume and Risk Indicators" subtitle="Response-time thresholds below are illustrative assessment indicators, not industry benchmarks or platform requirements.">
        <div className="grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
          <FillLine label="Est. monthly inbound calls (total)" />
          <FillLine label="Est. monthly calls missed / unanswered" />
          <FillLine label="Est. OTA messages per week" />
          <FillLine label="Est. OTA messages not replied within 1 hour (illustrative)" wide />
          <FillLine label="Est. SMS / WhatsApp messages per week" />
          <FillLine label="Booking.com response rate, where available" />
          <FillLine label="Booking.com response time, where available" />
          <FillLine label="Other platform response metrics, where available" wide />
        </div>
        <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          <CheckItem>Phone rings to voicemail during evenings or weekends regularly.</CheckItem>
          <CheckItem>OTA messages sit unanswered for more than 2 hours (an illustrative indicator) at some point in the week.</CheckItem>
          <CheckItem>Front desk misses calls while handling in-person check-ins.</CheckItem>
          <CheckItem>Booking inquiries have been lost because no one answered in time.</CheckItem>
          <CheckItem>A guest has left a review mentioning slow response or unanswered communication.</CheckItem>
          <CheckItem>Staff describe phones as disruptive to in-person guest service.</CheckItem>
          <CheckItem>There is no written escalation process for overnight emergencies.</CheckItem>
          <CheckItem>Morning team regularly discovers messages or calls from overnight that were not handled.</CheckItem>
        </div>
      </DocSection>

      <DocSection title="Section 5 — Escalation Readiness">
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          <CheckItem>A written escalation protocol exists for after-hours emergencies.</CheckItem>
          <CheckItem>Every team member knows who to call for an overnight emergency.</CheckItem>
          <CheckItem>On-call contacts are documented and current.</CheckItem>
          <CheckItem>Guests are never told to call back in the morning for an urgent matter.</CheckItem>
          <CheckItem>The escalation process has been tested in the last 6 months.</CheckItem>
          <CheckItem>Local emergency numbers and procedures have been verified for the property address.</CheckItem>
          <CheckItem>Immediate threats to safety are acted on at once, without waiting for management approval, and the designated local responder is notified.</CheckItem>
          <CheckItem>Every escalation is acknowledged and followed up. Acknowledgement targets never delay emergency action.</CheckItem>
        </div>
        <div className="grid gap-x-6 sm:grid-cols-2 print:grid-cols-2">
          <FillLine label="Primary local responder" />
          <FillLine label="Phone" />
          <FillLine label="Backup local responder" />
          <FillLine label="Phone" />
          <FillLine label="Local emergency number and procedure" wide />
        </div>
      </DocSection>

      <DocSection title="Section 6 — Gap Summary and Starting Point">
        <p className="text-sm text-ink-soft mb-4">Review your answers above and complete this summary.</p>
        <WriteBox label="Hours with no current coverage" />
        <WriteBox label="Channels currently unmanaged or behind on response" />
        <WriteBox label="Biggest single gap (your honest assessment)" />
        <FillLine label="Eligible missed reservation inquiries per month" />
        <p className="mt-1 text-xs text-ink-muted">
          Count booking inquiries that got no response or no help. Exclude spam, duplicates, support for existing reservations and guests who subsequently booked. To estimate the revenue opportunity, use the calculator at guestsquad.com/resources/missed-booking-calculator.
        </p>

        <div className="mt-6 overflow-hidden rounded-lg border border-line print:break-inside-avoid">
          <div className="border-b border-line bg-ink px-5 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper/70">Recommended Service to Start With</p>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line bg-surface">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">If your biggest gap is...</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Start with</th>
              </tr>
            </thead>
            <tbody>
              {[
                { gap: "Missed calls during busy hours or peak check-in", service: "Hotel Answering Service" },
                { gap: "Overnight and weekend phone gaps", service: "After-Hours Support" },
                { gap: "Slow OTA inbox response (Booking.com, Expedia)", service: "OTA Inbox Management" },
                { gap: "Unanswered SMS, WhatsApp, or email messages", service: "Guest Messaging" },
                { gap: "Booking inquiries not converting", service: "Reservation Support" },
                { gap: "Airbnb or Vrbo guest communication", service: "Airbnb Guest Support" },
                { gap: "Financial night audit, OTA reconciliation, billing (separate from guest communication)", service: "Back Office Operations" },
                { gap: "Multiple gaps across channels and hours", service: "Request a scoped coverage quote" },
              ].map((row, i, arr) => (
                <tr key={row.gap} className={i < arr.length - 1 ? "border-b border-line" : ""}>
                  <td className="px-4 py-3 print:py-1.5 text-ink-soft">{row.gap}</td>
                  <td className="px-4 py-3 print:py-1.5 font-medium text-ink">{row.service}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <div className="mt-10 rounded-lg border border-line bg-surface p-6 text-center print:mt-4 print:break-inside-avoid">
        <p className="text-sm font-medium text-ink">Ready to close the gaps you found?</p>
        <p className="mt-1 text-xs text-ink-soft">Request a scoped coverage quote at guestsquad.com/contact</p>
      </div>
      </div>
    </PrintLayout>
    </>
  );
}
