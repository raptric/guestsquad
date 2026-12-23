import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { staffingCostGuide } from "@/lib/resource-content";

export const metadata: Metadata = buildMetadata({
  title: staffingCostGuide.metaTitle ?? staffingCostGuide.title,
  description: staffingCostGuide.metaDescription ?? staffingCostGuide.description,
  path: `/resources/${staffingCostGuide.slug}`,
  ogType: "article",
  publishedTime: staffingCostGuide.datePublished,
  modifiedTime: staffingCostGuide.dateModified,
});

export default function HotelFrontDeskStaffingCostPage() {
  return <LongreadArticle data={staffingCostGuide} />;
}
