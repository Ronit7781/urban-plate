export type Qty = Record<string, number>;
export function totals<T extends { id: string; price: number }>(
  qty: Qty,
  items: T[],
) {
  const lines = items
    .filter((i) => qty[i.id] > 0)
    .map((i) => ({ ...i, q: qty[i.id] }));
  return {
    lines,
    count: lines.reduce((s, l) => s + l.q, 0),
    subtotal: lines.reduce((s, l) => s + l.q * l.price, 0),
  };
}
