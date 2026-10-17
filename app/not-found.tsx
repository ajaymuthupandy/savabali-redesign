import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NAV, img } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found" };

const PHOTO = img("tours/20230310-080157.jpg", "Rice terraces under a blue sky");

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden text-white">
      <Image src={PHOTO.src} alt="" fill preload sizes="100vw" quality={85} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/70 to-night/30" />
      <div className="wrap py-(--space-section)">
        <h1 className="display max-w-2xl text-white">This path wandered off into the rice fields</h1>
        <p className="mt-4 max-w-xl text-lg text-white/80">
          The page you were looking for has moved or never existed. One of these will get you back on the trail.
        </p>
        <ul className="mt-8 grid max-w-2xl gap-x-8 sm:grid-cols-2">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-center justify-between border-b border-white/20 py-3 font-heading text-lg text-white transition-colors hover:border-teal-pale hover:text-teal-pale"
              >
                {item.href === "/" ? "Home" : item.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
