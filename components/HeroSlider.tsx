"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { Frangipani, Frond } from "@/components/Botanical";
import type { Img } from "@/lib/content";

type Props = {
  slides: Img[];
  children: ReactNode;
  interval?: number;
};

/** Full-screen crossfading photo hero. */
export default function HeroSlider({ slides, children, interval = 6500 }: Props) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [slides.length, interval]);

  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-end overflow-hidden bg-night text-white">
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-20 transition-opacity duration-[1600ms] ease-(--ease-out) ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            preload={i === 0}
            quality={85}
            sizes="100vw"
            className={`object-cover ${i === active ? "kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_28_25/0.8),rgb(20_28_25/0.15)_55%,rgb(20_28_25/0.05)),linear-gradient(to_right,rgb(20_28_25/0.45),transparent_65%)]" />
      <Frond className="pointer-events-none absolute -top-16 -right-24 -z-10 hidden w-96 rotate-[200deg] text-white/15 md:block" />
      <Frangipani className="sway pointer-events-none absolute top-12 right-[8%] -z-10 hidden w-20 opacity-90 drop-shadow-lg md:block" />

      <div className="wrap pt-32 pb-(--space-section)">
        <div className="on-photo max-w-3xl">{children}</div>
      </div>
    </section>
  );
}
