export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const categories = [
  "All",
  "Starters",
  "Main Course",
  "Pizza",
  "Burgers",
  "Desserts",
  "Beverages",
] as const;
export type Dish = {
  id: string;
  name: string;
  category: Exclude<(typeof categories)[number], "All">;
  price: number;
  text: string;
  image: string;
  tags: ("Vegetarian" | "Bestseller" | "Spicy")[];
};
const d = (
  id: string,
  name: string,
  category: Dish["category"],
  price: number,
  text: string,
  photo: string,
  tags: Dish["tags"] = [],
): Dish => ({ id, name, category, price, text, image: img(photo, 800), tags });
export const menu: Dish[] = [
  d(
    "burrata",
    "Burrata & Charred Tomato",
    "Starters",
    495,
    "Creamy burrata, basil oil, grilled sourdough.",
    "1608897013039-887f21d8c804",
    ["Vegetarian"],
  ),
  d(
    "wings",
    "Smoked Chilli Wings",
    "Starters",
    425,
    "Wood-smoked wings, honey chilli glaze.",
    "1567620832903-9fc6debc209f",
    ["Spicy"],
  ),
  d(
    "salmon",
    "Herb Butter Salmon",
    "Main Course",
    895,
    "Pan-seared salmon, greens, lemon butter.",
    "1467003909585-2f8a72700288",
    ["Bestseller"],
  ),
  d(
    "steak",
    "Charcoal Grilled Steak",
    "Main Course",
    950,
    "Tenderloin, roast garlic, pepper jus.",
    "1600891964092-4316c288032e",
  ),
  d(
    "marg",
    "Garden Margherita",
    "Pizza",
    525,
    "San Marzano tomato, fior di latte, basil.",
    "1574071318508-1cdbab80d002",
    ["Vegetarian", "Bestseller"],
  ),
  d(
    "pep",
    "Pepperoni & Hot Honey",
    "Pizza",
    645,
    "Crisp pepperoni, chilli honey.",
    "1628840042765-356cda07504e",
    ["Spicy"],
  ),
  d(
    "burger",
    "The Urban Burger",
    "Burgers",
    475,
    "Double patty, aged cheddar, house relish.",
    "1568901346375-23c9450c58cd",
    ["Bestseller"],
  ),
  d(
    "veg",
    "Crispy Garden Burger",
    "Burgers",
    395,
    "Vegetable patty, slaw, smoked mayo.",
    "1520072959219-c595dc870360",
    ["Vegetarian"],
  ),
  d(
    "cake",
    "Dark Chocolate Cake",
    "Desserts",
    345,
    "Warm ganache, sea salt.",
    "1578985545062-69928b1d9587",
    ["Vegetarian"],
  ),
  d(
    "tiramisu",
    "Classic Tiramisu",
    "Desserts",
    375,
    "Espresso-soaked sponge, mascarpone.",
    "1571877227200-a0d98ea607e9",
    ["Vegetarian"],
  ),
  d(
    "coffee",
    "House Cappuccino",
    "Beverages",
    220,
    "Single-estate Indian beans.",
    "1509042239860-f550ce710b93",
    ["Vegetarian"],
  ),
  d(
    "cooler",
    "Citrus Mint Cooler",
    "Beverages",
    245,
    "Orange, lime, garden mint.",
    "1513558161293-cdaf765ed2fd",
    ["Vegetarian"],
  ),
];
