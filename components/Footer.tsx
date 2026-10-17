import Image from "next/image";
import Link from "next/link";
import { Frangipani } from "@/components/Botanical";
import InstagramIcon from "@/components/InstagramIcon";
import { ADDRESS, EMAIL, INSTAGRAM, LOGO, MAP_URL, NAV, mailto } from "@/lib/content";

/* Same night green as the header, so the page is framed top and bottom. */
export default function Footer() {
  return (
    <footer className="bg-night text-white/75">
      <div className="wrap">
        <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <Link href="/" className="shrink-0">
            <Image src={LOGO.src} alt={LOGO.alt} width={LOGO.width} height={LOGO.height} className="h-14 w-auto brightness-125" />
          </Link>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 font-button text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-2 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Extra bottom room on phones so the booking bar never covers the last line */}
        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 pb-24 font-button text-xs text-white/70 lg:flex-row lg:items-center lg:justify-between lg:pb-5">
          <address className="flex flex-col gap-2 not-italic sm:flex-row sm:flex-wrap sm:gap-x-6">
            <a href={MAP_URL} target="_blank" rel="noopener" className="transition-colors hover:text-white">
              {ADDRESS}
            </a>
            <a href={mailto()} className="break-all transition-colors hover:text-white">
              {EMAIL}
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <InstagramIcon className="size-3.5" /> @savaecoretreat
            </a>
          </address>
          <p className="flex items-center gap-2">
            <Frangipani className="size-4" /> © Sava Eco Retreat · Sanda Village, Bali
          </p>
        </div>
      </div>
    </footer>
  );
}
