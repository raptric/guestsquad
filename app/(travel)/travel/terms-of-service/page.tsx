import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service | Guest Squad Travel",
  description: "Terms of Service for Guest Squad Travel services operated by Raptric LLC.",
  path: "/travel/terms-of-service",
  noindex: true,
});

export default function TravelTermsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Travel", path: "/travel" },
          { name: "Terms of Service", path: "/travel/terms-of-service" },
        ]}
      />
      <div className="container max-w-3xl py-14">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">Legal</p>
        <h1 className="mb-8 text-3xl font-medium text-ink md:text-4xl">Terms of Service</h1>
        <p className="mb-6 text-sm text-ink-soft">
          These Terms of Service apply to Guest Squad Travel services provided by Raptric LLC. By using our services, you agree to these terms.
        </p>
        <p className="mb-4 text-sm font-medium text-ink">Our full terms of service govern all Guest Squad services. Please refer to our main terms for complete details:</p>
        <a href="/terms-of-service" className="text-sm text-gold-dark underline underline-offset-4 hover:opacity-80">
          View Guest Squad Terms of Service →
        </a>
        <div className="mt-10 rounded-xl border border-line bg-surface p-6">
          <p className="text-sm text-ink-soft">
            For legal inquiries, contact us at{" "}
            <a href="mailto:info@guestsquad.com" className="text-gold-dark underline underline-offset-4">
              info@guestsquad.com
            </a>.
          </p>
        </div>
      </div>
    </>
  );
}
