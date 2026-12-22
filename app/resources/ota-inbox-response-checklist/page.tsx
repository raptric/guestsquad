import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PrintLayout } from "@/components/site/print-layout";

export const metadata: Metadata = buildMetadata({
  title: "OTA Inbox Response Checklist",
  description:
    "A practical checklist for managing Booking.com, Expedia, and Airbnb message inboxes: response standards, message categories, escalation rules, and review protocol.",
  path: "/resources/ota-inbox-response-checklist",
  noindex: true,
});

function CheckItem({ children, indent }: { children: React.ReactNode; indent?: boolean }) {
  return (
    <div className={`flex items-start gap-3 py-2 print:break-inside-avoid print:py-1 ${indent ? "pl-6" : ""}`}>
      <span className="mt-0.5 shrink-0 h-4 w-4 rounded border-2 border-ink-muted" />
      <span className="text-sm leading-relaxed text-ink-soft">{children}</span>
    </div>
  );
}

function DocSection({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 print:mt-4 print:break-inside-avoid">
      <h2 className="break-after-avoid border-b-2 border-gold pb-2 text-sm font-semibold text-ink">{title}</h2>
      {note && <p className="mt-2 text-xs italic text-ink-muted">{note}</p>}
      <div className="mt-2 divide-y divide-line rounded-lg border border-line bg-surface">{children}</div>
    </div>
  );
}

export default function OtaInboxChecklistPage() {
  return (
    <PrintLayout
      title="OTA Inbox Response Checklist"
      subtitle="Booking.com | Expedia | Airbnb | Vrbo — Message Handling Standards"
      badge="Free Checklist"
      asset="ota-inbox-response-checklist"
      downloadHref="/downloads/ota-inbox-response-checklist.pdf"
    >
      <div className="print:[zoom:0.82]">
      <p className="text-sm leading-relaxed text-ink-soft">
        Use this checklist to standardise how your team or external support partners manage OTA inboxes. Prompt, consistent responses help you address booking questions, resolve guest concerns and keep communication continuous. The times below are illustrative internal targets, not verified platform requirements, ranking factors or conversion thresholds: set your own by guest urgency, channel and coverage.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3 print:mt-4">
        {[
          { label: "Pre-booking target", value: "< 30 min", note: "Illustrative internal target" },
          { label: "Post-booking target", value: "< 60 min", note: "Illustrative internal target" },
          { label: "Complaint target", value: "< 15 min", note: "Illustrative internal target" },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-line bg-surface p-4 text-center">
            <p className="text-xl font-semibold text-gold-dark">{s.value}</p>
            <p className="mt-0.5 text-xs font-medium text-ink">{s.label}</p>
            <p className="mt-0.5 text-xs text-ink-muted">{s.note}</p>
          </div>
        ))}
      </div>

      <DocSection
        title="1. Inbox Setup and Access"
        note="Confirm these are in place before any team member or partner handles OTA messages."
      >
        <CheckItem>Each handler uses their own authorized or delegated access to the Booking.com inbox. Login credentials are never shared.</CheckItem>
        <CheckItem>Expedia Partner Central access is granted individually to each authorized user.</CheckItem>
        <CheckItem>Airbnb access uses Co-Host or other delegated access, not a shared password.</CheckItem>
        <CheckItem>Vrbo access is granted through authorized individual or delegated access, and tested.</CheckItem>
        <CheckItem>Each user has only the permissions their role needs, with multi-factor authentication (MFA) enabled where supported.</CheckItem>
        <CheckItem>Access is removed promptly when a person leaves or changes role, and user access is reviewed periodically.</CheckItem>
        <CheckItem>Notification settings on each platform are configured so new messages trigger an alert, not just a daily summary.</CheckItem>
        <CheckItem>Response-time metrics are reviewed in each platform at least weekly.</CheckItem>
      </DocSection>

      <DocSection
        title="2. Pre-Booking Inquiries"
        note="The guest may still be deciding, so give these priority."
      >
        <CheckItem>All pre-booking questions are answered within your defined response target (for example, an internal target of under 30 minutes).</CheckItem>
        <CheckItem>Availability questions: agent checks live availability before confirming, not from memory.</CheckItem>
        <CheckItem>Rate questions: agent quotes the correct rate for the requested dates, including any OTA-specific promotion or non-refundable option.</CheckItem>
        <CheckItem>Facility and accessibility questions are answered accurately from the property brief, not guessed.</CheckItem>
        <CheckItem>Policy questions (pets, smoking, early check-in) are answered based on the current written policy.</CheckItem>
        <CheckItem>If a question cannot be answered directly, it is acknowledged within target time and escalated with a timeline given to the guest.</CheckItem>
        <CheckItem>Response is written in the guest&rsquo;s language where the OTA provides an auto-translation prompt, or escalated if language is not covered.</CheckItem>
      </DocSection>

      <DocSection
        title="3. Post-Booking Guest Messages"
        note="Questions from confirmed guests. Accuracy and tone are both important here."
      >
        <CheckItem>Check-in instructions: template is current and matches the actual check-in process.</CheckItem>
        <CheckItem>Arrival time inquiries are handled within the platform, not deferred to phone or email.</CheckItem>
        <CheckItem>Special requests (cot, high floor, anniversary) are logged in the PMS. Confirm to the guest only after availability is checked and the request is authorized.</CheckItem>
        <CheckItem>Questions about charges or invoices are answered based on the booking record, not estimated.</CheckItem>
        <CheckItem>Repeat messages from the same guest (a guest who has messaged twice without a reply) are flagged as urgent.</CheckItem>
      </DocSection>

      <DocSection
        title="4. Modification and Cancellation Requests"
        note="Follow each platform's procedures. Booking.com and Expedia rules can differ."
      >
        <CheckItem>Date changes use the platform&rsquo;s own modification process, never a side payment or third-party arrangement, and only with documented authorization.</CheckItem>
        <CheckItem>Cancellations within the policy window: confirm the policy, process only with documented authorization under platform procedures, then confirm to the guest.</CheckItem>
        <CheckItem>Cancellation requests outside the refund window: acknowledge, explain policy, log, and escalate to GM for any exception decisions.</CheckItem>
        <CheckItem>No refund or exception is offered without explicit GM or owner authorization.</CheckItem>
        <CheckItem>Changes that affect the rate are checked against current pricing and authorized, with the approver recorded, before confirmation.</CheckItem>
        <CheckItem>OTA-side modifications are confirmed in PMS to keep records aligned.</CheckItem>
      </DocSection>

      <DocSection
        title="5. Complaint Handling"
        note="Clear, timely complaint handling may help resolve concerns. It does not guarantee a particular review outcome."
      >
        <CheckItem>Complaints are acknowledged within 15 minutes (illustrative internal target; acknowledgement, not resolution).</CheckItem>
        <CheckItem>Agent empathises and confirms they are looking into the issue before providing any resolution.</CheckItem>
        <CheckItem>Minor complaints (housekeeping, noise, missing item) are handled directly with an apology and a concrete action taken.</CheckItem>
        <CheckItem>Immediate safety threats: take appropriate emergency action, including calling emergency services, without waiting for management approval. Then notify the property contact.</CheckItem>
        <CheckItem>Other serious but non-immediate issues follow the routine operational escalation: call the duty manager rather than leaving them in the message thread.</CheckItem>
        <CheckItem>No compensation, refund, or upgrade is offered without authorization.</CheckItem>
        <CheckItem>Resolution is followed up in the same OTA message thread once actioned, so the guest has a record.</CheckItem>
        <CheckItem>Every complaint is logged with its status (open, pending or resolved), assigned owner, next action and follow-up time.</CheckItem>
        <CheckItem>A complaint is closed only after the follow-up is done and the outcome recorded.</CheckItem>
      </DocSection>

      <DocSection
        title="6. Review Responses"
        note="Review responses are public. Expedia recommends responding promptly, ideally within 24 hours."
      >
        <CheckItem>Reviews receive a management response within 48 hours (illustrative internal target; set a shorter one where you can).</CheckItem>
        <CheckItem>Positive reviews: thank the guest, reference a general point from the review and invite them back.</CheckItem>
        <CheckItem>Negative reviews: do not argue or be defensive. Acknowledge the experience, apologise for the shortfall, note the action taken.</CheckItem>
        <CheckItem>Review responses are never written in anger or immediately after reading a negative review.</CheckItem>
        <CheckItem>Do not identify the guest or include booking details, names or complaint specifics beyond what is necessary.</CheckItem>
        <CheckItem>Response drafts for serious negative reviews are reviewed by GM before posting.</CheckItem>
      </DocSection>

      <DocSection
        title="7. Request Types and Platform Rules"
        note="Booking.com and Expedia procedures are not identical. Confirm each platform's current partner terms."
      >
        <CheckItem>Pre-booking inquiry: provide accurate property and reservation information.</CheckItem>
        <CheckItem>Existing reservation: follow the applicable booking terms and approved permissions.</CheckItem>
        <CheckItem>Booking modification: verify channel rules and property authorization.</CheckItem>
        <CheckItem>Cancellation or refund: follow platform procedures and approval requirements.</CheckItem>
        <CheckItem>Urgent in-stay issue: coordinate with the designated property contact.</CheckItem>
        <CheckItem>Direct booking and off-platform contact: do not mention or move guests unless the platform&rsquo;s current terms allow it.</CheckItem>
      </DocSection>

      <DocSection title="8. Immediate Emergency Escalation" note="Act at once. Do not wait for management approval.">
        <CheckItem>Immediate threat to safety or a medical emergency: call emergency services (911 in the US) or follow the property&rsquo;s emergency procedure, then notify the designated responder and backup.</CheckItem>
      </DocSection>

      <DocSection title="9. Routine Operational Escalation" note="Route to the assigned owner and record the next action.">
        <CheckItem>Guest has not received expected check-in information and arrival is within 2 hours.</CheckItem>
        <CheckItem>Complaint involving a threat to leave a review if not compensated.</CheckItem>
        <CheckItem>An OTA has sent a performance or messaging warning.</CheckItem>
        <CheckItem>Guest says they were overcharged or double-billed.</CheckItem>
        <CheckItem>A regulatory or legal concern, such as a discrimination claim or reported injury.</CheckItem>
        <CheckItem>Guest has not received a reply to two or more messages within the target time.</CheckItem>
      </DocSection>

      <div className="mt-6 text-xs leading-relaxed text-ink-muted print:mt-3 print:break-inside-avoid">
        <p>
          References:{" "}
          <a className="underline" href="https://www.booking.com/content/how_we_work.en-gb.html">Booking.com, How we work</a>;{" "}
          <a className="underline" href="https://partner.expediagroup.com/en-gb/resources/blog/travel-marketplace-visibility-guide">Expedia Group, travel marketplace visibility guide</a>;{" "}
          <a className="underline" href="https://partner.expediagroup.com/en-us/resources/blog/hotel-guest-reviews-guide">Expedia Group, hotel guest reviews guide</a>.
          These do not set a universal response time for guest messages.
        </p>
        <p className="mt-1">Revised 22 December 2026.</p>
      </div>

      <div className="mt-10 rounded-lg border border-line bg-surface p-6 text-center print:mt-3 print:break-inside-avoid print:p-3">
        <p className="text-sm font-medium text-ink">Want Guest Squad to manage your OTA inboxes?</p>
        <p className="mt-1 text-xs text-ink-soft">guestsquad.com/services/ota-inbox-management</p>
      </div>
      </div>
    </PrintLayout>
  );
}
