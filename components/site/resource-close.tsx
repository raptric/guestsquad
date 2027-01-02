import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/site/section";
import { TrackedLink } from "@/components/site/tracked-link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { rich } from "@/components/site/rich-text";
import { RESOURCES } from "@/lib/resource-content";

export type ResourceCard = { href: string; title: string; description: string };

export type ResourceClosing = {
  heading: string;
  paragraphs: string[];
  /** Overrides the article's default button label. */
  label?: string;
  location: string;
};

const TEXT = "mt-3 text-base leading-relaxed text-paper/65";
const LINK = "text-gold underline underline-offset-4";

/** Shared ending for every Resources article: related resources, then the article's own CTA. */
export function ResourceClose({
  article,
  related,
  cards,
  closing,
  label,
}: {
  article: string;
  related: string[];
  cards?: ResourceCard[];
  closing: ResourceClosing;
  label?: string;
}) {
  const items: ResourceCard[] =
    cards ??
    related.flatMap((slug) =>
      RESOURCES.filter((r) => r.slug === slug).map((r) => ({ href: `/resources/${r.slug}`, title: r.title, description: r.description })),
    );
  const columns = items.length === 4 ? "lg:grid-cols-4" : items.length > 2 ? "lg:grid-cols-3" : "";

  return (
    <>
      <Section surface>
        <h2 className="text-2xl font-medium text-ink">Related resources</h2>
        <ul className={`mt-8 grid gap-4 sm:grid-cols-2 ${columns}`}>
          {items.map((r) => (
            <li key={r.href}>
              <TrackedLink
                href={r.href}
                eventName="related_resource_click"
                eventParams={{ resource_name: article, related_resource: r.href.replace("/resources/", "") }}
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

      <section className="bg-ink py-16 md:py-22">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">{closing.heading}</h2>
          {closing.paragraphs.map((p) => <p key={p} className={TEXT}>{rich(p, LINK)}</p>)}
          <div className="mt-6 flex justify-center">
            <CoverageReviewButton size="lg" ctaLocation={closing.location}>{closing.label ?? label}</CoverageReviewButton>
          </div>
        </div>
      </section>
    </>
  );
}
