"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { type Img, mailto } from "@/lib/content";

type Props = {
  name: string;
  detail: string;
  view: string;
  beds: string;
  price: string;
  images: Img[];
};

/** Room: photo carousel, short description, key facts and price. */
export default function RoomCard({ name, detail, view, beds, price, images }: Props) {
  const [i, setI] = useState(0);
  const step = (d: number) => setI((v) => (v + d + images.length) % images.length);

  return (
    <article className="card reveal flex flex-col">
      <div className="group relative aspect-[3/2] overflow-hidden bg-sand">
        {images.map((im, k) => (
          <Image
            key={im.src}
            src={im.src}
            alt={im.alt}
            fill
            quality={85}
            sizes="(min-width: 1024px) 36rem, 100vw"
            className={`object-cover transition-opacity duration-700 ease-(--ease-out) ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute right-4 bottom-4 flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => step(d)}
              aria-label={`${d < 0 ? "Previous" : "Next"} ${name} photo`}
              className="grid size-10 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-white"
            >
              {d < 0 ? <ArrowLeft className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-[clamp(1.25rem,2.5vw,2rem)]">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="subtitle">{name}</h3>
          <p className="nums sm:text-right">
            <span className="font-heading text-xl text-ink">{price}</span>
            <span className="meta ml-2">/ night</span>
          </p>
        </div>
        <p className="mt-3 max-w-md">{detail}</p>
        <dl className="mt-5 grid grid-cols-3 border-y border-rule text-center">
          {[
            ["View", view],
            ["Beds", beds],
            ["Breakfast", "For 2"],
          ].map(([k, v], n) => (
            <div key={k} className={`flex flex-col-reverse justify-end px-1 py-4 ${n ? "border-l border-rule" : ""}`}>
              <dt className="meta mt-1">{k}</dt>
              <dd className="font-heading text-[0.9375rem] leading-tight text-ink sm:text-base">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6">
          <a href={mailto(`${name} reservation`)} className="link">
            Reserve {name} <ArrowRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
