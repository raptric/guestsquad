import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { TrackedLink } from "@/components/site/tracked-link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { rich } from "@/components/site/rich-text";
import { ResourceCta } from "@/components/site/resource-cta";
import { ResourceEnding } from "@/components/site/resource-ending";
import { articleSchema, breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/seo";
import { RESOURCES, type GuideArticleData } from "@/lib/resource-content";

const H2 = "text-2xl font-medium leading-snug text-ink";
const toId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Long-read layout: compact header, contents list and one continuous column. */
export function LongreadArticle({ data }: { data: GuideArticleData }) {
  const path = `/resources/${data.slug}`;
  const P = `mb-4 text-ink-soft ${data.readingLayout ? "text-[17px] leading-[1.7]" : "text-base leading-relaxed"}`;
  const Contents = data.readingLayout ? "details" : "nav";
  const ContentsLabel = data.readingLayout ? "summary" : "p";
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: data.title, path },
  ];
  const related = (data.relatedResourceSlugs ?? []).flatMap((slug) => RESOURCES.filter((r) => r.slug === slug));
  const toc = [
    ...data.sections.map((s) => s.heading),
    ...(data.faqs.length ? [data.ending ? "Common questions" : "Frequently asked questions"] : []),
  ];

  const words = [
    ...data.intro,
    ...(data.takeaways ?? []),
    ...data.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.checklist ?? []), ...(s.after ?? []), ...(s.table?.rows.flat() ?? [])]),
    ...(data.closing ? [data.closing.heading, ...data.closing.paragraphs] : []),
    ...data.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ").split(/\s+/).length;
  const minutes = Math.ceil(words / 220);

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
            author: data.author,
            image: data.image ? [data.image] : undefined,
            about: data.schemaAbout,
            wordCount: words,
            timeRequired: `PT${minutes}M`,
          }),
          webPageSchema({
            name: data.metaTitle ?? data.title,
            description: data.metaDescription ?? data.description,
            path,
            inLanguage: "en-US",
            dateModified: data.dateModified,
            about: data.schemaAbout,
            mainEntityId: `https://guestsquad.com${path}#article`,
          }),
          breadcrumbSchema(crumbs),
          ...(data.faqs.length && !data.ending ? [faqSchema(data.faqs)] : []),
        ]}
      />

      <Breadcrumbs items={crumbs} />

      <article>
        <header className="border-b border-line bg-paper py-10 md:py-14">
          <div className="container max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">{data.eyebrow ?? "Guide"}</p>
            <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">{data.title}</h1>
            {!data.hideDeck && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{data.description}</p>}
            <p className="mt-5 text-xs text-ink-muted">
              {data.byline?.split(/(Khadija Khalid)/).map((part) =>
                part === "Khadija Khalid" ? (
                  <Link key={part} href="/about" className="font-medium text-ink-soft underline underline-offset-4 hover:text-ink">{part}</Link>
                ) : (
                  part
                ),
              )}{" "}
              · {minutes} min read
            </p>
            {!data.readingLayout && (
              <CoverageReviewButton size="lg" className="mt-6" ctaLocation={data.heroCtaLocation}>{data.ctaLabel}</CoverageReviewButton>
            )}
          </div>
        </header>

        <Section compact>
          <div className="mx-auto max-w-3xl">
            {data.intro.map((p) => <p key={p} className={P}>{rich(p)}</p>)}

            {data.takeaways && (
              <div className="my-8 rounded-lg border border-line bg-surface p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Key takeaways</p>
                <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft">
                  {data.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            )}

            <Contents aria-label="On this page" className="my-10 rounded-lg border border-line bg-surface p-6 print:hidden">
              <ContentsLabel className={`text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark ${data.readingLayout ? "cursor-pointer py-2" : "mb-3"}`}>On this page</ContentsLabel>
              <ul className="space-y-2">
                {toc.map((heading) => (
                  <li key={heading} className="text-sm leading-snug">
                    <a href={`#${toId(heading)}`} className="text-ink-soft hover:text-gold-dark">{heading}</a>
                  </li>
                ))}
              </ul>
            </Contents>

            {data.sections.map((s) => (
              <section key={s.heading} id={toId(s.heading)} className="mt-12 scroll-mt-24">
                <h2 className={H2}>{s.heading}</h2>
                <div className="mt-4">
                  {s.paragraphs.map((p) => <p key={p} className={P}>{rich(p)}</p>)}
                  {s.checklist && (
                    <ul className="mb-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft">
                      {s.checklist.map((item) => <li key={item}>{rich(item)}</li>)}
                    </ul>
                  )}
                  {s.table && (
                    <div className="mt-6 overflow-x-auto" role="region" aria-label={s.table.caption ?? s.heading} tabIndex={0}>
                      <table className="w-full text-sm">
                        {s.table.caption && <caption className="sr-only">{s.table.caption}</caption>}
                        <thead>
                          <tr>
                            {s.table.headers.map((h) => (
                              <th key={h} scope="col" className="border-b border-line pb-2 pr-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted last:pr-0">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {s.table.rows.map((row) => (
                            <tr key={row[0]} className={`border-b border-line/40 last:border-0 ${data.readingLayout ? "even:bg-surface" : ""} ${row[0] === s.table?.highlight ? "bg-gold/10 font-semibold" : ""}`}>
                              <th scope="row" className="py-3 pr-5 text-left align-top font-medium leading-relaxed text-ink">{rich(row[0])}</th>
                              {row.slice(1).map((cell, i) => (
                                <td key={i} className="py-3 pr-5 align-top leading-relaxed text-ink-soft last:pr-0">{rich(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {s.figure && (
                    <Image src={s.figure.src} alt={s.figure.alt} width={s.figure.width} height={s.figure.height} sizes="(min-width: 768px) 768px, 100vw" className="my-6 h-auto w-full rounded-lg" />
                  )}
                  {s.note && <p className="mt-3 text-xs leading-relaxed text-ink-muted">{rich(s.note, "underline underline-offset-2 hover:text-ink-soft")}</p>}
                  {s.after && <div className="mt-5">{s.after.map((p) => <p key={p} className={P}>{rich(p)}</p>)}</div>}
                  {s.resourceCta && <ResourceCta {...s.resourceCta} article={data.slug} />}
                  {s.cta && !s.cta.heading && (
                    <div className="my-6">
                      <CoverageReviewButton ctaLocation={s.cta.location}>{data.ctaLabel}</CoverageReviewButton>
                    </div>
                  )}
                  {s.cta?.heading && (
                    <aside className="my-8 rounded-lg border border-gold/30 bg-surface p-6">
                      <p className="text-lg font-medium text-ink">{s.cta.heading}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.cta.body}</p>
                      <CoverageReviewButton className="mt-4" ctaLocation={s.cta.location}>{data.ctaLabel}</CoverageReviewButton>
                    </aside>
                  )}
                </div>
              </section>
            ))}
          </div>
        </Section>
      </article>

      {data.faqs.length > 0 && !data.ending && (
        <Section compact>
          <div id={toId("Frequently asked questions")} className="mx-auto max-w-3xl scroll-mt-24">
            <h2 className={H2}>Frequently asked questions</h2>
            <div className="mt-6">
              <FaqAccordion items={data.faqs} defaultOpenCount={2} />
            </div>
          </div>
        </Section>
      )}

      {data.closing && (
        <section className="bg-ink py-16 md:py-22">
          <div className="container max-w-3xl text-center">
            <h2 className="text-3xl font-medium leading-tight text-paper md:text-4xl">{data.closing.heading}</h2>
            {data.closing.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-base leading-relaxed text-paper/65">{rich(p, "text-gold underline underline-offset-4")}</p>
            ))}
            {data.closing.checklist && (
              <ul className="mt-4 space-y-1 text-base text-paper/65">
                {data.closing.checklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {data.closing.after?.map((p) => (
              <p key={p} className="mt-3 text-base leading-relaxed text-paper/65">{rich(p, "text-gold underline underline-offset-4")}</p>
            ))}
            <div className="mt-6 flex justify-center">
              <CoverageReviewButton size="lg" ctaLocation={data.closing.location}>{data.ctaLabel}</CoverageReviewButton>
            </div>
          </div>
        </section>
      )}

      {data.ending ? (
        <ResourceEnding {...data.ending} faqs={data.faqs} article={data.slug} />
      ) : (
        <Section surface>
          <h2 className="text-2xl font-medium text-ink">Related resources</h2>
          <ul className={`mt-8 grid gap-4 sm:grid-cols-2 ${related.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {related.map((r) => (
              <li key={r.slug}>
                <TrackedLink
                  href={`/resources/${r.slug}`}
                  eventName="related_resource_click"
                  eventParams={{ resource_name: data.slug, related_resource: r.slug }}
                  className="group flex h-full flex-col justify-between rounded-lg border border-line bg-paper p-5 transition-colors hover:border-gold/50"
                >
                  <span>
                    <span className="block text-sm font-medium text-ink group-hover:text-gold-dark">{r.title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-ink-soft">{r.description}</span>
                  </span>
                  <span className="mt-4 flex items-center gap-1 text-xs font-medium text-gold-dark">
                    Read <ArrowUpRight className="h-3 w-3" />
                  </span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
