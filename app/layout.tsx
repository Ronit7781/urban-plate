import "./globals.css";
import type { Metadata } from "next";
import { CartProvider } from "@/lib/cart";
import { Navbar, Footer } from "@/components/Chrome";
import { CartDrawer } from "@/components/Ordering";
import { Motion } from "@/components/Motion";
import { restaurant } from "@/config/restaurant";
export const metadata: Metadata = {
  title: {
    default: `${restaurant.name} | ${restaurant.tagline}`,
    template: `%s | ${restaurant.name}`,
  },
  description:
    "Seasonal restaurant and cafe in New Delhi. Dine in, or order delivery and pickup on WhatsApp.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Manrope:wght@400;600;700&display=swap"
        />
      </head>
      <body>
        <Motion>
          <CartProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </Motion>
      </body>
    </html>
  );
}
