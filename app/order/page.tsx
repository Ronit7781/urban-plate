import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { photos } from "@/data/gallery";
import { MenuBrowser } from "@/components/Ordering";
import { OrderForm } from "@/components/Forms";
export const metadata: Metadata = {
  title: "Order Online",
  description: "Choose your dishes, then send the order on WhatsApp.",
};
export default function Page() {
  return (
    <>
      <PageHero
        title="Order online"
        text="Choose your dishes, then send the order on WhatsApp."
        src={photos.table}
      />
      <MenuBrowser />
      <OrderForm />
    </>
  );
}
