"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { menu, type Dish } from "@/data/menu";
import { totals, type Qty } from "./totals";
type Cart = {
  qty: Qty;
  change: (id: string, by: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
} & ReturnType<typeof totals<Dish>>;
const Ctx = createContext<Cart | null>(null);
export const useCart = () => useContext(Ctx)!;
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQty] = useState<Qty>({});
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setQty(JSON.parse(localStorage.getItem("cart") || "{}"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("cart", JSON.stringify(qty));
      } catch {}
  }, [qty, ready]);
  const change = (id: string, by: number) =>
    setQty((q) => {
      const n = Math.max(0, (q[id] || 0) + by);
      const next = { ...q, [id]: n };
      if (!n) delete next[id];
      return next;
    });
  return (
    <Ctx.Provider
      value={{
        qty,
        change,
        clear: () => setQty({}),
        open,
        setOpen,
        ...totals(qty, menu),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
