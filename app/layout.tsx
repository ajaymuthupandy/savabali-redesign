import type { Metadata, Viewport } from "next";
import { Mate_SC, Montserrat, Raleway, Tangerine } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBookBar from "@/components/MobileBookBar";
import "./globals.css";

const mateSC = Mate_SC({ variable: "--font-mate-sc", weight: "400", subsets: ["latin"] });
// Gentium Basic (the original body font) is no longer in next/font's catalogue, so it is self-hosted
const gentium = localFont({
  variable: "--font-gentium",
  src: [
    { path: "./fonts/gentium-basic-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/gentium-basic-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/gentium-basic-700.woff2", weight: "700", style: "normal" },
  ],
});
const tangerine = Tangerine({ variable: "--font-tangerine", weight: ["400", "700"], subsets: ["latin"] });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.savabali.com"),
  title: {
    default: "Sava Eco Retreat | Hill-top retreat venue for yoga, meditation & wellness",
    template: "%s | Sava Eco Retreat Bali",
  },
  description:
    "Hill-top retreat venue, hotel & restaurant on Mount Batukaru, Bali. Rice field views, bamboo yoga shala, organic food. Up to 30 guests.",
  icons: { icon: "/images/shared/logo.png" },
  openGraph: {
    type: "website",
    siteName: "Sava Eco Retreat",
    locale: "en_US",
    images: [{ url: "/images/venue/1035861268.jpg", alt: "Sava Eco Retreat between forest and rice fields" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#42514c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${mateSC.variable} ${gentium.variable} ${tangerine.variable} ${montserrat.variable} ${raleway.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="btn skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
          {children}
        </main>
        <Footer />
        <MobileBookBar />
      </body>
    </html>
  );
}
