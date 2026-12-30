import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { reservationModelsGuide as guide } from "@/lib/resource-content";

export const metadata: Metadata = buildMetadata({
  title: guide.metaTitle ?? guide.title,
  description: guide.metaDescription ?? guide.description,
  path: `/resources/${guide.slug}`,
  ogType: "article",
  ogImage: guide.image?.url,
  ogImageAlt: guide.sections.find((s) => s.figure)?.figure?.alt,
  publishedTime: guide.datePublished,
  modifiedTime: guide.dateModified,
});

export default function ReservationModelsPage() {
  return <LongreadArticle data={guide} />;
}
