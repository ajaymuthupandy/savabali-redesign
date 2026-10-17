import { ArrowRight, BadgePercent, Coffee, Receipt, TreePalm } from "lucide-react";
import type { Metadata } from "next";
import EmailCTA from "@/components/EmailCTA";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import RoomCard from "@/components/RoomCard";
import { FeatureList, Section, SectionHead, Split } from "@/components/ui";
import { ROOMS, img, mailto } from "@/lib/content";

export const metadata: Metadata = {
  title: "Reservation",
  description: "Book Sava Villa or Sava Lodge directly and enjoy 10% off spa. Breakfast for two included.",
  alternates: { canonical: "/reservation" },
};

const PERKS = [
  { icon: BadgePercent, title: "10% off spa", text: "When you book directly with us" },
  { icon: Coffee, title: "Breakfast for two", text: "Included every morning" },
  { icon: Receipt, title: "No surprises", text: "12% tax & 10% service included" },
  { icon: TreePalm, title: "Private terrace", text: "With every villa & lodge" },
];

const PHOTOS: [string, string][] = [
  ["1-1-2022-9-13-08-am.jpg", "Villa with garden and sky"],
  ["20230123-104450.jpg", "Villa window seats facing the rice fields"],
  ["villa-terrace.jpg", "Villa terrace"],
  ["20230604-100712.jpg", "Lodge terrace and garden"],
  ["20230411-170828.jpg", "Infinity pool"],
  ["20230513-180043.jpg", "Villa living room"],
  ["20230604-100937.jpg", "Villa twin beds"],
  ["20230604-101037.jpg", "Villa bedroom"],
  ["lodge-interior-1.jpg", "Lodge interior"],
  ["lodge-interior-2.jpg", "Lodge twin beds"],
  ["20230523-175538.jpg", "Teak lodges among flowers"],
  ["20230716-093644.jpg", "Row of lodges"],
  ["20230620-121502.jpg", "Lily pond by the restaurant"],
  ["1712232562.jpg", "Garden path over the lily pond"],
  ["20230621-172929.jpg", "Garden and lodges"],
  ["20230621-173357.jpg", "Garden view over the valley"],
  ["20230411-182530.jpg", "Sunset over the palms"],
  ["20230423-083631.jpg", "Rice terraces and mountain"],
  ["20230427-085849.jpg", "Pool and palm trees"],
  ["villa-bathroom-1.jpg", "Villa bathroom"],
  ["20230507-135155.jpg", "Garden shower"],
  ["20230604-101121.jpg", "Corner window seats"],
  ["img-20230621-075033-620.jpg", "Massage in the villa"],
  ["img-20230817-145253-260.jpg", "Lunch in the restaurant"],
  ["20230628-141112.jpg", "Guests dining"],
  ["20230614-100154.jpg", "Garden path to a villa"],
  ["villa-from-the-field.jpg", "Villa seen from the rice field"],
];

export default function Reservation() {
  return (
    <>
      <PageHero
        image={img("reservation/1712232562.jpg", "Garden walkway over the lily pond")}
        position="center 65%"
        title="Book Directly with Us and Save 10% on Spa"
        script="best rate, direct"
      >
        <a href={mailto("Reservation")} className="btn">
          Reserve Now <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="both">
        <SectionHead title="Our Rooms" lead="Regular season daily rate. 12% tax and 10% service charge included." />
        <div className="grid gap-x-(--space-gap) gap-y-(--space-head) md:grid-cols-2">
          {ROOMS.map((r) => (
            <RoomCard key={r.name} {...r} />
          ))}
        </div>
      </Section>

      <Section tone="mist" deco="left">
        <Split
          reverse
          image={img("reservation/villa-terrace.jpg", "Villa terrace overlooking the garden")}
          inset={img("reservation/20230604-100712.jpg", "Lodge terrace and garden")}
        >
          <h2 className="title">Why Book Direct</h2>
          <p className="lead mt-6 mb-10">Reserve straight with the Sava team for the best rate and a little extra.</p>
          <FeatureList items={PERKS} />
        </Split>
      </Section>

      <Section deco="right">
        <SectionHead title="Inside Sava" lead="Villas, lodges, garden and pool." />
        <Gallery images={PHOTOS.map(([file, alt]) => img(`reservation/${file}`, alt))} limit={12} />
      </Section>

      <EmailCTA
        tone="mist"
        image={img("reservation/20230423-083631.jpg", "")}
        title="Ready to Stay at Sava?"
        subject="Reservation"
      />
    </>
  );
}
