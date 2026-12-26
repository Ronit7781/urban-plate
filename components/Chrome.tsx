"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, ShoppingBag, ArrowUp } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { useCart } from "@/lib/cart";
export const links = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/about", "About"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact"],
];
export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const { count, setOpen: openCart } = useCart();
  const { scrollYProgress, scrollY } = useScroll();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => scrollY.on("change", (v) => setTop(v > 600)), [scrollY]);
  return (
    <>
      <p className="bg-olive px-4 py-2 text-center text-sm text-cream">
        {restaurant.offer}
      </p>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream">
        <motion.div
          className="h-0.5 origin-left bg-clay"
          style={{ scaleX: scrollYProgress }}
        />
        <nav className="wrap flex h-16 items-center justify-between gap-3">
          <Link href="/" className="font-serif text-xl">
            {restaurant.name}
          </Link>
          <div className="hidden gap-6 md:flex">
            {links.map(([h, l]) => (
              <Link
                key={h}
                href={h}
                aria-current={path === h ? "page" : undefined}
                className="relative py-2"
              >
                {l}
                {path === h && (
                  <motion.span
                    layoutId="nav"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-clay"
                  />
                )}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => openCart(true)}
              aria-label={`Open cart, ${count} items`}
              className="flex min-h-11 items-center gap-1 px-2"
            >
              <ShoppingBag size={20} />
              <motion.b
                key={count}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {count}
              </motion.b>
            </button>
            <Link href="/order" className="btn !hidden sm:!inline-flex">
              Order Now
            </Link>
            <button
              className="p-2 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              className="overflow-hidden md:hidden"
            >
              {[...links, ["/order", "Order Now"]].map(([h, l]) => (
                <Link
                  key={h}
                  href={h}
                  className="block px-5 py-3 font-serif text-2xl"
                >
                  {l}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {path !== "/order" && (
        <Link
          href="/order"
          className="btn fixed inset-x-4 bottom-3 z-20 sm:!hidden"
        >
          Order Now
        </Link>
      )}
      {top && (
        <button
          aria-label="Back to top"
          onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 right-4 z-20 bg-ink p-3 text-cream sm:bottom-6"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </>
  );
}
export function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="bg-ink pb-24 pt-16 text-cream sm:pb-12">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl">{restaurant.name}</p>
          <p className="mt-2">{restaurant.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[...links, ["/order", "Order"]].map(([h, l]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
          {Object.entries(restaurant.social).map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noreferrer">
              {n}
            </a>
          ))}
          <a className="col-span-2" href={`mailto:${restaurant.email}`}>
            {restaurant.email}
          </a>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label htmlFor="news">Newsletter</label>
          <input
            id="news"
            type="email"
            required
            placeholder="Your email"
            className="field border-cream/40"
          />
          <button className="btn mt-3">Subscribe</button>
          <p role="status" className="mt-2 text-sm">
            {done && "Demo only: connect an email service to save sign-ups."}
          </p>
        </form>
      </div>
    </footer>
  );
}
