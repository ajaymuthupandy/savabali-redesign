import dims from "./image-dims.json";

export const EMAIL = "savaecoretreat@gmail.com";
export const INSTAGRAM = "https://instagram.com/savaecoretreat";
export const ADDRESS = "Desa Sanda, Pupuan, Tabanan Regency, Bali";
export const MAP_URL = "https://maps.google.com/?q=Sava+Eco+Retreat+Sanda+Pupuan+Tabanan+Bali";

export const mailto = (subject = "Enquiry") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Sava Eco Retreat – ${subject}`)}`;

export const NAV = [
  { href: "/", label: "About Us" },
  { href: "/venue-booking", label: "Venue Booking" },
  { href: "/retreats", label: "Retreats" },
  { href: "/special-packages", label: "Special Packages" },
  { href: "/food", label: "Food" },
  { href: "/sightseeing-tours", label: "Sightseeing Tours" },
  { href: "/reservation", label: "Reservation" },
] as const;

export type Img = { src: string; width: number; height: number; alt: string };

/** Look up an image in public/images with its intrinsic size. */
export function img(path: string, alt = ""): Img {
  const src = `/images/${path}`;
  const size = (dims as Record<string, number[]>)[src];
  if (!size) throw new Error(`Unknown image: ${src}`);
  return { src, width: size[0], height: size[1], alt };
}

export const LOGO = img("shared/logo-light.png", "Sava Eco Retreat");

export const TESTIMONIALS = [
  {
    quote:
      "If I've given 10 out of 10 properties, this property has raised my rating to 12. The most beautiful garden in Bali I have seen.",
    name: "Thomas",
    from: "Czech Republic · March 2023",
  },
  {
    quote:
      "From swimming with dolphins to waterfalls to delicious food, it really has all been spectacular!",
    name: "Hayley & Bjorn",
    from: "UK & Netherlands · June 2023",
  },
  {
    quote:
      "I felt like I was among friends, not just a guest. I cannot more highly recommend Sava for a holiday or to host a retreat.",
    name: "Samantha",
    from: "Australia · June 2023",
  },
  {
    quote:
      "Completely perfect and our favourite spot in Bali! One tranquil haven. We will definitely be returning.",
    name: "Knikie",
    from: "UK · July 2023",
  },
  {
    quote:
      "Among the rice fields and garden, rooms extremely well kept, food is delish. Everything is 5/5. A hidden gem.",
    name: "Sari",
    from: "Indonesia · July 2023",
  },
  {
    quote:
      "Such an easy, smooth retreat organising experience. The best venue and management we could've wished for!",
    name: "Flo",
    from: "Acro Retreat · August 2023",
  },
];

export const ROOMS = [
  {
    name: "Sava Villa",
    detail: "Classic Balinese villa with authentic Indonesian furniture and a private terrace.",
    view: "Rice fields",
    price: "IDR 1.580.000",
    beds: "Twin / double",
    images: [
      img("reservation/20230330-183646.jpg", "Sava Villa living area with rice field view"),
      img("reservation/20230123-104450.jpg", "Villa window seats facing the rice fields"),
      img("reservation/villa-terrace.jpg", "Villa terrace"),
      img("reservation/1-1-2022-9-13-08-am.jpg", "Villa in the garden"),
    ],
  },
  {
    name: "Sava Lodge",
    detail: "Javanese teak wood lodge with a private terrace over the garden.",
    view: "Garden",
    price: "IDR 1.260.000",
    beds: "Twin / double",
    images: [
      img("reservation/20230604-100614.jpg", "Teak wood interior of a Sava Lodge"),
      img("reservation/20230604-100712.jpg", "Lodge terrace looking over the garden"),
      img("reservation/20230716-093644.jpg", "Row of teak lodges along the garden path"),
      img("reservation/lodge-interior-2.jpg", "Lodge twin beds"),
    ],
  },
];

export const PACKAGES = [
  {
    name: "Cultural Heritage",
    stay: "3 days · 2 nights",
    price: "USD 510",
    extra: "+ USD 205 second guest",
    image: img("packages/munduk.jpg", "Bali rice terraces"),
    items: [
      "Daily breakfast, 3-course lunch & dinner",
      "One 90-min spa: aromatherapy or hot stone",
      "Traditional rice paddy planting",
      "Canang Sari crafting (Balinese offering)",
      "Open-jeep tour: coffee & arenga sugar, waterfall or rice field trek",
      "Workshop: Kombucha, Jamu or Fruit Wine",
      "Airport pick-up & drop-off",
    ],
  },
  {
    name: "Mountain Explorer",
    stay: "4 days · 3 nights",
    price: "USD 680",
    extra: "+ USD 256 second guest",
    image: img("tours/batukaru-tours.jpg", "Mount Batukaru above the rice terraces"),
    items: [
      "Daily breakfast, 3-course lunch & dinner",
      "Two 90-min spa sessions",
      "Batukaru mountain hike",
      "Waterfall visit",
      "Rice field trekking",
      "Airport pick-up & drop-off",
    ],
  },
  {
    name: "Unwind & Rejuvenate",
    stay: "5 days · 4 nights",
    price: "USD 905",
    extra: "+ USD 295 second guest",
    image: img("packages/meditation-mountain.jpg", "Meditation silhouette at sunset"),
    items: [
      "Daily breakfast, 3-course lunch & dinner",
      "Two 90-min spa sessions",
      "Two 90-min yoga & meditation sessions",
      "Workshop: Kombucha, Jamu or Fruit Wine",
      "North Bali tour: Twin Lakes, Banyumala, Ulun Danu",
      "Rice paddy planting & Canang Sari crafting",
      "Airport pick-up & drop-off",
    ],
  },
];
