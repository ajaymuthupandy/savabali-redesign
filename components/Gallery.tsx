"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/content";

type Props = {
  images: Img[];
  /** Show only the first N tiles, with a "+X" tile that opens the lightbox */
  limit?: number;
};

/**
 * Justified photo rows: every tile grows in proportion to its aspect ratio,
 * so each row is filled edge to edge with no holes. Opens a keyboard-friendly lightbox.
 */
export default function Gallery({ images, limit }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const shown = limit ? images.slice(0, limit) : images;
  const hidden = images.length - shown.length;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : images[index];

  return (
    <>
      <ul className="flex flex-wrap justify-center gap-(--space-gap) [--row:10rem] sm:[--row:13rem] lg:[--row:16rem]">
        {shown.map((image, i) => {
          const isMore = hidden > 0 && i === shown.length - 1;
          const ratio = image.width / image.height;
          return (
            <li
              key={image.src}
              className="relative h-(--row) overflow-hidden"
              // Capped at 2x natural width, so a lone tile on the last row can't stretch across the whole row
              style={{
                flexGrow: ratio * 100,
                flexBasis: `calc(var(--row) * ${ratio.toFixed(3)})`,
                maxWidth: `calc(var(--row) * ${(ratio * 2).toFixed(3)})`,
              }}
            >
              <button
                type="button"
                onClick={() => open(i)}
                className="group absolute inset-0 cursor-zoom-in"
                aria-label={isMore ? `View all ${images.length} photos` : `Enlarge photo ${i + 1}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 60vw"
                  className="object-cover transition-transform duration-[1.2s] ease-(--ease-out) group-hover:scale-[1.04]"
                />
                {isMore && (
                  <span className="absolute inset-0 grid place-items-center bg-night/60 font-heading text-3xl text-white">
                    +{hidden + 1}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-black/60"
      >
        {current && (
          <div className="relative grid h-full place-items-center p-4 md:p-12">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              quality={90}
              sizes="90vw"
              className="max-h-[86dvh] w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="absolute top-3 right-3 grid size-11 place-items-center text-white/80 transition-colors hover:text-white"
            >
              <X className="size-7" strokeWidth={1.5} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-1 grid size-12 -translate-y-1/2 place-items-center text-white/80 transition-colors hover:text-white md:left-4"
            >
              <ChevronLeft className="size-9" strokeWidth={1.25} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-1 grid size-12 -translate-y-1/2 place-items-center text-white/80 transition-colors hover:text-white md:right-4"
            >
              <ChevronRight className="size-9" strokeWidth={1.25} aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
