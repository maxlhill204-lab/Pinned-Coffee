import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { menuSections } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "A clean placeholder menu for Pinned Coffee on Rankins Lane, including coffee, creative drinks, cold drinks, light bites, and The Lion Tamer.",
};

export default function MenuPage() {
  return (
    <>
      <section className="bg-black px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.26em] text-white/50 uppercase">
              Menu
            </p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1] tracking-normal sm:text-7xl">
              Coffee, creative drinks, and light bites.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              This menu is set up as a clean placeholder so the full drink list can
              be edited later without redesigning the page.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="/images/menu.png"
              alt="Pinned Coffee menu board"
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#fdfbf7] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {menuSections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.title}
                className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-xl shadow-black/[0.04] sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-6">
                  <h2 className="text-2xl font-semibold text-black">{section.title}</h2>
                  <span className="grid size-11 place-items-center rounded-full bg-black text-white">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <div className="divide-y divide-black/[0.08]">
                  {section.items.map((item) => (
                    <div key={item.name} className="py-5">
                      <div className="flex items-start justify-between gap-5">
                        <h3 className="text-lg font-semibold text-black">{item.name}</h3>
                        <span className="mt-1 text-sm tracking-[0.18em] text-black/30 uppercase">
                          TBC
                        </span>
                      </div>
                      {item.description ? (
                        <p className="mt-2 max-w-md text-sm leading-6 text-black/60">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-black p-6 text-white sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
            <Image
              src="/images/goodadvertising2coffees.png"
              alt="Two featured coffee drinks from Pinned Coffee"
              fill
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:pl-6">
            <p className="text-sm font-semibold tracking-[0.26em] text-white/40 uppercase">
              Featured item
            </p>
            <h2 className="mt-4 text-5xl font-semibold tracking-normal sm:text-6xl">
              The Lion Tamer
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
              Balanced, not too sweet, finished with orange zest.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition duration-300 hover:bg-[#e6cfa6]"
            >
              Find us on Rankins Lane
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
