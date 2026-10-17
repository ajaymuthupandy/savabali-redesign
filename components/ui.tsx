import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { Deco, type DecoSide, Frangipani, Ornament } from "@/components/Botanical";
import type { Img } from "@/lib/content";

/* ------------------------------------------------------------------ */
/* Section: the only vertical rhythm on the site                      */
/* ------------------------------------------------------------------ */

/* "white" lets the page's paper texture show through */
const TONES = {
  white: "",
  mist: "paper bg-mist",
  sand: "paper bg-sand",
  night: "bg-night text-white/80",
};

type SectionProps = {
  tone?: keyof typeof TONES;
  /** Garden ornaments in the section's corners */
  deco?: DecoSide;
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Section({ tone = "white", deco, children, className = "", id }: SectionProps) {
  return (
    <section id={id} data-tone={tone} className={`relative isolate py-(--space-section) ${TONES[tone]} ${className}`}>
      {deco && <Deco side={deco} invert={tone === "night"} />}
      <div className="wrap">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHead: title + one-line lead (+ optional action)             */
/* ------------------------------------------------------------------ */

type HeadProps = {
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "split" | "center";
  invert?: boolean;
};

export function SectionHead({ title, lead, action, align = "split", invert }: HeadProps) {
  const titleCls = `title ${invert ? "text-white" : ""}`;
  if (align === "center") {
    return (
      <header className="mx-auto mb-(--space-head) max-w-2xl text-center">
        <h2 className={titleCls}>{title}</h2>
        <Ornament invert={invert} className="mt-5 justify-center" />
        {lead && <p className="lead mt-5">{lead}</p>}
        {action && <div className="mt-6">{action}</div>}
      </header>
    );
  }
  return (
    <header className="mb-(--space-head) grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-(--space-cols)">
      <div>
        <h2 className={titleCls}>{title}</h2>
      </div>
      {(lead || action) && (
        <div className="flex flex-col items-start gap-5 lg:pb-1.5">
          {lead && <p className="lead max-w-lg border-l-2 border-gold/40 pl-5">{lead}</p>}
          {action}
        </div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Photo: fixed-ratio image frame                                     */
/* ------------------------------------------------------------------ */

type PhotoProps = {
  image: Img;
  ratio?: string;
  sizes: string;
  className?: string;
  zoom?: boolean;
  preload?: boolean;
  position?: string;
  children?: ReactNode;
};

export function Photo({ image, ratio = "4 / 5", sizes, className = "", zoom, preload, position, children }: PhotoProps) {
  return (
    <div className={`group relative overflow-hidden bg-sand ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        quality={85}
        preload={preload}
        sizes={sizes}
        style={position ? { objectPosition: position } : undefined}
        className={`object-cover ${zoom ? "transition-transform duration-[1.2s] ease-(--ease-out) group-hover:scale-[1.04]" : ""}`}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Split: text beside a photo, aligned to the container               */
/* ------------------------------------------------------------------ */

type SplitProps = {
  image: Img;
  /** Smaller photo overlapping the main one, so the image column reads as a collage */
  inset?: Img;
  ratio?: string;
  reverse?: boolean;
  children: ReactNode;
  aside?: ReactNode;
};

export function Split({ image, inset, ratio, reverse, children, aside }: SplitProps) {
  const pad = inset ? (reverse ? "pb-[16%] pl-[14%]" : "pr-[14%] pb-[16%]") : "";
  return (
    <div className="grid items-center gap-(--space-head) lg:grid-cols-2 lg:gap-(--space-cols)">
      <div className={`relative ${reverse ? "lg:order-2" : ""} ${pad}`}>
        <Photo image={image} ratio={ratio ?? (inset ? "1 / 1.08" : "4 / 5")} sizes="(min-width: 1024px) 34rem, 90vw" />
        {inset && (
          <>
            <div className={`frame absolute bottom-0 w-[46%] ${reverse ? "left-0" : "right-0"}`}>
              <Photo image={inset} ratio="1 / 1" sizes="(min-width: 1024px) 17rem, 45vw" />
            </div>
            <Frangipani className={`sway absolute -top-7 w-16 drop-shadow-md md:w-20 ${reverse ? "-right-5" : "-left-6"}`} />
          </>
        )}
        {aside}
      </div>
      <div className="reveal">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FeatureList: icon + title + one-liner, separated by hairlines      */
/* ------------------------------------------------------------------ */

type Feature = { icon: LucideIcon; title: string; text?: string };

export function FeatureList({ items, cols = 2, invert }: { items: Feature[]; cols?: 2 | 3; invert?: boolean }) {
  return (
    <ul
      className={`grid gap-x-(--space-gap) sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""} ${
        invert ? "border-white/15" : "border-rule"
      } border-t`}
    >
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className={`flex gap-4 border-b py-5 ${invert ? "border-white/15" : "border-rule"}`}>
          <span className={`grid size-10 shrink-0 place-items-center rounded-full ${invert ? "bg-white/10" : "bg-teal/10"}`}>
            <Icon className={`size-5 ${invert ? "text-teal-pale" : "text-teal"}`} strokeWidth={1.5} aria-hidden />
          </span>
          <span>
            <span className={`block font-heading text-[1.125rem] leading-snug ${invert ? "text-white" : "text-ink"}`}>{title}</span>
            {text && <span className="mt-1 block text-[0.975rem] leading-snug">{text}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Stat: number + label                                               */
/* ------------------------------------------------------------------ */

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className={`grid border-y border-rule py-6 ${items.length === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
      {items.map(([value, label], i) => (
        // justify-end = top in a reversed column, so every number sits on one line however long its label
        <div key={label} className={`flex flex-col-reverse justify-end px-1 text-center ${i ? "border-l border-rule" : ""}`}>
          <dt className="meta mt-2 leading-snug">{label}</dt>
          <dd className="font-heading text-[clamp(1.75rem,3vw,2.25rem)] leading-none text-teal-dark">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* IconCards: icon + title + text on paper cards                      */
/* ------------------------------------------------------------------ */

const CARD_COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

export function IconCards({ items, cols = 3 }: { items: Feature[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid gap-(--space-gap) ${CARD_COLS[cols]}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="card reveal group relative overflow-hidden p-[clamp(1.5rem,2.5vw,2rem)]">
          <Frangipani
            variant="line"
            className="absolute -top-5 -right-5 w-24 text-gold/25 transition-transform duration-700 ease-(--ease-out) group-hover:rotate-45"
          />
          <span className="grid size-12 place-items-center rounded-full bg-teal/10">
            <Icon className="size-6 text-teal" strokeWidth={1.5} aria-hidden />
          </span>
          <h3 className="mt-5 text-[1.3rem] leading-snug">{title}</h3>
          {text && <p className="mt-2 leading-relaxed">{text}</p>}
        </li>
      ))}
    </ul>
  );
}
