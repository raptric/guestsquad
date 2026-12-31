import { rich } from "@/components/site/rich-text";
import { TrackedLink } from "@/components/site/tracked-link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";

export type ResourceCtaData = { heading: string; text: string; label: string; slot: string; href?: string; article?: string };

/** The one mid-article panel used inside Resources articles; its button opens the quote form unless an href is given. Styles: .gs-resource-cta in globals.css. */
export function ResourceCta({ heading, text, label, slot, href, article }: ResourceCtaData) {
  return (
    <aside className="gs-resource-cta" data-slot={slot} aria-label={heading}>
      <div className="gs-resource-cta__panel">
        <div>
          <p className="gs-resource-cta__title">{heading}</p>
          <p className="gs-resource-cta__text">{rich(text, "font-semibold text-white underline underline-offset-4")}</p>
        </div>
        {href ? (
          <TrackedLink
            href={href}
            eventName="resource_cta_click"
            eventParams={{ placement: slot, destination: href, article_slug: article ?? "" }}
            className="gs-resource-action gs-resource-cta__action"
          >
            {label}
          </TrackedLink>
        ) : (
          <CoverageReviewButton className="gs-resource-action gs-resource-cta__action" ctaLocation={slot}>
            {label}
          </CoverageReviewButton>
        )}
      </div>
    </aside>
  );
}
