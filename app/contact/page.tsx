import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { photos } from "@/data/gallery";
import { ContactForm } from "@/components/Forms";
import { Map } from "@/components/Widgets";
import { restaurant } from "@/config/restaurant";
import { waLink } from "@/lib/whatsapp";
export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, bookings and private dinners.",
};
export default function Page() {
  return (
    <>
      <PageHero
        title="Come say hello"
        text="Questions, bookings and private dinners."
        src={photos.bar}
      />
      <section className="sec grid gap-12 md:grid-cols-2">
        <ContactForm />
        <div className="space-y-3">
          <p>{restaurant.address}</p>
          <p>
            <a href={`tel:${restaurant.phone.replace(/ /g, "")}`}>
              {restaurant.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
          </p>
          {restaurant.hours.map((h) => (
            <p key={h}>{h}</p>
          ))}
          <a
            className="btn"
            target="_blank"
            rel="noreferrer"
            href={waLink(restaurant.whatsapp, "Hello, I have a question.")}
          >
            Chat on WhatsApp
          </a>
          <p className="flex gap-4">
            {Object.entries(restaurant.social).map(([n, u]) => (
              <a key={n} href={u} target="_blank" rel="noreferrer">
                {n}
              </a>
            ))}
          </p>
          <Map />
        </div>
      </section>
      <section className="wrap max-w-3xl pb-20">
        <h2 className="h2 mb-6">Common questions</h2>
        {[
          [
            "Do you have vegetarian food?",
            "Yes. Vegetarian dishes are labelled on the menu.",
          ],
          [
            "How do I pay for an online order?",
            "We confirm the order and payment with you on WhatsApp.",
          ],
          [
            "Can I book a table?",
            "Send us a message with your date, time and party size.",
          ],
        ].map(([q, a]) => (
          <details key={q} className="border-b border-ink/20 py-4">
            <summary className="cursor-pointer font-serif text-xl">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
