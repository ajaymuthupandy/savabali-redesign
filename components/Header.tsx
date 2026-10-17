"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOGO, NAV, mailto } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes itself after navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    // Keep the page underneath still while the menu is open
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 h-(--header-h) bg-night text-white/75 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-20px_rgb(0_0_0/0.5)]" : ""
      }`}
    >
      <div className="wrap relative flex h-full items-center justify-between lg:flex-col lg:justify-center lg:gap-1.5">
        <Link href="/" aria-label="Sava Eco Retreat home" className="shrink-0">
          <Image src={LOGO.src} alt={LOGO.alt} width={LOGO.width} height={LOGO.height} preload className="h-14 w-auto brightness-125 lg:h-16" />
        </Link>

        {/* Desktop nav, centred */}
        <nav aria-label="Main" className="hidden w-full items-center justify-center lg:flex">
          <ul className="flex gap-1 font-nav text-[0.75rem] tracking-[0.14em] uppercase">
            {NAV.map((item) => {
              const active = item.href === pathname;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-3 py-2.5 transition-colors hover:text-white ${
                      active ? "text-white after:absolute after:inset-x-3 after:bottom-1 after:h-px after:bg-teal-pale" : "text-white/75"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 grid size-11 place-items-center text-white lg:hidden"
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute top-1.5 left-0 h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-px w-6 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full overflow-hidden bg-night shadow-[0_20px_40px_-25px_rgb(0_0_0/0.35)] transition-[max-height] duration-500 ease-(--ease-out) lg:hidden ${
          open ? "max-h-[36rem]" : "max-h-0"
        }`}
      >
        <ul className="wrap pt-2 pb-6">
          {NAV.map((item) => (
            <li key={item.href} className="border-b border-white/10">
              <Link
                href={item.href}
                aria-current={item.href === pathname ? "page" : undefined}
                className={`block py-4 font-heading text-xl ${item.href === pathname ? "text-teal-pale" : "text-white"}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-6">
            <a href={mailto("Enquiry")} className="btn w-full">
              Enquire Now
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
