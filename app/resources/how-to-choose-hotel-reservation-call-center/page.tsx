import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { callCenterGuide as guide } from "@/lib/resource-content";

const base = buildMetadata({
  title: guide.metaTitle ?? guide.title,
  description: guide.metaDescription ?? guide.description,
  path: `/resources/${guide.slug}`,
  ogType: "article",
  ogImage: guide.image?.url,
  ogImageAlt: guide.hero?.alt,
  publishedTime: guide.datePublished,
  modifiedTime: guide.dateModified,
});

const social = {
  title: "5 Tests for Choosing a Hotel Reservation Call Center in 2027",
  description: "Before signing a contract, test whether a provider can quote accurately, complete bookings, offer portfolio alternatives and report outcomes.",
};

export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, ...social }, twitter: { ...base.twitter, ...social } };

export default function Page() {
  return <LongreadArticle data={guide} />;
}
