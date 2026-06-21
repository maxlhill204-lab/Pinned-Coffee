import type { Metadata } from "next";
import { Camera, MapPin, Navigation, Star } from "lucide-react";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find Pinned Coffee on Rankins Lane, Melbourne VIC 3000. View the map and follow Pinned Coffee on Instagram.",
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  site.mapQuery,
)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#fdfbf7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.26em] text-black/40 uppercase">
              Contact
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1] tracking-normal text-black sm:text-7xl">
              Find Pinned Coffee on Rankins Lane.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/70">
              Visit for creative coffee, carefully made drinks, and a warm laneway
              cafe feel in Melbourne CBD.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black">
            <Image
              src="/images/exterior.png"
              alt="Pinned Coffee exterior on Rankins Lane"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-[2rem] bg-black p-7 text-white sm:p-8">
            <h2 className="text-3xl font-semibold tracking-normal">Location</h2>
            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black">
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-[0.18em] text-white/40 uppercase">
                    Address
                  </p>
                  <p className="mt-2 text-lg leading-7">{site.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black">
                  <Star size={19} fill="currentColor" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-[0.18em] text-white/40 uppercase">
                    Google rating
                  </p>
                  <p className="mt-2 text-lg leading-7">
                    {site.rating} stars from {site.reviewCount} reviews
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-black">
                  <Navigation size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-[0.18em] text-white/40 uppercase">
                    Opening info
                  </p>
                  <p className="mt-2 text-lg leading-7">{site.openingInfo}</p>
                </div>
              </div>
            </div>
            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5">
              <p className="text-sm font-semibold tracking-[0.18em] text-white/40 uppercase">
                Hours
              </p>
              <dl className="mt-4 grid gap-3 text-sm">
                {site.hours.map((item) => (
                  <div key={item.day} className="flex items-center justify-between gap-4">
                    <dt className="text-white/60">{item.day}</dt>
                    <dd className="font-semibold text-white">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:bg-[#e6cfa6] sm:w-auto"
            >
              <Camera size={17} aria-hidden="true" />
              Follow us on Instagram
            </a>
          </aside>

          <div
            id="map"
            className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-black/10 bg-[#f7f5f0] p-3"
          >
            <iframe
              title="Google Map for Rankins Lane Melbourne"
              src={mapSrc}
              className="h-[28rem] w-full rounded-[1.5rem] border-0 lg:h-full lg:min-h-[34rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
