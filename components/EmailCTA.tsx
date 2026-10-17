import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Frangipani, Frond, Ornament } from "@/components/Botanical";
import { EMAIL, type Img, mailto } from "@/lib/content";

type Props = {
  image: Img;
  title: string;
  subject?: string;
  /** Alternate with the section above, so two equal paddings never merge into one big gap */
  tone?: "white" | "mist";
};

/** Contained photo panel that closes a page with the booking email. */
export default function EmailCTA({ image, title, subject, tone = "white" }: Props) {
  return (
    <section data-tone={tone} className={`py-(--space-section) ${tone === "mist" ? "paper bg-mist" : ""}`}>
      <div className="wrap">
        <div className="relative isolate overflow-hidden px-6 py-[clamp(3rem,6vw,5rem)] text-center text-white">
          <Image src={image.src} alt="" fill quality={85} sizes="(min-width: 1216px) 72rem, 100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-night/55" />
          <div aria-hidden className="pointer-events-none absolute inset-3 -z-10 border border-white/25 md:inset-5" />
          <Frond className="pointer-events-none absolute -bottom-20 -left-16 -z-10 w-64 rotate-[25deg] text-white/15" />
          <Frond className="pointer-events-none absolute -top-20 -right-16 -z-10 w-64 rotate-[205deg] text-white/15" />
          <Frangipani className="sway absolute top-8 left-8 hidden w-16 drop-shadow-lg md:block" />
          <h2 className="title reveal on-photo mx-auto max-w-2xl text-white">{title}</h2>
          <Ornament invert className="mt-6 justify-center" />
          <div className="mt-8 flex flex-col items-center gap-4">
            <a href={mailto(subject)} className="btn">
              Email Us <ArrowRight className="size-4" aria-hidden />
            </a>
            <span className="font-button text-sm tracking-wide text-white/85">{EMAIL}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
