import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { photos } from "@/data/gallery";
import Link from "next/link";
import { Split } from "@/components/Motion";
export const metadata: Metadata = {
  title: "About",
  description: "Our kitchen, our values and the people behind them.",
};
export default function Page() {
  return (
    <>
      <PageHero
        title="Food with a story"
        text="Our kitchen, our values and the people behind them."
        src={photos.room}
      />
      <div className="py-12">
        <Split
          title="Our story"
          text="The Urban Plate began with a simple idea: a city restaurant that feels like a long lunch at home."
          src={photos.table}
        />
        <Split
          flip
          title="Mission and values"
          text="Buy honestly, waste little, welcome everyone and pay attention to the small things."
          src={photos.plate}
        />
        <Split
          title="Meet Chef Aarav"
          text="Chef Aarav leads the kitchen with a love of live fire and a strict eye on seasoning."
          src={photos.chef}
        />
        <Split
          flip
          title="Ingredients first"
          text="Doughs rest for two days, sauces start from whole tomatoes and herbs are picked each morning."
          src={photos.prep}
        />
      </div>
      <section className="bg-olive text-cream">
        <dl className="sec grid gap-8 text-center md:grid-cols-3">
          {[
            ["2019", "Doors opened"],
            ["48", "Hour dough"],
            ["12", "Dishes on the menu"],
          ].map(([n, l]) => (
            <div key={l}>
              <dt className="font-serif text-6xl">{n}</dt>
              <dd>{l}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="py-16 text-center">
        <Link href="/menu" className="btn">
          Explore the menu
        </Link>
      </div>
    </>
  );
}
