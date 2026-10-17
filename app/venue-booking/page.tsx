import { ArrowRight, ClipboardList, Flower2, Mail } from "lucide-react";
import Image from "next/image";
import { Frangipani } from "@/components/Botanical";
import type { Metadata } from "next";
import EmailCTA from "@/components/EmailCTA";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import Steps from "@/components/Steps";
import { Photo, Section, SectionHead, Stats } from "@/components/ui";
import { img, mailto } from "@/lib/content";

export const metadata: Metadata = {
  title: "Venue Booking",
  description: "Book Sava Eco Retreat for your retreat, teacher training or special event in Bali. Up to 30 guests.",
  alternates: { canonical: "/venue-booking" },
};

const STEPS = [
  { icon: Mail, title: "Enquire", text: "Email us your dates, group size and the kind of retreat you lead." },
  { icon: ClipboardList, title: "Plan together", text: "A dedicated contact shapes rooms, meal plans and activities with you." },
  { icon: Flower2, title: "Arrive & host", text: "We handle transfers and details, so you can focus on your students." },
];

const INCLUDED = [
  {
    title: "Stay & meals",
    image: img("reservation/20230604-101037.jpg", "Villa bedroom with garden view"),
    items: [
      "Villas with rice field view or garden-view lodges",
      "3 or 4-course breakfast, lunch & dinner",
      "Plant-based, vegetarian & dietary options",
      "Plant-based desserts & home-made cookies",
      "Coffee & tea station, jamu, snacks & fruit",
    ],
  },
  {
    title: "Wellness & ceremony",
    image: img("venue/20230620-092533-0.jpg", "Massage in the garden spa room"),
    items: [
      "Welcome herbal tea for every guest",
      "Flower mandala for opening or closing",
      "Balinese, aromatherapy & hot stone massage",
      "Body scrub with massage",
      "Jeep tour to three waterfalls & coffee field",
    ],
  },
  {
    title: "Support & extras",
    image: img("tours/20230626-092944.jpg", "Guests on an open-jeep tour"),
    items: [
      "Airport transfers & pick-ups",
      "Extra workshops & activities arranged",
      "A dedicated contact before & during",
      "Free listing on our website & Instagram",
      "Organising support from the Sava team",
    ],
  },
];

const VENUE_HIGHLIGHTS = ["Bamboo yoga shala", "Spa & massage room", "Infinity pool", "Organic restaurant"];

const GALLERY = [
  img("venue/img-20230628-wa0007.jpg", "Yoga class in the bamboo shala"),
  img("venue/20230621-173619-0.jpg", "Bamboo yoga shala interior"),
  img("venue/img-20230624-wa0016.jpg", "Candle-lit meditation"),
  img("venue/1891867978.jpg", "Meditation training in the shala"),
  img("venue/20230528-113712.jpg", "Waterfall near Sava"),
  img("venue/img-20230628-wa0004.jpg", "Retreat group celebrating"),
  img("venue/20230620-092533-0.jpg", "Massage in the spa room"),
  img("venue/20230615-164154.jpg", "Tropical garden and villa roof"),
  img("venue/20230711-164657.jpg", "Swimming pool"),
  img("venue/20230725-150640.jpg", "Smoothie bowl"),
  img("venue/20230809-121852.jpg", "Rice fields by the villas"),
  img("venue/inshot_20240102_083744638_312.jpg", "Yoga pose in the shala"),
];

export default function VenueBooking() {
  return (
    <>
      <PageHero
        image={img("venue/1035861268.jpg", "Aerial view of Sava between forest and rice fields")}
        title="Book the Venue for Retreats, Trainings & Events"
        script="for up to 30 guests"
      >
        <a href={mailto("Venue booking")} className="btn">
          Check Availability <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="both">
        <SectionHead
          align="center"
          title="How It Works"
          lead="Three simple steps from first email to opening circle."
        />
        <Steps steps={STEPS} />
      </Section>

      <Section tone="mist" deco="right">
        <SectionHead title="Included on Request & Complimentary" lead="Everything below can be arranged for your group. Terms & conditions apply." />
        <div className="grid gap-(--space-gap) md:grid-cols-3">
          {INCLUDED.map(({ title, image, items }) => (
            <article key={title} className="card reveal flex flex-col">
              <Photo image={image} ratio="16 / 10" zoom sizes="(min-width: 768px) 24rem, 100vw" />
              <div className="relative flex-1 p-[clamp(1.5rem,3vw,2.25rem)] pt-10">
                <Frangipani className="sway absolute -top-7 left-[clamp(1.5rem,3vw,2.25rem)] size-14 drop-shadow-md" />
                <h3 className="subtitle">{title}</h3>
                <ul className="mt-5 border-t border-rule">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-rule py-3 leading-snug">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section deco="left">
        <div className="grid items-center gap-(--space-head) lg:grid-cols-2 lg:gap-(--space-cols)">
          {/* Video beside two stacked photos, all one height */}
          <div className="relative grid grid-cols-[1fr_1fr] gap-(--space-gap)">
            <video
              src="/videos/venue.mp4"
              poster="/images/venue/inshot_20240102_083744638_312.jpg"
              controls
              playsInline
              preload="none"
              className="aspect-[9/16] w-full bg-night object-cover"
            />
            <div className="grid grid-rows-2 gap-(--space-gap)">
              {/* Not in the gallery below, so nothing repeats on this page */}
              {[
                img("retreats/180319-bali-ymi-12-2-2.jpg", "Retreat participants in the bamboo shala"),
                img("home/img-20230619-180930-805.jpg", "Gamelan musicians on the terrace"),
              ].map((p) => (
                <div key={p.src} className="relative overflow-hidden bg-sand">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 17rem, 45vw" className="object-cover" />
                </div>
              ))}
            </div>
            <Frangipani className="sway absolute -top-7 -left-6 w-16 drop-shadow-md md:w-20" />
          </div>
          <div className="reveal">
            <h2 className="title">A Venue Made for Practice</h2>
            <p className="lead mt-6 max-w-xl">
              A bamboo yoga shala, a quiet garden and rooms for up to 30 guests, far from Bali&apos;s busy south.
            </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {VENUE_HIGHLIGHTS.map((t) => (
              <li key={t} className="flex items-start gap-3 leading-snug text-ink">
                <Frangipani className="mt-0.5 size-5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>

            <div className="mt-10">
              <Stats
                items={[
                  ["30", "Guests"],
                  ["15", "Rooms"],
                  ["1", "Yoga shala"],
                  ["3–4", "Course meals"],
                ]}
              />
            </div>
            <div className="mt-10">
              <a href={mailto("Venue booking")} className="btn">
                Check Availability <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist" deco="right">
        <SectionHead title="Activities & Workshops On-site" lead="Yoga, meditation, spa, waterfalls and more, all within the retreat." />
        <Gallery images={GALLERY} />
      </Section>

      <EmailCTA
        image={img("retreats/1555846938.jpg", "Bamboo yoga shala in the garden")}
        title="Host Your Next Retreat at Sava"
        subject="Venue booking"
      />
    </>
  );
}
