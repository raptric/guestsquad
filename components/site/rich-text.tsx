import Link from "next/link";

/** Renders [text](href) links and **bold** runs. */
export function rich(text: string, linkClass = "text-gold-dark underline underline-offset-4 hover:text-gold"): React.ReactNode {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, k) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={k} href={link[2]} className={linkClass}>{link[1]}</Link>;
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={k} className="font-semibold text-ink">{rich(bold[1], linkClass)}</strong>;
    return part;
  });
}
