import { Camera, MapPin } from "lucide-react";
import Link from "next/link";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-[#f7f5f0] text-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr] lg:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Pinned Coffee home">
            <span className="grid size-12 place-items-center rounded-full bg-black text-sm font-black text-white">
              PC
            </span>
            <span>
              <span className="block text-lg font-semibold tracking-[0.14em] uppercase">
                Pinned Coffee
              </span>
              <span className="mt-1 block text-sm text-black/60">Rankins Lane, Melbourne</span>
            </span>
          </Link>
          <p className="mt-6 max-w-md text-sm leading-7 text-black/60">
            Creative coffee, carefully made drinks, and a warm laneway cafe feel in the
            middle of Melbourne.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] uppercase text-black/50">
            Visit
          </h2>
          <div className="mt-5 flex items-start gap-3 text-sm leading-6 text-black/70">
            <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
            <span>{site.location}</span>
          </div>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#2b2b2b]"
          >
            <Camera size={17} aria-hidden="true" />
            Instagram
          </a>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] uppercase text-black/50">
            Pages
          </h2>
          <nav className="mt-5 grid grid-cols-2 gap-3 text-sm" aria-label="Footer navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-black/60 transition duration-300 hover:text-black"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-black/10 px-5 py-5 text-center text-xs tracking-[0.16em] text-black/40 uppercase">
        {site.name} · {site.priceRange} · {site.rating} stars from {site.reviewCount} Google reviews
      </div>
    </footer>
  );
}
