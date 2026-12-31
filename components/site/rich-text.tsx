import Link from "next/link";
import { CoverageReviewButton } from "@/components/site/coverage-review-button";

/** Renders [text](href) links and **bold** runs. A #coverage-review href opens the quote form. */
export function rich(text: string, linkClass = "text-gold-dark underline underline-offset-4 hover:text-gold"): React.ReactNode {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, k) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && link[2] === "#coverage-review")
      return (
        <CoverageReviewButton key={k} variant="link" ctaLocation="resource_text_link" className="h-auto whitespace-normal p-0 align-baseline text-[length:inherit] leading-[inherit] underline underline-offset-4">
          {link[1]}
        </CoverageReviewButton>
      );
    if (link) return <Link key={k} href={link[2]} className={linkClass}>{link[1]}</Link>;
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={k} className="font-semibold text-ink">{rich(bold[1], linkClass)}</strong>;
    return part;
  });
}
