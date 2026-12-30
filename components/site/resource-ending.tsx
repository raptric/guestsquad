import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { TrackedLink } from "@/components/site/tracked-link";
import { ArrowUpRight } from "lucide-react";

type ResourceLink = { label: string; href: string };
export type ResourceEndingData = {
  nextStep: { text: string; label: string; href: string };
  guides: ResourceLink[];
  services: ResourceLink[];
  closing: { heading: string; text: string; label: string };
};

const CARD = "min-w-0 rounded-lg border border-line bg-paper p-5 md:p-6";
const EYEBROW = "mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark";

function Action({ href, label, placement, article, className = "" }: ResourceLink & { placement: string; article: string; className?: string }) {
  return (
    <TrackedLink
      href={href}
      eventName="resource_cta_click"
      eventParams={{ placement, destination: href, article_slug: article }}
      className={`gs-resource-action ${className}`}
    >
      {label}
    </TrackedLink>
  );
}

function LinkCard({ title, links, article }: { title: string; links: ResourceLink[]; article: string }) {
  if (!links.length) return null;
  return (
    <nav className={CARD} aria-label={title}>
      <p className={EYEBROW}>{title}</p>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <TrackedLink
              href={l.href}
              eventName="resource_related_click"
              eventParams={{ article_slug: article, destination: l.href }}
              className="flex min-h-11 items-start gap-2 py-1 text-sm leading-snug text-ink-soft hover:text-ink hover:underline"
            >
              <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
              {l.label}
            </TrackedLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The standard end of a Resources article: questions, next step, related links, closing band. */
export function ResourceEnding({ faqs, nextStep, guides, services, closing, article }: ResourceEndingData & { faqs: FaqItem[]; article: string }) {
  return (
    <>
      <section className="bg-surface py-9 md:py-14">
        <div className="mx-auto grid max-w-[1208px] items-start gap-5 px-4 md:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)] md:gap-6 md:px-6">
          {faqs.length > 0 && (
            <div id="common-questions" className={`scroll-mt-24 ${CARD}`}>
              <p className={EYEBROW}>Questions</p>
              <h2 className="mb-5 text-2xl font-medium text-ink">Common questions.</h2>
              <FaqAccordion items={faqs} defaultOpenCount={1} />
            </div>
          )}
          <aside className="grid min-w-0 gap-5" aria-label="Next step and related resources">
            <div className={CARD}>
              <p className={EYEBROW}>Next step</p>
              <p className="mb-4 text-sm leading-relaxed text-ink-soft">{nextStep.text}</p>
              <Action href={nextStep.href} label={nextStep.label} placement="next-step" article={article} className="w-full" />
            </div>
            <LinkCard title="Related guides" links={guides} article={article} />
            <LinkCard title="Related services" links={services} article={article} />
          </aside>
        </div>
      </section>
      <section className="bg-ink px-5 py-10 text-center md:py-16">
        <h2 className="text-[28px] font-medium leading-tight text-paper md:text-[34px]">{closing.heading}</h2>
        <p className="mx-auto mb-6 mt-3 max-w-[740px] text-base leading-relaxed text-paper/75">{closing.text}</p>
        {/* Opens the same quote form as the button in the navigation */}
        <CoverageReviewButton className="gs-resource-action w-full max-w-[340px] sm:w-auto" ctaLocation="resource_closing">
          {closing.label}
        </CoverageReviewButton>
      </section>
    </>
  );
}
