import type { LucideIcon } from "lucide-react";
import { Coffee, CupSoda, MapPin, Sparkles, Utensils } from "lucide-react";

export const site = {
  name: "Pinned Coffee",
  location: "Rankins Ln, Melbourne VIC 3000",
  priceRange: "$1-20",
  rating: "4.5",
  reviewCount: "11",
  openingInfo: "Open daily 8am-3pm",
  instagram: "https://www.instagram.com/pinned.coffee/",
  mapQuery: "Rankins Ln, Melbourne VIC 3000",
  hours: [
    { day: "Sunday", time: "8am-3pm" },
    { day: "Monday", time: "8am-3pm" },
    { day: "Tuesday", time: "8am-3pm" },
    { day: "Wednesday", time: "8am-3pm" },
    { day: "Thursday", time: "8am-3pm" },
    { day: "Friday", time: "8am-3pm" },
    { day: "Saturday", time: "8am-3pm" },
  ],
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const photos = [
  {
    src: "/images/exteriorfronton.png",
    alt: "Pinned Coffee shopfront on Rankins Lane",
  },
  {
    src: "/images/coffeeshot.png",
    alt: "A carefully made Pinned Coffee drink",
  },
  {
    src: "/images/businesslogoonwall.png",
    alt: "Pinned Coffee logo on the cafe wall",
  },
  {
    src: "/images/goodadvertisingcoffeeshot.png",
    alt: "Coffee served at Pinned Coffee",
  },
  {
    src: "/images/customercoffeeshot.png",
    alt: "Customer coffee moment at Pinned Coffee",
  },
  {
    src: "/images/exterior.png",
    alt: "Pinned Coffee exterior on Rankins Lane",
  },
  {
    src: "/images/goodadvertising2coffees.png",
    alt: "Two coffee drinks from Pinned Coffee",
  },
  {
    src: "/images/coffeemid.png",
    alt: "Coffee detail at Pinned Coffee",
  },
  {
    src: "/images/interactivestuff.png",
    alt: "Interior details at Pinned Coffee",
  },
  {
    src: "/images/menu.png",
    alt: "Pinned Coffee menu board",
  },
];

export const features: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
}> = [
  {
    icon: Sparkles,
    title: "Creative drinks",
    text: "Seasonal ideas, playful details, and balanced flavours without the fuss.",
  },
  {
    icon: Coffee,
    title: "Quality coffee",
    text: "A focused coffee program built around carefully made everyday drinks.",
  },
  {
    icon: MapPin,
    title: "Laneway culture",
    text: "A compact Melbourne cafe feel shaped by Rankins Lane energy.",
  },
];

export const reviews = [
  {
    name: "Eliza Beth",
    detail: "Local Guide",
    text: "Lion Tamer was perfect, not too sweet with orange zest. Eispanner was rich and creamy with espresso.",
  },
  {
    name: "Anton Fernando",
    detail: "Local Guide",
    text: "Stopped by on a chilly Melbourne morning and enjoyed a Lion Tamer coffee in this hidden laneway gem.",
  },
  {
    name: "KSL",
    detail: "Google review",
    text: "Good atmosphere, staff is friendly and they make good coffee.",
  },
  {
    name: "Anson Wing",
    detail: "Local Guide",
    text: "Pinned Coffee, Rankins Ln, Melbourne VIC 3000.",
  },
  {
    name: "Jie Wei Koh",
    detail: "Google review",
    text: "Food: 5. Service: 5.",
  },
  {
    name: "TUNGKee",
    detail: "Local Guide",
    text: "So cool. Price per person: $1-20.",
  },
];

export const menuSections: Array<{
  title: string;
  icon: LucideIcon;
  items: Array<{ name: string; description?: string }>;
}> = [
  {
    title: "Coffee",
    icon: Coffee,
    items: [
      { name: "Espresso" },
      { name: "Long Black" },
      { name: "Flat White" },
      { name: "Latte" },
      { name: "Cappuccino" },
    ],
  },
  {
    title: "Creative Drinks",
    icon: Sparkles,
    items: [
      {
        name: "The Lion Tamer",
        description: "Balanced, not too sweet, finished with orange zest.",
      },
      { name: "Rotating house special" },
      { name: "Seasonal coffee creation" },
    ],
  },
  {
    title: "Cold Drinks",
    icon: CupSoda,
    items: [
      { name: "Iced Latte" },
      { name: "Cold Coffee" },
      { name: "Refreshing non-coffee option" },
    ],
  },
  {
    title: "Light Bites",
    icon: Utensils,
    items: [
      { name: "Pastry selection" },
      { name: "Something small with coffee" },
      { name: "Daily counter option" },
    ],
  },
];
