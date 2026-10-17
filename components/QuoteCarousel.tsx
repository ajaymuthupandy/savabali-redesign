"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Frangipani, Frond, Leaf } from "@/components/Botanical";
import { TESTIMONIALS } from "@/lib/content";

/** One guest quote at a time on the dark band, auto-advancing. */
export default function QuoteCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  // Announce quote changes to screen readers only once the visitor drives the carousel
  const [live, setLive] = useState(false);
  const go = (k: number) => {
    setLive(true);
    setI((k + n) % n);
  };
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <section
      className="relative isolate overflow-hidden bg-night py-(--space-section) text-center text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <Frond className="pointer-events-none absolute -top-12 -left-24 -z-10 w-80 -rotate-[30deg] text-white/[0.07]" />
      <Leaf className="pointer-events-none absolute -right-8 -bottom-10 -z-10 w-44 rotate-[35deg] text-white/[0.07]" />
      <Frangipani className="sway absolute top-12 right-[12%] hidden w-14 opacity-90 lg:block" />
      <div className="wrap max-w-4xl">
        <h2 className="script text-4xl text-teal-pale md:text-5xl">What our guests say</h2>
        <span aria-hidden className="script mt-2 block text-7xl leading-none text-teal-pale/70 md:text-8xl">
          &ldquo;
        </span>
        {/* Every quote sits in the same grid cell, so the band is exactly as tall as the
            longest one: no reserved empty space, and no jump when the quote changes */}
        <div className="grid" aria-live={live ? "polite" : "off"}>
          {TESTIMONIALS.map((q, k) => (
            <figure
              key={k}
              aria-hidden={k !== i}
              className={`col-start-1 row-start-1 transition-opacity duration-700 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <blockquote className="mx-auto max-w-3xl text-[clamp(1.5rem,2.8vw,2.25rem)] leading-snug text-white italic">{q.quote}</blockquote>
              <figcaption className="meta mt-6 text-white/75">
                <span className="text-teal-pale">{q.name}</span> &nbsp;·&nbsp; {q.from}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(i - 1)}
            aria-label="Previous review"
            className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:border-white hover:bg-white hover:text-night"
          >
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(i + 1)}
            aria-label="Next review"
            className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:border-white hover:bg-white hover:text-night"
          >
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
