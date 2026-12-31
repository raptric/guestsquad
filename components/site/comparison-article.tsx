import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ComparisonTable } from "@/components/site/comparison-table";
import { rich } from "@/components/site/rich-text";
import { ResourceCta } from "@/components/site/resource-cta";
import { ResourceClose } from "@/components/site/resource-close";
import { JsonLd } from "@/components/site/json-ld";
import { TrackedLink } from "@/components/site/tracked-link";

const DownloadGate = dynamic(() => import("@/components/site/download-gate").then(m => m.DownloadGate), { ssr: false });
import { articleSchema, breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { type ResourceArticleData } from "@/lib/resource-content";
import { INSIGHTS } from "@/lib/insights-content";

export function ComparisonArticle({ data }: { data: ResourceArticleData }) {
  const path = `/resources/${data.slug}`;

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: data.title,
            description: data.description,
            path,
            primaryImageUrl: "https://guestsquad.com/brand-assets/og-image.jpg",
            primaryImageAlt: data.title,
            about: data.schemaAbout,
            mentions: data.schemaMentions,
          }),
          articleSchema({
            headline: data.title,
            description: data.description,
            path,
            datePublished: data.datePublished,
            dateModified: data.dateModified,
            about: data.schemaAbout,
            mentions: data.schemaMentions,
            ...(data.author && { author: data.author }),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: data.title, path },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: data.title, path },
        ]}
      />

      <PageHero
        eyebrow="Comparison"
        title={data.title}
        description={data.description}
        primaryCta={data.heroPrimaryCta}
        primaryHref={data.heroPrimaryHref}
        secondaryCta={data.heroSecondaryCta}
        secondaryHref={data.heroSecondaryHref}
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          {data.byline && (
            <p className="mb-5 text-xs text-ink-soft/70">{data.byline}</p>
          )}
          {data.intro.map((p, i) => (
            <p key={i} className="mb-5 text-sm leading-relaxed text-ink-soft">
              {p.split(/(\[[^\]]+\]\([^)]+\))/).map((part, j) => {
                const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                return m ? <Link key={j} href={m[2]} className="text-gold-dark underline underline-offset-4 hover:text-gold">{m[1]}</Link> : part;
              })}
            </p>
          ))}
        </div>
      </Section>

      <Section surface>
        <SectionHeading eyebrow="Side by Side" title={data.tableHeading ?? "Factor by factor."} />
        <div className="mt-10">
          <ComparisonTable columnA={data.columnA} columnB={data.columnB} columnC={data.columnC} rows={data.rows} />
        </div>
      </Section>

      <div className="container">
        <div className="mx-auto max-w-2xl">
          <ResourceCta {...data.midCta} />
        </div>
      </div>

      <Section>
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="The Verdict" title={data.verdictHeading} />
          <div className="mt-8">
            {data.verdictParagraphs.map((p, i) => (
              <p key={i} className="mb-5 text-sm leading-relaxed text-ink-soft">
                {rich(p)}
              </p>
            ))}
            {data.verdictChecklist && data.verdictChecklist.length > 0 && (
              <ul className="mb-5 space-y-2">
                {data.verdictChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
                      <svg className="h-2.5 w-2.5 text-gold-dark" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {data.verdictClosure && data.verdictClosure.split("\n\n").map((para, pi) => (
              <p key={pi} className="mb-5 text-sm leading-relaxed text-ink-soft">
                {para.split(/(\[[^\]]+\]\([^)]+\))/).map((part, j) => {
                  const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                  return m ? <Link key={j} href={m[2]} className="text-gold-dark underline underline-offset-4 hover:text-gold">{m[1]}</Link> : part;
                })}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {data.inlineAsset && data.inlineAsset.asset && data.inlineAsset.pdfHref && (
        <div className="container py-6">
          <div className="mx-auto max-w-2xl border-l-2 border-gold/40 pl-5">
            <p className="text-sm text-ink-soft">{data.inlineAsset.heading}</p>
            <div className="mt-3">
              <DownloadGate
                asset={data.inlineAsset.asset}
                pdfHref={data.inlineAsset.pdfHref}
                ctaLabel={data.inlineAsset.ctaLabel ?? "Download PDF"}
                inline
              />
            </div>
          </div>
        </div>
      )}

      {data.insightSlugs && data.insightSlugs.length > 0 && (
        <Section surface>
          <SectionHeading eyebrow="From the Insights" title="Deeper reading on this topic." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {INSIGHTS.filter((i) => data.insightSlugs!.includes(i.slug))
              .sort((a, b) => data.insightSlugs!.indexOf(a.slug) - data.insightSlugs!.indexOf(b.slug))
              .map((insight) => (
                <Link
                  key={insight.slug}
                  href={`/resources/insights/${insight.slug}`}
                  className="group flex flex-col justify-between rounded-lg border border-line bg-paper p-6 transition-colors hover:border-gold/50"
                >
                  <div>
                    <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">{insight.category}</p>
                    <h3 className="text-sm font-medium text-ink">{insight.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{insight.description}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-ink-soft group-hover:text-gold-dark">
                    Read insight <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
          </div>
        </Section>
      )}

      {data.assetCta && (
        <Section surface>
          <div className="rounded-lg border border-line bg-paper p-8">
            <p className="text-base font-medium text-ink">{data.assetCta.heading}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              {data.assetCta.asset && data.assetCta.pdfHref ? (
                <DownloadGate
                  asset={data.assetCta.asset}
                  pdfHref={data.assetCta.pdfHref}
                  ctaLabel={data.assetCta.ctaLabel ?? "Download PDF"}
                />
              ) : data.assetCta.calculatorHref ? (
                <Link
                  href={data.assetCta.calculatorHref}
                  className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold/90"
                >
                  {data.assetCta.ctaLabel}
                </Link>
              ) : null}
              {data.assetCta.serviceHref && (
                <Link
                  href={data.assetCta.serviceHref}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-dark hover:text-gold"
                >
                  {data.assetCta.serviceLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        </Section>
      )}

      <ResourceClose
        article={data.slug}
        related={data.relatedResourceSlugs}
        closing={data.closing}
        label={data.ctaLabel}
      />
    </>
  );
}
