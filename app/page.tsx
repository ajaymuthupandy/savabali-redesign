import { ArrowRight, Flower2, Leaf, Mountain, Shirt, Sparkles, TreePalm, Waves, Wifi } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Frangipani, Ornament } from "@/components/Botanical";
import HeroSlider from "@/components/HeroSlider";
import InstagramIcon from "@/components/InstagramIcon";
import QuoteCarousel from "@/components/QuoteCarousel";
import RoomCard from "@/components/RoomCard";
import { FeatureList, Section, SectionHead, Split, Stats } from "@/components/ui";
import { ADDRESS, EMAIL, INSTAGRAM, ROOMS, img, mailto } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Opens on the bright daylight aerial; the darker garden shot follows
const SLIDES = [
  img("venue/1035861268.jpg", "Aerial view of Sava between forest and rice fields"),
  img("home/1033674655.jpg", "Bamboo pavilion in Sava's tropical garden"),
  img("reservation/1-1-2022-9-13-08-am.jpg", "Villa among flowers under a blue sky"),
  img("home/1545063097.jpg", "Infinity pool reflecting the palms"),
];

const EXPERIENCES = [
  { label: "Yoga & Meditation", image: img("venue/img-20230628-wa0007.jpg", "Yoga class in the bamboo shala") },
  { label: "Yoga Teacher Training", image: img("venue/1891867978.jpg", "Teacher training session in the shala") },
  { label: "Detox & Weight Loss", image: img("food/inshot-20230816-144904073.jpg", "Dragon fruit smoothie bowl") },
  { label: "Spa & Ayurvedic Treatment", image: img("venue/20230620-092533-0.jpg", "Massage in the garden spa room") },
  { label: "Rice Field & Forest Trekking", image: img("tours/20230310-080157.jpg", "Rice terraces under a blue sky") },
  { label: "Organic Farming & Workshops", image: img("food/20230803-112239.jpg", "Home-made desserts from organic produce") },
  { label: "Family, Couple & Corporate", image: img("venue/img-20230628-wa0004.jpg", "Happy retreat group") },
];

const HIGHLIGHTS = ["Rice field & forest views", "Bamboo yoga shala", "Organic garden-to-table food", "Quiet, far from the crowds"];

const MOMENTS = [
  img("home/20230523-103911.jpg", "Flowers in the Sava garden"),
  img("tours/img-20230310-202440-500.jpg", "Rice field below Mount Batukaru"),
  img("venue/img-20230624-wa0016.jpg", "Candle-lit meditation"),
  img("home/img-20230619-180930-805.jpg", "Gamelan musicians on the terrace"),
  img("reservation/20230411-182530.jpg", "Sunset over the palms"),
  img("home/img-20230530-223120-463.jpg", "Evening at Sava"),
];

const FACILITIES = [
  { icon: Flower2, title: "Bamboo yoga shala", text: "Picturesque, open to the garden" },
  { icon: Waves, title: "Infinity pool", text: "Overlooking the rice fields" },
  { icon: Leaf, title: "Restaurant", text: "Vegan & vegetarian friendly" },
  { icon: Sparkles, title: "Spa", text: "Traditional, aromatic & hot stone" },
  { icon: Mountain, title: "Guided trekking", text: "Treks & sightseeing tours" },
  { icon: TreePalm, title: "Tropical garden", text: "Fireflies at the window" },
  { icon: Wifi, title: "Internet & Smart TV", text: "Stay connected" },
  { icon: Shirt, title: "Laundry service", text: "Fresh linen & clothes" },
];

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Sava Eco Retreat",
  description: "Hill-top retreat venue, hotel & restaurant on Mount Batukaru, Bali.",
  url: "https://www.savabali.com",
  email: EMAIL,
  image: "https://www.savabali.com/images/venue/1035861268.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Desa Sanda",
    addressLocality: "Pupuan",
    addressRegion: "Tabanan, Bali",
    addressCountry: "ID",
  },
  sameAs: [INSTAGRAM],
  amenityFeature: FACILITIES.map((f) => ({ "@type": "LocationFeatureSpecification", name: f.title, value: true })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />

      <HeroSlider slides={SLIDES}>
        <h1 className="display text-white">Creating Memorable Retreats Worth Repeating</h1>
        <p className="script mt-3 text-4xl text-white/90 md:text-5xl">Venue, Hotel & Restaurant</p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
          <Link href="/venue-booking" className="btn">
            Book the Venue <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/reservation" className="btn btn-outline">
            Rooms & Rates
          </Link>
        </div>
      </HeroSlider>

      {/* Intro */}
      <Section deco="right">
        <Split
          image={img("home/1545063097.jpg", "Infinity pool reflecting the palms at dusk")}
          inset={img("reservation/20230620-121502.jpg", "Lily pond by the open-air restaurant")}
        >
          <h2 className="title">Capturing the Essence of a Retreat</h2>
          <p className="lead mt-6">
            A hill-top garden on Mount Batukaru with infinity views of rice fields and endless forest. Remote,
            quiet and made for focused training and deeper practice.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((t) => (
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
                ["7", "Villas"],
                ["8", "Lodges"],
                ["1", "Yoga shala"],
              ]}
            />
          </div>
          <div className="mt-10">
            <Link href="/venue-booking" className="link">
              Book the venue <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </Split>
      </Section>

      {/* Experiences: one tall feature + six tiles, one gap everywhere */}
      <Section tone="mist" deco="left">
        <SectionHead
          title="Our Assistance Goes Above and Beyond"
          lead="Everything your retreat needs, arranged by our team from first enquiry to farewell."
          action={
            <Link href="/retreats" className="link">
              For retreat leaders <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          }
        />
        <ul className="grid grid-cols-2 gap-(--space-gap) lg:grid-cols-4 lg:grid-rows-2">
          {EXPERIENCES.map(({ label, image }, i) => (
            <li
              key={label}
              className={`reveal group relative overflow-hidden bg-night ${
                i === 0 ? "col-span-2 aspect-[4/3] lg:col-span-1 lg:row-span-2 lg:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={85}
                sizes={i === 0 ? "(min-width: 1024px) 18rem, 100vw" : "(min-width: 1024px) 18rem, 50vw"}
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-out) group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_28_25/0.85),rgb(20_28_25/0.1)_60%)]" />
              <h3 className="on-photo absolute inset-x-0 bottom-0 p-4 text-[1.0625rem] leading-snug text-white md:p-5 md:text-xl">
                {label}
              </h3>
            </li>
          ))}
        </ul>
      </Section>

      {/* Facilities */}
      <Section deco="left">
        <Split
          reverse
          image={img("home/20230710-121826.jpg", "Pool and sun loungers in the tropical garden")}
          inset={img("venue/20230621-173619-0.jpg", "Inside the bamboo yoga shala")}
        >
          <h2 className="title">Facilities</h2>
          <p className="lead mt-6 mb-10">Up to 30 guests across 7 villas and 8 lodges, in one quiet hill-top garden.</p>
          <FeatureList items={FACILITIES} />
        </Split>
      </Section>

      {/* Rooms */}
      <Section tone="mist" deco="right">
        <SectionHead
          title="Balinese Villas & Teak Wood Lodges"
          lead="Authentic Indonesian furniture and a private terrace in every room."
          action={
            <Link href="/reservation" className="link">
              All photos & rates <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          }
        />
        <div className="grid gap-x-(--space-gap) gap-y-(--space-head) md:grid-cols-2">
          {ROOMS.map((r) => (
            <RoomCard key={r.name} {...r} />
          ))}
        </div>
      </Section>

      {/* Food */}
      <Section deco="left">
        <Split
          image={img("food/20230830-155424.jpg", "Pumpkin and lentil salad with almonds")}
          inset={img("reservation/img-20230817-145253-260.jpg", "Guests at breakfast in the open-air restaurant")}
        >
          <h2 className="title">Sweet & Savory Nourishment</h2>
          <p className="lead mt-6">
            Home-grown organic fruit, herbs and vegetables, cooked fresh for breakfast, lunch and dinner every day.
          </p>
          <div className="mt-10">
            <Stats
              items={[
                ["20+", "Years chef experience"],
                ["100%", "Home-grown produce"],
                ["3", "Meals daily"],
              ]}
            />
          </div>
          <div className="mt-10">
            <Link href="/food" className="link">
              Discover the food <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </Split>
      </Section>

      <QuoteCarousel />

      {/* Moments: edge-to-edge photo strip with an Instagram badge */}
      <section aria-labelledby="moments" className="relative">
        <ul className="grid grid-cols-3 md:grid-cols-6">
          {MOMENTS.map((m) => (
            <li key={m.src} className="group relative aspect-square overflow-hidden bg-sand">
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes="(min-width: 768px) 17vw, 33vw"
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-out) group-hover:scale-[1.06]"
              />
            </li>
          ))}
        </ul>
        {/* Phones: badge sits below the strip so it doesn't hide the photos; larger screens: centred over it */}
        <div className="relative -mt-8 flex justify-center md:pointer-events-none md:absolute md:inset-0 md:mt-0 md:grid md:place-items-center">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener"
            className="card pointer-events-auto flex flex-col items-center gap-1 px-7 py-5 text-center transition-transform duration-300 hover:-translate-y-1 md:px-10 md:py-7"
          >
            <Frangipani className="sway size-9" />
            <h2 id="moments" className="script text-3xl md:text-4xl">
              moments at Sava
            </h2>
            <span className="meta inline-flex items-center gap-2 text-ink">
              <InstagramIcon className="size-4" /> @savaecoretreat
            </span>
          </a>
        </div>
      </section>

      {/* Location */}
      <Section deco="right">
        <div className="grid items-center gap-(--space-head) lg:grid-cols-2 lg:gap-(--space-cols)">
          <div className="relative">
            <iframe
              title="Map to Sava Eco Retreat"
              src="https://maps.google.com/maps?q=Sava%20Eco%20Retreat%2C%20Sanda%2C%20Pupuan%2C%20Tabanan%2C%20Bali&z=11&output=embed"
              loading="lazy"
              className="frame aspect-[16/10] w-full bg-sand grayscale-[25%] lg:aspect-auto lg:h-[20rem]"
            />
          </div>
          <div className="reveal">
            <h2 className="title">Find Us in Sanda Village</h2>
            <Ornament className="mt-4" />
            <p className="lead mt-3">{ADDRESS}</p>
            <ul className="mt-4 border-t border-rule">
              {[
                ["15 min", "Three secret waterfalls"],
                ["20 min", "Mount Batukaru trail"],
                ["90 min", "Ulun Danu Beratan Temple"],
              ].map(([t, p]) => (
                <li key={p} className="flex items-baseline justify-between gap-4 border-b border-rule py-2">
                  <span className="flex items-center gap-3 text-ink">
                    <Frangipani variant="line" className="size-4 shrink-0 text-gold" />
                    {p}
                  </span>
                  <span className="nums meta">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <a href={mailto("Reservation")} className="btn">
                Email Us <ArrowRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
