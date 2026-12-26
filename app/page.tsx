import Image from "next/image";
import Link from "next/link";
import { Leaf, Flame, Clock } from "lucide-react";
import { PageHero, Reveal, Split } from "@/components/Motion";
import { FoodCard } from "@/components/Ordering";
import { Testimonials, Map } from "@/components/Widgets";
import { menu } from "@/data/menu";
import { photos, gallery } from "@/data/gallery";
import { restaurant } from "@/config/restaurant";
const why = [
  [Leaf, "Seasonal produce", "The menu follows what is good at the market."],
  [Flame, "Cooked over fire", "Charcoal and wood give our grills their depth."],
  [Clock, "Made to order", "Nothing waits under a lamp."],
] as const;
export default function Home() {
  return (
    <>
      <div className="relative">
        <PageHero
          title="Where Every Bite Tells a Story."
          text={restaurant.tagline}
          src={photos.hero}
        />
        <div className="bg-ink pb-10">
          <div className="wrap flex flex-wrap gap-3">
            <Link href="/menu" className="btn">
              Explore Menu
            </Link>
            <Link href="/order" className="btn !bg-cream !text-ink">
              Order Now
            </Link>
          </div>
        </div>
      </div>
      <section className="sec">
        <h2 className="h2 mb-10">Signature dishes</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {["salmon", "marg", "burger"].map((id) => (
            <FoodCard key={id} dish={menu.find((d) => d.id === id)!} />
          ))}
        </div>
      </section>
      <Split
        title="A neighbourhood table"
        text="We cook familiar food with unhurried care: slow doughs, live fire and produce bought that morning. Come for coffee and stay for dinner."
        src={photos.room}
      />
      <section className="mt-12 bg-clay text-white">
        <Reveal className="sec">
          <h2 className="h2">The winter table</h2>
          <p className="my-5 max-w-lg text-lg">
            Smoked wings, herb butter salmon and warm chocolate cake, on the
            menu this season.
          </p>
          <Link href="/menu" className="btn !bg-ink">
            See the season’s menu
          </Link>
        </Reveal>
      </section>
      <section className="sec">
        <h2 className="h2 mb-10">Why choose us</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {why.map(([Icon, t, p]) => (
            <Reveal key={t}>
              <Icon className="text-olive" size={32} />
              <h3 className="mt-3 text-2xl">{t}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <Testimonials />
      <section className="sec">
        <h2 className="h2 mb-8">From our table</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {gallery.slice(0, 4).map((g) => (
            <Link
              key={g.src}
              href="/gallery"
              className="group relative aspect-square overflow-hidden"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width:768px) 25vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap grid gap-8 pb-20 md:grid-cols-2">
        <div>
          <h2 className="h2">Find us</h2>
          <p className="my-4 text-lg">{restaurant.address}</p>
          {restaurant.hours.map((h) => (
            <p key={h}>{h}</p>
          ))}
        </div>
        <Map />
      </section>
      <section className="bg-olive text-center text-cream">
        <Reveal className="sec">
          <h2 className="h2 mb-6">Your Table Is Waiting.</h2>
          <Link href="/contact" className="btn">
            Ask about a table
          </Link>
        </Reveal>
      </section>
    </>
  );
}
