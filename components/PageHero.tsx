import Image from "next/image";
import type { ReactNode } from "react";
import { Frangipani, Frond } from "@/components/Botanical";
import type { Img } from "@/lib/content";

type Props = {
  image: Img;
  title: ReactNode;
  script?: string;
  children?: ReactNode;
  position?: string;
};

/** Inner-page banner: full-bleed photo, title and Tangerine tagline bottom-left. */
export default function PageHero({ image, title, script, children, position = "center" }: Props) {
  return (
    <section className="relative isolate flex min-h-[max(30rem,68svh)] items-end overflow-hidden bg-night text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        quality={85}
        sizes="100vw"
        className="kenburns -z-10 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_28_25/0.8),rgb(20_28_25/0.15)_55%,rgb(20_28_25/0.05)),linear-gradient(to_right,rgb(20_28_25/0.45),transparent_65%)]" />
      <Frond className="pointer-events-none absolute -top-16 -right-24 -z-10 hidden w-96 rotate-[200deg] text-white/15 md:block" />
      <Frangipani className="sway pointer-events-none absolute top-14 right-[8%] -z-10 hidden w-16 opacity-90 drop-shadow-lg md:block" />
      <div className="wrap pt-28 pb-(--space-section)">
        <div className="on-photo max-w-3xl">
          <h1 className="display text-white">{title}</h1>
          {script && <p className="script mt-3 text-4xl text-white/90 md:text-5xl">{script}</p>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>}
        </div>
      </div>
    </section>
  );
}
