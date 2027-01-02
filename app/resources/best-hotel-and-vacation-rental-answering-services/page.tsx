import type { Metadata } from "next";
import { LongreadArticle } from "@/components/site/longread-article";
import { buildMetadata } from "@/lib/seo";
import { mixedPortfolioGuide as guide } from "@/lib/resource-content";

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
  title: "6 Answering Services for Hotels & Vacation Rentals in 2027",
  description: "Compare live and hybrid hospitality support for hotel rooms, rental listings, reservations and guest inboxes.",
};

export const metadata: Metadata = { ...base, openGraph: { ...base.openGraph, ...social }, twitter: { ...base.twitter, ...social } };

export default function Page() {
  return <LongreadArticle data={guide} />;
}
