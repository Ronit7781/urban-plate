import { img } from "./menu";
export const photos = {
  hero: img("1414235077428-338989a2e8c0", 2000),
  room: img("1517248135467-4c7edcad34c4"),
  chef: img("1577219491135-ce391730fb2c"),
  prep: img("1556910103-1c02745aae4d"),
  guests: img("1555396273-367ea4eb4db5"),
  plate: img("1546069901-ba9599a7e63c"),
  table: img("1504674900247-0877df9cc836"),
  bar: img("1559329007-40df8a9345d8"),
};
export const gallery = [
  ["table", "A shared table"],
  ["room", "The dining room"],
  ["chef", "Our chef at the pass"],
  ["plate", "A seasonal bowl"],
  ["guests", "Evenings with guests"],
  ["prep", "Morning prep"],
  ["bar", "The bar"],
  ["hero", "Plated for dinner"],
].map(([k, alt]) => ({ src: photos[k as keyof typeof photos], alt }));
