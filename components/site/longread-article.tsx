import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { TrackedLink } from "@/components/site/tracked-link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";
import { ResourceEnding } from "@/components/site/resource-ending";
import { ResourceClose } from "@/components/site/resource-close";
import { rich } from "@/components/site/rich-text";
import { ResourceCta } from "@/components/site/resource-cta";
import { articleSchema, breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { type GuideArticleData } from "@/lib/resource-content";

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
  const toc = [
    ...data.sections.map((s) => ({ id: s.id ?? toId(s.heading), heading: s.heading, children: s.subsections ?? [] })),
    ...(data.ending ? [{ id: toId("Common questions"), heading: "Common questions", children: [] }] : []),
  ];

  const words = [
    ...data.intro,
    ...(data.takeaways ?? []),
    ...data.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.checklist ?? []), ...(s.after ?? []), ...(s.subsections?.flatMap((x) => [x.heading, ...x.paragraphs]) ?? []), ...(s.table?.rows.flat() ?? [])]),
    ...(data.closing ? [data.closing.heading, ...data.closing.paragraphs] : []),
    ...(data.ending ? data.faqs.flatMap((f) => [f.q, f.a]) : []),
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
            {!data.readingLayout && !data.hideHeroButton && (
              <CoverageReviewButton size="lg" className="mt-6" ctaLocation={data.heroCtaLocation}>{data.ctaLabel}</CoverageReviewButton>
            )}
          </div>
        </header>

        <Section compact>
          <div className="mx-auto max-w-3xl">
            {data.hero && (
              <Image src={data.hero.src} alt={data.hero.alt} width={data.hero.width} height={data.hero.height} priority sizes="(min-width: 768px) 768px, 100vw" className="mb-8 h-auto w-full rounded-lg" />
            )}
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
                {toc.map((item) => (
                  <li key={item.id} className="text-sm leading-snug">
                    <a href={`#${item.id}`} className="text-ink-soft hover:text-gold-dark">{item.heading}</a>
                    {item.children.length > 0 && (
                      <ul className="mt-2 grid gap-x-6 gap-y-1.5 pl-4 sm:grid-cols-2">
                        {item.children.map((c) => (
                          <li key={c.id}><a href={`#${c.id}`} className="text-ink-muted hover:text-gold-dark">{c.heading}</a></li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </Contents>

            {data.sections.map((s) => (
              <section key={s.heading} id={s.id ?? toId(s.heading)} className="mt-12 scroll-mt-24">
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
                  {s.subsections?.map((x) => (
                    <div key={x.id} id={x.id} className="mt-8 scroll-mt-24">
                      <h3 className="mb-3 text-lg font-medium leading-snug text-ink">{x.heading}</h3>
                      {x.paragraphs.map((p) => <p key={p} className={P}>{rich(p)}</p>)}
                    </div>
                  ))}
                  {s.resourceCta && <ResourceCta {...s.resourceCta} article={data.slug} />}
                </div>
              </section>
            ))}
          </div>
        </Section>
      </article>

      {data.ending && <ResourceEnding {...data.ending} faqs={data.faqs} article={data.slug} />}

      {data.closing && (
        <ResourceClose
          article={data.slug}
          related={data.relatedResourceSlugs ?? []}
          cards={data.relatedCards}
          closing={data.closing}
          label={data.ctaLabel}
        />
      )}
    </>
  );
}
