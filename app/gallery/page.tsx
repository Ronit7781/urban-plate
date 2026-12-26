import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { photos } from "@/data/gallery";
import { GalleryGrid } from "@/components/Widgets";
export const metadata: Metadata = {
  title: "Gallery",
  description: "The food, the room and the people.",
};
export default function Page() {
  return (
    <>
      <PageHero
        title="Inside The Urban Plate"
        text="The food, the room and the people."
        src={photos.guests}
      />
      <GalleryGrid />
    </>
  );
}
