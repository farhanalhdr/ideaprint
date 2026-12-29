type Span = { top: number; bottom: number };

const spaceAbove = 10;
const spaceBelow = 24;

export function findPaperGap(rows: Span[], strip: Span) {
  const index = rows.findIndex(({ bottom }) => bottom + spaceAbove > strip.top);
  return index === -1 ? null : { index, space: strip.bottom + spaceBelow - rows[index].top };
}
