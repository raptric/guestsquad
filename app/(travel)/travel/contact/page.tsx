import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, compactOrganizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Section, SectionHeading } from "@/components/site/section";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { SITE } from "@/lib/site-data";
import { TRAVEL_SITE } from "@/lib/travel-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Guest Squad Travel",
  description:
    "Book a discovery call or send your details. Guest Squad Travel responds within one business day.",
  path: "/travel/contact",
  noindex: true,
});

const FAQS = [
  {
    q: "What happens after I reach out?",
    a: "We respond within one business day to schedule a short discovery call about your operation, your current gaps, and your coverage needs.",
  },
  {
    q: "Do I need to know which service I want first?",
    a: "No. Most clients are not sure which arrangement fits until we have talked through their volume and channels. The discovery call is the right starting point.",
  },
  {
    q: "Can I just ask questions without committing to anything?",
    a: "Yes. A discovery call is a conversation, not a sales pitch. Bring your questions about how the service works and what it would look like for your specific operation.",
  },
  {
    q: "What should I prepare before the call?",
    a: "Nothing formal. It helps to have a rough sense of your monthly inquiry volume, which channels you use, and the hours where you currently have gaps. We will guide the rest of the conversation.",
  },
  {
    q: "Do you serve travel businesses outside the US?",
    a: "Yes. Guest Squad Travel works with businesses globally. Our agents cover operations across multiple time zones.",
  },
];

export default function TravelContactPage() {
  return (
    <>
      <JsonLd
        data={[
          compactOrganizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Travel", path: "/travel" },
            { name: "Contact", path: "/travel/contact" },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Travel", path: "/travel" },
          { name: "Contact", path: "/travel/contact" },
        ]}
      />

      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container py-14 md:py-18">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Contact
          </p>
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-ink md:text-5xl">
            Book a discovery call.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Tell us about your operation and we&apos;ll show you how Guest Squad Travel would cover it. No commitment — just a conversation.
          </p>
        </div>
      </section>

      {/* Calendly + contact info */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Schedule"
              title="Book a time that works for you."
              description="Pick a slot on our calendar. We'll send a confirmation with what to expect."
            />
            <div className="mt-8 rounded-xl border border-line bg-surface p-8 text-center">
              <p className="text-sm text-ink-soft">
                Calendly booking widget — link to be configured.
              </p>
              <a
                href={TRAVEL_SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-11 items-center justify-center rounded-md bg-gold-dark px-6 text-sm font-medium text-paper transition-opacity hover:opacity-90"
              >
                Open Booking Calendar
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Or reach us directly" title="Get in touch." />
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border border-line bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Email</p>
                <a href={`mailto:${TRAVEL_SITE.email}`} className="mt-1 text-sm font-medium text-gold-dark hover:opacity-80">
                  {TRAVEL_SITE.email}
                </a>
              </div>
              <div className="rounded-xl border border-line bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Phone</p>
                <a href={`tel:${SITE.phoneHref}`} className="mt-1 text-sm font-medium text-gold-dark hover:opacity-80">
                  {SITE.phone}
                </a>
              </div>
              <div className="rounded-xl border border-line bg-surface p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">Hospitality enquiries</p>
                <p className="mt-1 text-sm text-ink-soft">
                  For hotel and vacation rental support, visit the{" "}
                  <a href="/contact" className="text-gold-dark underline underline-offset-4 hover:opacity-80">
                    Guest Squad hospitality site
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <FaqAccordion items={FAQS} />
        </div>
      </Section>
    </>
  );
}
