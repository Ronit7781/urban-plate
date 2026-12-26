export type Order = {
  name: string;
  phone: string;
  mode: "Delivery" | "Pickup";
  address?: string;
  notes?: string;
};
export function orderMessage(
  o: Order,
  lines: { name: string; q: number; price: number }[],
) {
  const total = lines.reduce((s, l) => s + l.q * l.price, 0);
  return [
    `*New ${o.mode} order*`,
    "",
    ...lines.map(
      (l) => `${l.q} x ${l.name} @ Rs ${l.price} = Rs ${l.q * l.price}`,
    ),
    "",
    `*Total: Rs ${total}*`,
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    o.mode === "Delivery" ? `Address: ${o.address}` : null,
    o.notes ? `Notes: ${o.notes}` : null,
  ]
    .filter((x) => x !== null)
    .join("\n");
}
export const waLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
