import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { DownloadGate } from "@/components/site/download-gate";
import { ResourceCta } from "@/components/site/resource-cta";
import { ResourceClose } from "@/components/site/resource-close";
import { JsonLd } from "@/components/site/json-ld";
import { rich } from "@/components/site/rich-text";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import { type GuideArticleData } from "@/lib/resource-content";
import { INSIGHTS } from "@/lib/insights-content";

export function GuideArticle({ data }: { data: GuideArticleData }) {
  const path = `/resources/${data.slug}`;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: data.title,
            description: data.description,
            path,
            datePublished: data.datePublished,
            dateModified: data.dateModified,
            about: data.schemaAbout,
            mentions: data.schemaMentions,
            author: data.author,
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
        eyebrow={data.eyebrow ?? "Guide"}
        title={data.title}
        description={data.description}
        primaryCta="Get a Coverage Quote"
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          {data.byline && (
            <p className="mb-5 text-xs text-ink-muted">{data.byline}</p>
          )}
          {data.intro.map((p, i) => (
            <p key={i} className="mb-5 text-sm leading-relaxed text-ink-soft">
              {rich(p)}
            </p>
          ))}
        </div>
      </Section>

      {data.sections.map((section, i) => (
        <Section key={section.heading} surface={i % 2 === 0}>
          <div className="mx-auto max-w-2xl">
            <SectionHeading title={section.heading} />
            <div className="mt-6">
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mb-4 text-sm leading-relaxed text-ink-soft">
                  {rich(p)}
                </p>
              ))}
            </div>
            {section.checklist && (
              <ul className="mt-2 flex flex-col gap-3">
                {section.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold-dark" />
                    <span>{rich(item)}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>
                      {section.table.headers.map((h) => (
                        <th key={h} scope="col" className="border-b border-line pb-2 pr-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted first:pl-0 last:pr-0">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, ri) => (
                      <tr key={ri} className="border-b border-line/40 last:border-0">
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row" className="py-3 pr-5 text-left align-top font-medium leading-relaxed text-ink">{cell}</th>
                          ) : (
                            <td key={ci} className="py-3 pr-5 align-top leading-relaxed text-ink-soft last:pr-0">{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.note && (
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {rich(section.note, "underline underline-offset-2 hover:text-ink-soft")}
              </p>
            )}
            {section.after && (
              <div className="mt-5">
                {section.after.map((p, j) => (
                  <p key={j} className="mb-4 text-sm leading-relaxed text-ink-soft">{rich(p)}</p>
                ))}
              </div>
            )}
            {section.resourceCta && <ResourceCta {...section.resourceCta} />}
          </div>
        </Section>
      ))}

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
        related={data.relatedResourceSlugs ?? []}
        closing={data.closing!}
        label={data.ctaLabel}
      />
    </>
  );
}
