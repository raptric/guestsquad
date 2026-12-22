export type ComparisonRow = {
  feature: string;
  a: string;
  b: string;
  c?: string;
};

export function ComparisonTable({
  columnA,
  columnB,
  columnC,
  rows,
}: {
  columnA: string;
  columnB: string;
  columnC?: string;
  rows: ComparisonRow[];
}) {
  const hasThird = Boolean(columnC);

  const cols = hasThird ? "sm:grid-cols-[1.1fr_1fr_1fr_1fr]" : "sm:grid-cols-[1.1fr_1fr_1fr]";
  const mobileLabel = "mb-1 block text-xs font-semibold uppercase tracking-wide sm:hidden";
  const headCell = "border-l border-line px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide";

  // Explicit roles keep table semantics when CSS grid changes the display type.
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <table role="table" className="block w-full">
        <thead role="rowgroup" className="sr-only sm:not-sr-only sm:block">
          <tr role="row" className={`border-b border-line bg-surface sm:grid ${cols}`}>
            <th role="columnheader" scope="col" className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Factor
            </th>
            <th role="columnheader" scope="col" className={`${headCell} text-gold-dark`}>{columnA}</th>
            <th role="columnheader" scope="col" className={`${headCell} text-ink-muted`}>{columnB}</th>
            {hasThird && <th role="columnheader" scope="col" className={`${headCell} text-gold-dark`}>{columnC}</th>}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block">
          {rows.map((row, i) => (
            <tr role="row" key={row.feature} className={`grid ${cols} ${i !== rows.length - 1 ? "border-b border-line" : ""}`}>
              <th role="rowheader" scope="row" className="bg-surface px-5 py-4 text-left text-sm font-medium text-ink sm:bg-transparent sm:py-5">
                {row.feature}
              </th>
              <td role="cell" className="border-t border-line px-5 py-5 text-sm leading-relaxed text-ink-soft sm:border-l sm:border-t-0 sm:bg-gold/5">
                <span aria-hidden="true" className={`${mobileLabel} text-gold-dark`}>{columnA}</span>
                {row.a}
              </td>
              <td role="cell" className="border-t border-line px-5 py-5 text-sm leading-relaxed text-ink-soft sm:border-l sm:border-t-0">
                <span aria-hidden="true" className={`${mobileLabel} text-ink-muted`}>{columnB}</span>
                {row.b}
              </td>
              {hasThird && (
                <td role="cell" className="border-t border-line px-5 py-5 text-sm leading-relaxed text-ink-soft sm:border-l sm:border-t-0 sm:bg-gold/5">
                  <span aria-hidden="true" className={`${mobileLabel} text-gold-dark`}>{columnC}</span>
                  {row.c}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
