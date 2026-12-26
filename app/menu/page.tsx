import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { photos } from "@/data/gallery";
import { MenuBrowser } from "@/components/Ordering";
export const metadata: Metadata = {
  title: "Menu",
  description: "Starters to sweet things, cooked to order.",
};
export default function Page() {
  return (
    <>
      <PageHero
        title="The menu"
        text="Starters to sweet things, cooked to order."
        src={photos.plate}
      />
      <MenuBrowser />
    </>
  );
}
