import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { staffingModelsGuide } from "@/lib/resource-content";

export const metadata: Metadata = buildMetadata({
  title: staffingModelsGuide.metaTitle ?? staffingModelsGuide.title,
  description: staffingModelsGuide.metaDescription ?? staffingModelsGuide.description,
  path: `/resources/${staffingModelsGuide.slug}`,
  ogType: "article",
  publishedTime: staffingModelsGuide.datePublished,
  modifiedTime: staffingModelsGuide.dateModified,
});

export default function DedicatedStaffingVsManagedPage() {
  return <LongreadArticle data={staffingModelsGuide} />;
}
