import type { Metadata } from "next";
import { Coffee, MapPin, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import { reviews, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Pinned Coffee, a modern Melbourne coffee shop on Rankins Lane focused on creative coffee, quality drinks, and warm laneway cafe culture.",
};

const principles = [
  {
    icon: Sparkles,
    title: "Creative coffee",
    text: "Drinks can borrow from global cafe culture while still feeling clear, balanced, and easy to enjoy.",
  },
  {
    icon: Coffee,
    title: "Quality drinks",
    text: "The focus is on making good drinks properly, with thoughtful details where they add something real.",
  },
  {
    icon: MapPin,
    title: "Laneway feel",
    text: "A warm, compact Melbourne cafe rhythm shaped by Rankins Lane and the people moving through it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#fdfbf7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.26em] text-black/40 uppercase">
              About
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1] tracking-normal text-black sm:text-7xl">
              A modern laneway cafe for creative coffee.
            </h1>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-black/70">
              <p>
                Pinned Coffee is a Melbourne coffee shop with a focus on creative
                drinks, quality coffee, and a warm laneway cafe feel.
              </p>
              <p>
                The approach is open and curious: borrow ideas from global cafe
                culture, keep the flavours balanced, and make each drink properly
                instead of overcomplicating it.
              </p>
              <p>
                It is modern Melbourne cafe culture in a smaller, sharper form:
                expressive drinks, clean presentation, and a space that still feels
                welcoming.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black sm:mt-16">
              <Image
                src="/images/interactivestuff.png"
                alt="Interior details at Pinned Coffee"
                fill
                priority
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-black">
              <Image
                src="/images/businesslogoonwall.png"
                alt="Pinned Coffee logo on the wall"
                fill
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="rounded-[2rem] border border-white/10 p-7">
                  <span className="grid size-12 place-items-center rounded-full bg-white text-black">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h2 className="mt-8 text-2xl font-semibold">{item.title}</h2>
                  <p className="mt-4 text-base leading-7 text-white/70">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 rounded-[2rem] border border-black/10 bg-[#f7f5f0] p-8 sm:p-10 lg:flex-row lg:items-end lg:p-12">
            <div>
              <p className="text-sm font-semibold tracking-[0.26em] text-black/40 uppercase">
                Reviews
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-black sm:text-5xl">
                What customers are saying.
              </h2>
            </div>
            <div className="rounded-[1.5rem] bg-black px-6 py-5 text-white">
              <p className="flex items-center gap-2 text-3xl font-semibold">
                <Star size={22} fill="currentColor" aria-hidden="true" />
                {site.rating}
              </p>
              <p className="mt-1 text-sm text-white/60">
                From {site.reviewCount} Google reviews
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-[1.75rem] border border-black/10 bg-white p-7 shadow-xl shadow-black/[0.04]"
              >
                <div className="flex items-center gap-1 text-black" aria-label="5 star review">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5 text-base leading-7 text-black/70">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <div className="mt-7 border-t border-black/10 pt-5">
                  <p className="font-semibold text-black">{review.name}</p>
                  <p className="mt-1 text-sm text-black/45">{review.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
