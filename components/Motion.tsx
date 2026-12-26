"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
export const Motion = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
export const Reveal = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    {children}
  </motion.div>
);
export function PageHero({
  title,
  text,
  src,
}: {
  title: string;
  text: string;
  src: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  return (
    <section
      ref={ref}
      className="relative flex min-h-[60svh] items-end overflow-hidden bg-ink text-cream"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4 }}
      >
        <Image
          src={src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
      </motion.div>
      <div className="wrap relative w-full py-14">
        <h1 className="max-w-3xl text-5xl md:text-7xl">
          {title.split(" ").map((w, i) => (
            <motion.span
              key={i}
              className="mr-[.25em] inline-block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <p className="mt-4 max-w-xl text-lg">{text}</p>
      </div>
    </section>
  );
}
export const Split = ({
  title,
  text,
  src,
  flip,
}: {
  title: string;
  text: string;
  src: string;
  flip?: boolean;
}) => (
  <Reveal className="wrap grid items-center gap-10 py-12 md:grid-cols-2">
    <div
      className={`group relative aspect-[4/5] overflow-hidden ${flip ? "md:order-2" : ""}`}
    >
      <Image
        src={src}
        alt={title}
        fill
        sizes="(min-width:768px) 50vw, 100vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
    </div>
    <div>
      <h2 className="h2">{title}</h2>
      <p className="mt-5 max-w-md text-lg leading-relaxed">{text}</p>
    </div>
  </Reveal>
);
