import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { airbnbModelsGuide } from "@/lib/resource-content";

export const metadata: Metadata = buildMetadata({
  title: airbnbModelsGuide.metaTitle ?? airbnbModelsGuide.title,
  description: airbnbModelsGuide.metaDescription ?? airbnbModelsGuide.description,
  path: `/resources/${airbnbModelsGuide.slug}`,
  ogType: "article",
  publishedTime: airbnbModelsGuide.datePublished,
  modifiedTime: airbnbModelsGuide.dateModified,
});

export default function AirbnbVaVsManagedSupportPage() {
  return <LongreadArticle data={airbnbModelsGuide} />;
}
