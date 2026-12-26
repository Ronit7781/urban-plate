"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { gallery } from "@/data/gallery";
import { mapSrc } from "@/config/restaurant";
export function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  return (
    <section className="bg-olive text-cream">
      <div className="sec max-w-3xl text-center">
        <h2 className="sr-only">Guest reviews</h2>
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
          >
            <blockquote className="font-serif text-3xl md:text-5xl">
              “{testimonials[i].quote}”
            </blockquote>
            <figcaption className="mt-5">{testimonials[i].name}</figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-6 flex justify-center gap-6">
          <button
            aria-label="Previous review"
            className="p-3"
            onClick={() => setI((i + n - 1) % n)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next review"
            className="p-3"
            onClick={() => setI((i + 1) % n)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
export function GalleryGrid() {
  const [i, setI] = useState<number | null>(null);
  const n = gallery.length;
  const go = (by: number) => setI((v) => (v === null ? v : (v + by + n) % n));
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });
  return (
    <>
      <div className="wrap columns-1 gap-4 py-14 sm:columns-2 lg:columns-3">
        {gallery.map((g, x) => (
          <motion.button
            key={g.src}
            onClick={() => setI(x)}
            aria-label={`Enlarge: ${g.alt}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`group relative mb-4 block w-full overflow-hidden ${x % 3 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {i !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={gallery[i].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink p-4 text-cream"
          >
            <div className="relative h-[75svh] w-full">
              <Image
                src={gallery[i].src}
                alt={gallery[i].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="my-3">{gallery[i].alt}</p>
            <div className="flex gap-8">
              <button
                aria-label="Previous image"
                className="p-3"
                onClick={() => go(-1)}
              >
                <ChevronLeft />
              </button>
              <button
                autoFocus
                aria-label="Close"
                className="p-3"
                onClick={() => setI(null)}
              >
                <X />
              </button>
              <button
                aria-label="Next image"
                className="p-3"
                onClick={() => go(1)}
              >
                <ChevronRight />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export const Map = () => (
  <iframe
    title="Restaurant location"
    src={mapSrc}
    loading="lazy"
    className="h-96 w-full border-0"
  />
);
