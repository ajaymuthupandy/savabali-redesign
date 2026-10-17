import { ArrowRight, BedDouble, Coffee, Flower2, HeartHandshake, Plane, Salad } from "lucide-react";
import type { Metadata } from "next";
import { Frangipani } from "@/components/Botanical";
import EmailCTA from "@/components/EmailCTA";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { IconCards, Section, SectionHead, Split } from "@/components/ui";
import { img, mailto } from "@/lib/content";

export const metadata: Metadata = {
  title: "Retreats",
  description: "Lead your retreat with ease at Sava Eco Retreat, Bali: meal plans, accommodation, yoga shala and full support.",
  alternates: { canonical: "/retreats" },
};

const SUPPORT = [
  { icon: Salad, title: "Custom meal plans", text: "Vegan & vegetarian, built around your programme" },
  { icon: Coffee, title: "Fresh all day", text: "Salads, fruit, coffee & tea" },
  { icon: BedDouble, title: "Pleasant rooms", text: "Villas & lodges with private terraces" },
  { icon: Flower2, title: "Yoga shala", text: "Clean, cozy and open to the garden" },
  { icon: Plane, title: "Transfers", text: "Airport pick-ups & activity bookings" },
  { icon: HeartHandshake, title: "Full support", text: "Before and during your retreat" },
];

const EASE = ["Custom vegan & vegetarian meal plans", "Rooms for up to 30 guests", "Airport transfers arranged", "A dedicated contact"];

const CALENDAR = ["Current dates & open spots", "List your own retreat with us", "Free listing on our website & Instagram"];

// None of these repeat the photos used higher up this page
const MOMENTS = [
  img("venue/img-20230624-wa0016.jpg", "Candle-lit meditation"),
  img("home/img-20230619-180930-805.jpg", "Gamelan musicians on the terrace"),
  img("tours/20230626-100020.jpg", "Guests at a jungle waterfall"),
  img("venue/20230620-092533-0.jpg", "Massage in the garden spa room"),
  img("venue/inshot_20240102_083744638_312.jpg", "Yoga pose in the shala"),
  img("tours/20230626-092944.jpg", "Guests on an open-jeep tour"),
  img("home/img-20230530-223120-463.jpg", "Evening at Sava"),
];

export default function Retreats() {
  return (
    <>
      <PageHero
        image={img("venue/1891867978.jpg", "Teacher training session in the bamboo shala")}
        title="Picturesque Venue & Full Support"
        script="for retreat leaders"
      >
        <a href={mailto("Retreat enquiry")} className="btn">
          Plan Your Retreat <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="right">
        <Split
          image={img("retreats/180319-bali-ymi-12-2-2.jpg", "Retreat participants in the bamboo shala")}
          inset={img("venue/img-20230628-wa0007.jpg", "Yoga class in the bamboo shala")}
        >
          <h2 className="title">Lead Your Retreats with Ease</h2>
          <p className="lead mt-6">
            We take care of meals, rooms and logistics, so you can host your guests and students with ease.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {EASE.map((t) => (
              <li key={t} className="flex items-start gap-3 leading-snug text-ink">
                <Frangipani className="mt-0.5 size-5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>

          <figure className="card mt-10 border-l-4 border-teal p-6">
            <blockquote className="subtitle text-ink italic">
              “Such an easy, smooth retreat organising experience.”
            </blockquote>
            <figcaption className="meta mt-3">Flo · Acro Retreat, August 2023</figcaption>
          </figure>
        </Split>
      </Section>

      <Section tone="mist" deco="left">
        <SectionHead
          align="center"
          title="What We Take Care Of"
          lead="Great meal plans, pleasant rooms and convenience in every way."
        />
        <IconCards items={SUPPORT} cols={3} />
      </Section>

      <Section deco="right">
        <Split
          reverse
          image={img("venue/20230621-173619-0.jpg", "Inside the bamboo yoga shala")}
          inset={img("venue/img-20230628-wa0004.jpg", "Happy retreat group")}
        >
          <h2 className="title">Upcoming Retreats</h2>
          <p className="lead mt-6">Ask us for the current retreat calendar and open spots, or to list your own retreat with us.</p>
          <ul className="mt-8 grid gap-3 ">
            {CALENDAR.map((t) => (
              <li key={t} className="flex items-start gap-3 leading-snug text-ink">
                <Frangipani className="mt-0.5 size-5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <a href={mailto("Upcoming retreats")} className="btn">
              Ask for Dates <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
        </Split>
      </Section>

      <Section tone="mist" deco="left">
        <SectionHead title="Moments from Our Retreats" lead="Practice, celebration and quiet evenings in the garden." />
        <Gallery images={MOMENTS} />
      </Section>

      <EmailCTA
        image={img("retreats/1555846938.jpg", "")}
        title="Create a Memorable Retreat Worth Repeating"
        subject="Retreat enquiry"
      />
    </>
  );
}
