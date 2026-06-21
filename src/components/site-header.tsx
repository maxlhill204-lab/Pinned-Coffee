"use client";

import { Camera, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, site } from "@/lib/site";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/[0.88] text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setIsOpen(false)}
          aria-label="Pinned Coffee home"
        >
          <span className="relative size-12 overflow-hidden rounded-full border border-white/20 bg-white transition-transform duration-300 group-hover:rotate-6">
            <Image
              src="/images/2dlogo.png"
              alt="Pinned Coffee logo"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </span>
          <span className="leading-none">
            <span className="block text-base font-semibold tracking-[0.18em] uppercase">
              Pinned
            </span>
            <span className="mt-1 block text-xs tracking-[0.24em] text-white/60 uppercase">
              Coffee
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? "bg-white text-black"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition duration-300 hover:border-white hover:bg-white hover:text-black"
            aria-label="Pinned Coffee on Instagram"
            title="Instagram"
          >
            <Camera size={18} aria-hidden="true" />
          </a>
          <Link
            href="/contact#map"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition duration-300 hover:bg-[#e6cfa6]"
          >
            Find us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition duration-300 hover:bg-white hover:text-black lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          title={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-white/10 transition-[grid-template-rows] duration-300 lg:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 sm:px-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-[1.25rem] px-4 py-4 text-base font-medium transition ${
                    isActive ? "bg-white text-black" : "bg-white/5 text-white/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-4 text-sm font-semibold text-black"
            >
              <Camera size={17} aria-hidden="true" />
              Instagram
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
