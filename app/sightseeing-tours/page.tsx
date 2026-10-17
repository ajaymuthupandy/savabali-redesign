import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Frangipani } from "@/components/Botanical";
import EmailCTA from "@/components/EmailCTA";
import PageHero from "@/components/PageHero";
import { Photo, Section, SectionHead } from "@/components/ui";
import { img, mailto } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sightseeing Tours",
  description: "Tours from Sava Eco Retreat: Ulun Danu Beratan Temple, secret waterfalls, Mount Batukaru hike and coffee fields.",
  alternates: { canonical: "/sightseeing-tours" },
};

const TOURS = [
  {
    name: "Ulun Danu Beratan Temple",
    time: "90 min · 40 km",
    text: "Bali's iconic lake temple in Bedugul, with a stunning drive through the north.",
    image: img("tours/beratan-temple.jpg", "Ulun Danu Beratan temple on the lake"),
  },
  {
    name: "Waterfalls",
    time: "15 min",
    text: "Three secret waterfalls in one place. Banyumala & Banyu Wana Amertha 80 min away.",
    image: img("tours/20230626-100020.jpg", "Guests at a jungle waterfall"),
  },
  {
    name: "Mount Batukaru",
    time: "20 min · ~8 hr hike",
    text: "A quiet, non-touristy trail to the summit. Nature at its best.",
    image: img("tours/batukaru-tours.jpg", "Mount Batukaru above rice terraces"),
  },
  {
    name: "Coffee Field",
    time: "Central Bali",
    text: "Visit a large Balinese coffee producer and see beans roasted traditionally, by hand.",
    image: img("tours/coffee-plantation.jpg", "Hands holding freshly picked coffee cherries"),
  },
];

const DRIVES = [
  ["Three secret waterfalls", "15 min"],
  ["Mount Batukaru trailhead", "20 min"],
  ["Banyumala Twin Waterfalls", "80 min"],
  ["Ulun Danu Beratan Temple", "90 min"],
];

export default function SightseeingTours() {
  return (
    <>
      <PageHero
        image={img("tours/315606245.jpg", "Misty Bali mountains at sunrise")}
        title="Explore Bali's Untouched Natural Beauty"
        script="the adventure begins"
      >
        <a href={mailto("Book a tour")} className="btn">
          Book a Tour <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="both">
        <SectionHead title="Day Trips from Sava" lead="Temples, waterfalls, mountains and coffee fields, guided by our team." />
        <ul className="grid gap-(--space-gap) sm:grid-cols-2 lg:grid-cols-4">
          {TOURS.map((t) => (
            <li key={t.name} className="card reveal flex flex-col">
              <Photo image={t.image} ratio="4 / 3" zoom sizes="(min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw">
                <p className="meta absolute top-4 left-4 bg-paper/95 px-3 py-1.5 text-teal-dark">{t.time}</p>
              </Photo>
              <div className="relative flex flex-1 flex-col p-6 pt-8">
                <Frangipani className="sway absolute -top-6 right-5 size-12 drop-shadow-md" />
                <h2 className="subtitle">{t.name}</h2>
                <p className="mt-3 flex-1 leading-relaxed">{t.text}</p>
                <div className="mt-5">
                  <a href={mailto(`Tour: ${t.name}`)} className="link">
                    Enquire <ArrowRight className="size-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" deco="right">
        <div className="grid items-center gap-(--space-head) lg:grid-cols-2 lg:gap-(--space-cols)">
          <div>
            <h2 className="title">Drive Times from Sava</h2>
            <p className="lead mt-6 max-w-md">Central Bali&apos;s mountains, lakes and waterfalls are right on our doorstep.</p>
            <div className="relative mt-8 pr-[10%]">
              <Photo
                image={img("tours/munduk-waterfall.jpg", "Waterfall in the jungle near Munduk")}
                ratio="16 / 10"
                className="frame"
                sizes="(min-width: 1024px) 32rem, 90vw"
              />
              <Frangipani className="sway absolute -top-6 right-[6%] w-16 drop-shadow-md" />
            </div>
          </div>
          <ul className="card border-t-4 border-teal px-[clamp(1.25rem,3vw,2.5rem)] py-4">
            {DRIVES.map(([place, time]) => (
              <li key={place} className="flex items-center justify-between gap-6 border-b border-rule py-5 last:border-b-0">
                <span className="flex items-center gap-4">
                  <Frangipani variant="line" className="size-6 shrink-0 text-gold" />
                  <span className="subtitle">{place}</span>
                </span>
                <span className="nums meta shrink-0 rounded-full bg-teal/10 px-3 py-1.5 text-teal-dark">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <EmailCTA image={img("tours/20230626-092944.jpg", "")} title="Book a Tour, the Adventure Begins" subject="Sightseeing tour" />
    </>
  );
}
