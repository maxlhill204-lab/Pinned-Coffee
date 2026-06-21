import type { Metadata } from "next";
import Image from "next/image";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A responsive photo gallery for Pinned Coffee, showing the Rankins Lane shopfront, drinks, menu, and cafe details.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-black px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-[0.26em] text-white/50 uppercase">
            Gallery
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1] tracking-normal sm:text-7xl">
            Coffee, counter details, and Rankins Lane atmosphere.
          </h1>
        </div>
      </section>

      <section className="bg-[#fdfbf7] px-5 py-8 sm:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, index) => {
            const isFeature = index === 0 || index === 8;

            return (
              <a
                key={photo.src}
                href={photo.src}
                target="_blank"
                rel="noreferrer"
                className={`group relative overflow-hidden rounded-[1.5rem] bg-black outline-none ring-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/[0.1] focus-visible:ring-4 ${
                  isFeature ? "aspect-[4/5] lg:col-span-2 lg:row-span-2" : "aspect-[4/5]"
                }`}
                aria-label={`Open image: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    isFeature
                      ? "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition duration-700 group-hover:scale-105"
                  priority={index < 2}
                />
                <span className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/[0.12]" />
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
