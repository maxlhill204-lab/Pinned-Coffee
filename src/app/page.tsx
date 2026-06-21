import { ArrowRight, Camera, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { features, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[78svh] overflow-hidden bg-black text-white">
        <Image
          src="/images/coffeeshot.png"
          alt="A carefully made Pinned Coffee drink"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.76]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.34)_52%,rgba(0,0,0,0.08))]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl items-end px-5 pb-12 pt-24 sm:px-8 lg:pb-16">
          <div className="max-w-4xl">
            <p className="reveal text-sm font-semibold tracking-[0.28em] text-white/70 uppercase">
              Rankins Lane · Melbourne
            </p>
            <h1 className="reveal reveal-delay mt-5 max-w-4xl text-5xl font-semibold leading-[0.96] tracking-normal text-white sm:text-7xl lg:text-8xl">
              Pinned Coffee, Rankins Lane
            </h1>
            <p className="reveal reveal-delay mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              Creative coffee, laneway energy, and carefully made drinks in a
              compact Melbourne cafe built for good daily rituals.
            </p>
            <div className="reveal reveal-delay mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:bg-[#e6cfa6]"
              >
                View menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                href="/contact#map"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <MapPin size={17} aria-hidden="true" />
                Find us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 pb-14 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-[2rem] border border-white/10 bg-white/[0.07] p-4 backdrop-blur sm:grid-cols-3 sm:p-5">
          <div className="rounded-[1.5rem] bg-white px-5 py-5 text-black">
            <p className="text-xs font-semibold tracking-[0.2em] text-black/50 uppercase">
              Rating
            </p>
            <p className="mt-2 flex items-center gap-2 text-2xl font-semibold">
              <Star size={20} fill="currentColor" aria-hidden="true" />
              {site.rating}
            </p>
            <p className="mt-1 text-sm text-black/60">{site.reviewCount} Google reviews</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 px-5 py-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Hours
            </p>
            <p className="mt-2 text-lg font-semibold">{site.openingInfo}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 px-5 py-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              Location
            </p>
            <p className="mt-2 text-lg font-semibold">{site.location}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#fdfbf7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.24em] text-black/40 uppercase">
              What we do
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-normal text-black sm:text-5xl">
              Coffee with polish, warmth, and a little lane-side spark.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-[1.75rem] border border-black/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-2xl hover:shadow-black/[0.08]"
                >
                  <div className="grid size-12 place-items-center rounded-full bg-black text-white transition duration-300 group-hover:bg-[#e6cfa6] group-hover:text-black">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold text-black">{feature.title}</h3>
                  <p className="mt-4 text-base leading-7 text-black/60">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative -mt-4 aspect-[4/5] overflow-hidden rounded-[2rem] bg-black lg:-mt-12">
            <Image
              src="/images/goodadvertisingcoffeeshot.png"
              alt="Featured Pinned Coffee drink"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[center_72%] transition duration-700 hover:scale-105"
            />
          </div>

          <div className="lg:pl-8">
            <p className="text-sm font-semibold tracking-[0.24em] text-black/40 uppercase">
              Highlight drink
            </p>
            <h2 className="mt-4 text-5xl font-semibold tracking-normal text-black sm:text-6xl">
              The Lion Tamer
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-black/70">
              Balanced, not too sweet, finished with orange zest. A creative coffee
              drink that stays clean, bright, and easy to come back to.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#2b2b2b]"
              >
                See menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:border-black hover:bg-black hover:text-white"
              >
                <Camera size={17} aria-hidden="true" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
