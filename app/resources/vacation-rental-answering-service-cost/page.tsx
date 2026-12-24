import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { strCostGuide } from "@/lib/resource-content";

export const metadata: Metadata = buildMetadata({
  title: strCostGuide.metaTitle ?? strCostGuide.title,
  description: strCostGuide.metaDescription ?? strCostGuide.description,
  path: `/resources/${strCostGuide.slug}`,
  ogType: "article",
  publishedTime: strCostGuide.datePublished,
  modifiedTime: strCostGuide.dateModified,
});

export default function VacationRentalAnsweringCostPage() {
  return <LongreadArticle data={strCostGuide} />;
}
