import { TrackedLink } from "@/components/site/tracked-link";

export type ResourceCtaData = { heading: string; text: string; label: string; href: string; slot: string };

/** The one promotional panel used inside Resources articles. Styles: .gs-resource-cta in globals.css. */
export function ResourceCta({ heading, text, label, href, slot, article }: ResourceCtaData & { article: string }) {
  return (
    <aside className="gs-resource-cta" data-slot={slot} aria-label={heading}>
      <div className="gs-resource-cta__panel">
        <div>
          <p className="gs-resource-cta__title">{heading}</p>
          <p className="gs-resource-cta__text">{text}</p>
        </div>
        <TrackedLink
          href={href}
          eventName="resource_cta_click"
          eventParams={{ placement: slot, destination: href, article_slug: article }}
          className="gs-resource-action gs-resource-cta__action"
        >
          {label}
        </TrackedLink>
      </div>
    </aside>
  );
}
