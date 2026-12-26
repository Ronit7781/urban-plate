"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, X } from "lucide-react";
import { categories, menu, type Dish } from "@/data/menu";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/utils";
export function Stepper({ id, name }: { id: string; name: string }) {
  const { qty, change } = useCart();
  return (
    <div className="flex items-center gap-2">
      <button
        aria-label={`Remove one ${name}`}
        className="border p-3"
        onClick={() => change(id, -1)}
      >
        <Minus size={14} />
      </button>
      <motion.span
        key={qty[id]}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-6 text-center"
      >
        {qty[id] || 0}
      </motion.span>
      <button
        aria-label={`Add one ${name}`}
        className="border p-3"
        onClick={() => change(id, 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
export function FoodCard({ dish }: { dish: Dish }) {
  const { qty, change } = useCart();
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/10">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex justify-between gap-3">
        <h3 className="text-2xl">{dish.name}</h3>
        <b>{inr(dish.price)}</b>
      </div>
      <p className="mt-1">{dish.text}</p>
      <p className="my-2 min-h-5 text-sm font-semibold text-olive">
        {dish.tags.join(", ")}
      </p>
      {qty[dish.id] ? (
        <Stepper id={dish.id} name={dish.name} />
      ) : (
        <button className="btn" onClick={() => change(dish.id, 1)}>
          Add to Cart
        </button>
      )}
    </article>
  );
}
export function MenuBrowser() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  return (
    <section className="wrap py-14">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Categories"
      >
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`min-h-11 border border-ink/20 px-4 ${cat === c ? "bg-ink text-cream" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={cat}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {menu
            .filter((d) => cat === "All" || d.category === cat)
            .map((d) => (
              <FoodCard key={d.id} dish={d} />
            ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
export function CartLines() {
  const { lines, subtotal } = useCart();
  if (!lines.length)
    return (
      <p className="py-8">
        Your cart is empty. Add a dish from the menu to start an order.
      </p>
    );
  return (
    <div>
      {lines.map((l) => (
        <div
          key={l.id}
          className="flex items-center justify-between gap-3 border-b border-ink/10 py-3"
        >
          <div>
            <p className="font-serif text-lg">{l.name}</p>
            <p>{inr(l.price * l.q)}</p>
          </div>
          <Stepper id={l.id} name={l.name} />
        </div>
      ))}
      <p className="flex justify-between py-2">
        <span>Subtotal</span>
        <span>{inr(subtotal)}</span>
      </p>
      <p className="flex justify-between text-xl font-bold">
        <span>Total</span>
        <motion.span
          key={subtotal}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {inr(subtotal)}
        </motion.span>
      </p>
    </div>
  );
}
export function CartDrawer() {
  const { open, setOpen, count } = useCart();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [setOpen]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-ink/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween" }}
            className="ml-auto h-full w-full max-w-md overflow-y-auto bg-cream p-6"
          >
            <div className="flex justify-between">
              <h2 className="text-3xl">Your cart</h2>
              <button
                autoFocus
                aria-label="Close cart"
                className="p-2"
                onClick={() => setOpen(false)}
              >
                <X />
              </button>
            </div>
            <CartLines />
            <Link
              href={count ? "/order" : "/menu"}
              onClick={() => setOpen(false)}
              className="btn mt-6 w-full"
            >
              {count ? "Checkout on WhatsApp" : "Browse the menu"}
            </Link>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
