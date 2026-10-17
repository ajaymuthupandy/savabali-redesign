"use client";

import { Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mailto } from "@/lib/content";

/* The main action for each page; anything not listed points to rooms */
const ACTIONS: Record<string, { label: string; href: string; subject: string }> = {
  "/venue-booking": { label: "Check Availability", href: mailto("Venue booking"), subject: "Venue booking" },
  "/retreats": { label: "Plan Your Retreat", href: mailto("Retreat enquiry"), subject: "Retreat enquiry" },
  "/special-packages": { label: "Enquire About Packages", href: mailto("Special packages"), subject: "Special packages" },
  "/sightseeing-tours": { label: "Book a Tour", href: mailto("Book a tour"), subject: "Book a tour" },
  "/reservation": { label: "Reserve Now", href: mailto("Reservation"), subject: "Reservation" },
};
const ROOMS = { label: "Rooms & Rates", href: "/reservation", subject: "Enquiry" };

/** Thumb-reach booking bar on phones, shown once the visitor scrolls past the hero. */
export default function MobileBookBar() {
  const pathname = usePathname();
  const action = ACTIONS[pathname] ?? ROOMS;
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgb(36_52_47/0.45)] backdrop-blur transition-transform duration-500 ease-(--ease-out) lg:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto grid max-w-lg grid-cols-[auto_1fr] gap-2">
        <a href={mailto(action.subject)} aria-label="Email Sava" className="btn border border-teal bg-transparent px-4 text-teal hover:bg-teal hover:text-white">
          <Mail className="size-4" aria-hidden />
        </a>
        {action.href.startsWith("/") ? (
          <Link href={action.href} className="btn">
            {action.label}
          </Link>
        ) : (
          <a href={action.href} className="btn">
            {action.label}
          </a>
        )}
      </div>
    </div>
  );
}
