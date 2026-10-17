import { ArrowRight, BedDouble, CalendarCheck, Clock, Plane, Sparkles, UtensilsCrossed, Wallet } from "lucide-react";
import { Frangipani } from "@/components/Botanical";
import type { Metadata } from "next";
import EmailCTA from "@/components/EmailCTA";
import PageHero from "@/components/PageHero";
import { IconCards, Photo, Section, SectionHead } from "@/components/ui";
import { PACKAGES, img, mailto } from "@/lib/content";

export const metadata: Metadata = {
  title: "Special Packages",
  description: "All-inclusive Bali holiday packages at Sava Eco Retreat: Cultural Heritage, Mountain Explorer, Unwind & Rejuvenate.",
  alternates: { canonical: "/special-packages" },
};

const INCLUDED = [
  { icon: BedDouble, title: "Accommodation", text: "Balinese villa or teak wood lodge" },
  { icon: UtensilsCrossed, title: "Daily meals", text: "Breakfast, 3-course lunch & dinner" },
  { icon: Sparkles, title: "Spa", text: "Aromatherapy, hot stone & more" },
  { icon: Plane, title: "Airport transfers", text: "Pick-up & drop-off included" },
];

const TERMS = [
  { icon: CalendarCheck, title: "Valid", text: "Ask us for current dates & availability" },
  { icon: Wallet, title: "Deposit", text: "50% to book, non-refundable and non-changeable" },
  { icon: Clock, title: "Balance", text: "Due one week before arrival · not combinable with other offers" },
];

export default function SpecialPackages() {
  return (
    <>
      <PageHero
        image={img("packages/1280509663.jpg", "Twin waterfalls in the Bali jungle")}
        title="All-Inclusive Special Packages"
        script="we organise, you relax"
      >
        <a href={mailto("Custom package")} className="btn">
          Ask for a Custom Package <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="both">
        <SectionHead
          title="Our Packages"
          lead="Accommodation, daily meals, spa and airport transfers are included in every package."
        />
        <ul className="grid gap-x-(--space-gap) gap-y-(--space-head) md:grid-cols-3">
          {PACKAGES.map((p) => (
            <li key={p.name} className="card reveal flex flex-col">
              <Photo image={p.image} ratio="4 / 3" zoom sizes="(min-width: 768px) 24rem, 100vw">
                <p className="meta absolute top-4 left-4 bg-paper/95 px-3 py-1.5 text-teal-dark">{p.stay}</p>
              </Photo>
              <div className="relative flex flex-1 flex-col p-[clamp(1.25rem,2.5vw,1.75rem)] pt-9">
              <Frangipani className="sway absolute -top-7 right-6 size-14 drop-shadow-md" />
              <h2 className="subtitle">{p.name}</h2>
              <ul className="mt-5 flex-1 border-t border-rule">
                {p.items.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-rule py-2.5 text-[0.975rem] leading-snug">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-end justify-between gap-4">
                <p className="leading-tight">
                  <span className="meta block">From</span>
                  <span className="nums mt-1 block font-heading text-[1.75rem] text-ink">{p.price}</span>
                  <span className="mt-1 block text-sm">{p.extra}</span>
                </p>
                <a href={mailto(`${p.name} package`)} className="btn shrink-0 px-6">
                  Enquire
                </a>
              </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" deco="left">
        <SectionHead
          align="center"
          title="Included in Every Package"
          lead="Relax from arrival to departure, we organise the rest."
        />
        <IconCards items={INCLUDED} cols={4} />
        <h3 className="subtitle mt-(--space-section) mb-(--space-head) text-center">Booking Terms</h3>
        <IconCards items={TERMS} cols={3} />
      </Section>

      <EmailCTA image={img("tours/315606245.jpg", "")} title="A Memorable Holiday with Your Loved Ones" subject="Special packages" />
    </>
  );
}
