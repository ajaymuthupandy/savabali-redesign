import { ArrowRight, Coffee, Salad, Soup } from "lucide-react";
import type { Metadata } from "next";
import EmailCTA from "@/components/EmailCTA";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { IconCards, Section, SectionHead, Split, Stats } from "@/components/ui";
import { img } from "@/lib/content";

export const metadata: Metadata = {
  title: "Food",
  description: "Healthy, home-grown organic food at Sava Eco Retreat. Vegan and vegetarian friendly restaurant open daily.",
  alternates: { canonical: "/food" },
};

const MENU_URL = "https://drive.google.com/drive/folders/1kdDRrlloDq-rJb1Vmu3CAAqAjiMeZJ3s?usp=drive_link";

const MEALS = [
  { icon: Coffee, title: "Breakfast", text: "Smoothie bowls, pancakes, fresh fruit and home-made cookies with coffee or tea." },
  { icon: Salad, title: "Lunch", text: "Falafel, hummus, garden salads and noodle bowls, light and colourful." },
  { icon: Soup, title: "Dinner", text: "Eastern and Western dishes rich in spices, with plant-based desserts." },
];

const DISHES: [string, string][] = [
  ["20230709-131632.jpg", "Falafel platter with fresh salad"],
  ["inshot-20230816-144904073.jpg", "Dragon fruit smoothie bowl"],
  ["20230710-103427.jpg", "Vegetable fritters with dip"],
  ["20230714-115000.jpg", "Colourful plant-based plate"],
  ["20230731-105444.jpg", "Berry tartlets"],
  ["20230803-112239.jpg", "Layered dessert glasses"],
  ["20230818-122326.jpg", "Noodle bowl with tofu"],
  ["20230819-142815.jpg", "Savory pancake"],
  ["20230830-155424.jpg", "Pumpkin salad with almonds"],
  ["20230902-113044.jpg", "Chocolate almond cookies"],
  ["20230903-120935.jpg", "Hummus with pesto swirl"],
  ["20230903-141254.jpg", "Garden salad"],
  ["20230905-110150.jpg", "Coconut energy balls"],
  ["20230916-143600.jpg", "Waffles with ice cream"],
  ["20230711-091017.jpg", "Jar of home-made cookies"],
];

export default function Food() {
  return (
    <>
      <PageHero
        image={img("food/39870248.jpg", "A spread of fresh dishes from the Sava kitchen")}
        title="Nourishment that Excites Your Taste Buds"
        script="vegan & vegetarian friendly"
      >
        <a href={MENU_URL} target="_blank" rel="noopener" className="btn">
          View Food Menu <ArrowRight className="size-4" aria-hidden />
        </a>
      </PageHero>

      <Section deco="right">
        <Split
          image={img("food/20230714-115000.jpg", "Plant-based lunch plate in the garden")}
          inset={img("food/20230731-105444.jpg", "Berry tartlets")}
        >
          <h2 className="title">Natural and Healthy Options</h2>
          <p className="lead mt-6">
            Home-grown organic ingredients and a chef with over 20 years of experience. Eastern and Western dishes,
            rich in spices, served in a garden with a mountain breeze.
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
            <a href={MENU_URL} target="_blank" rel="noopener" className="link">
              View the food menu <ArrowRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </Split>
      </Section>

      <Section tone="mist" deco="left">
        <SectionHead
          align="center"
          title="Three Meals, Fresh from the Garden"
          lead="Cooked to order with vegan and vegetarian options at every meal."
        />
        <IconCards items={MEALS} cols={3} />
      </Section>

      <Section deco="right">
        <SectionHead title="From Our Kitchen" lead="Breakfast, lunch and dinner, every day. Vegan and vegetarian options at every meal." />
        <Gallery images={DISHES.map(([file, alt]) => img(`food/${file}`, alt))} limit={10} />
      </Section>

      <EmailCTA
        tone="mist"
        image={img("reservation/20230628-141112.jpg", "")}
        title="Join Us for Breakfast, Lunch or Dinner"
        subject="Restaurant"
      />
    </>
  );
}
