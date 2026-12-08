import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Guest Squad Travel",
  description: "Privacy Policy for Guest Squad Travel — how we collect, use, and protect your information.",
  path: "/travel/privacy-policy",
  noindex: true,
});

export default function TravelPrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Travel", path: "/travel" },
          { name: "Privacy Policy", path: "/travel/privacy-policy" },
        ]}
      />
      <div className="container max-w-3xl py-14">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Legal</p>
        <h1 className="mb-8 text-3xl font-medium text-ink md:text-4xl">Privacy Policy</h1>
        <p className="mb-6 text-sm text-ink-soft">
          This Privacy Policy applies to the Guest Squad Travel website at guestsquad.com/travel and is operated by Raptric LLC. It explains how we collect, use, and protect information when you use our site or contact us.
        </p>
        <p className="mb-4 text-sm font-medium text-ink">Our full privacy policy governs all Guest Squad services. Please refer to our main privacy policy for complete details:</p>
        <a href="/privacy-policy" className="text-sm text-gold-dark underline underline-offset-4 hover:opacity-80">
          View Guest Squad Privacy Policy →
        </a>
        <div className="mt-10 rounded-xl border border-line bg-surface p-6">
          <p className="text-sm text-ink-soft">
            For privacy-related inquiries, contact us at{" "}
            <a href="mailto:info@guestsquad.com" className="text-gold-dark underline underline-offset-4">
              info@guestsquad.com
            </a>.
          </p>
        </div>
      </div>
    </>
  );
}
