import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { LegalPage } from "@/components/site/legal-page";
import { buildMetadata, breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { LEGAL_EFFECTIVE_DATE, TERMS_INTRO, TERMS_SECTIONS } from "@/lib/legal-content";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | Guest Squad Travel",
  description:
    "Guest Squad Travel Terms of Service, including billing authorisation, payment dispute and chargeback handling, pilot terms, and liability terms.",
  path: "/travel/terms-of-service",
});

export default function TravelTermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Terms of Service | Guest Squad Travel",
            description: "Guest Squad Travel Terms of Service, including billing, chargeback handling, pilot terms, and liability.",
            path: "/travel/terms-of-service",
            primaryImageUrl: "https://guestsquad.com/brand-assets/guestsquad-favicon-official.svg",
            primaryImageAlt: "Guest Squad logo",
            about: { "@id": "https://guestsquad.com/#organization" },
          }),
          breadcrumbSchema([
            { name: "Home", path: "/travel", noLink: true },
            { name: "Terms of Service", path: "/travel/terms-of-service" },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/travel", noLink: true },
          { name: "Terms of Service", path: "/travel/terms-of-service" },
        ]}
      />
      <LegalPage
        title="Terms of Service"
        effectiveDate={LEGAL_EFFECTIVE_DATE}
        intro={TERMS_INTRO}
        sections={TERMS_SECTIONS}
      />
    </>
  );
}
