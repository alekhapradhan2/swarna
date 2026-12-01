import type { PhotoAspect } from "@/lib/utils";

export type PhotoCategory =
  | "eyes"
  | "lakshmi"
  | "romance"
  | "poetry"
  | "favourites";

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note?: string;
  category: PhotoCategory;
  aspect: PhotoAspect;
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation?: {
    x: number;
    y: number;
    z: number;
  };
  scale?: number;
}

/**
 * Today's Diary — Exclusively using the 24 photographs from `public/Todays Pics/`.
 */
export const photos: PhotoItem[] = [
  {
    id: "today-01",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.17 PM.jpeg",
    alt: "Today's Diary frame 01",
    caption:
      "Those eyes of yours feel like a blessing, that smile feels like a festival, and your presence feels like Maa Lakshmi herself has walked into my life. ❤️",
    note: "My favourite for her.",
    category: "favourites",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-02",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.35.41 PM.jpeg",
    alt: "Today's Diary frame 02",
    caption:
      "Your eyes hold a kind of magic I could spend my entire life getting lost in.",
    category: "eyes",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-03",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.52.32 PM.jpeg",
    alt: "Today's Diary frame 03",
    caption:
      "I don't know what heaven looks like, but I imagine it has eyes like yours.",
    category: "eyes",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-04",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.01.26 PM.jpeg",
    alt: "Today's Diary frame 04",
    caption: "Your eyes are my favourite place to get lost.",
    category: "eyes",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-05",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.03 PM.jpeg",
    alt: "Today's Diary frame 05",
    caption:
      "If I could ask for one blessing, it would be to wake up every morning looking into those eyes.",
    category: "eyes",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-06",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.01.37 PM.jpeg",
    alt: "Today's Diary frame 06",
    caption:
      "Your eyes don't just capture my attention; they capture my soul.",
    category: "eyes",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-07",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.09 PM.jpeg",
    alt: "Today's Diary frame 07",
    caption:
      "You're not just my love; you're my Lakshmi, my greatest blessing.",
    category: "lakshmi",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-08",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.36.47 PM.jpeg",
    alt: "Today's Diary frame 08",
    caption:
      "I must have done something really good in my past life to deserve a Lakshmi like you.",
    category: "lakshmi",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-09",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.19 PM.jpeg",
    alt: "Today's Diary frame 09",
    caption:
      "Wherever you go, you bring the beauty and positivity of Goddess Lakshmi.",
    category: "lakshmi",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-10",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.01.38 PM (1).jpeg",
    alt: "Today's Diary frame 10",
    caption:
      "You're my Lakshmi, and having you in my life feels like God's most beautiful blessing.",
    category: "lakshmi",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-11",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.21 PM.jpeg",
    alt: "Today's Diary frame 11",
    caption:
      "I don't need a festival to celebrate Goddess Lakshmi; I see my blessing every time I look at you.",
    category: "lakshmi",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-12",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.36.48 PM.jpeg",
    alt: "Today's Diary frame 12",
    caption: "Your smile makes even my worst days feel beautiful.",
    category: "romance",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-13",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.23 PM.jpeg",
    alt: "Today's Diary frame 13",
    caption:
      "I could look at your face a thousand times and still fall in love like it's the first.",
    category: "romance",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-14",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.01.38 PM.jpeg",
    alt: "Today's Diary frame 14",
    caption:
      "You are the kind of beautiful that words will never do justice to.",
    category: "romance",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-15",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.25 PM.jpeg",
    alt: "Today's Diary frame 15",
    caption:
      "If God ever wanted to show me what perfection looks like, He showed me you.",
    category: "romance",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-16",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.36.49 PM.jpeg",
    alt: "Today's Diary frame 16",
    caption:
      "I hope you see yourself through my eyes someday, because then you'd understand why I call you my whole world.",
    category: "romance",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-17",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.55.07 PM.jpeg",
    alt: "Today's Diary frame 17",
    caption: "You're poetry in a world that has forgotten how to write.",
    category: "poetry",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-18",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.01.39 PM.jpeg",
    alt: "Today's Diary frame 18",
    caption: "Even the moon would envy the glow on your face.",
    category: "poetry",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-19",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.55.08 PM.jpeg",
    alt: "Today's Diary frame 19",
    caption:
      "Your beauty is not something I just see; it's something I feel.",
    category: "poetry",
    aspect: "portrait",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-20",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.05.41 PM.jpeg",
    alt: "Today's Diary frame 20",
    caption: "You are my favourite prayer that God answered.",
    category: "poetry",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-21",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.58.21 PM.jpeg",
    alt: "Today's Diary frame 21",
    caption:
      "I don't just want to admire your beauty; I want to spend my entire life reminding you how beautiful you are.",
    category: "poetry",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-22",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.06.16 PM.jpeg",
    alt: "Today's Diary frame 22",
    caption:
      "I will be the first in my entire bloodline to have the most beautiful wife.",
    note: "Forever proud, forever yours.",
    category: "favourites",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-23",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.58.22 PM.jpeg",
    alt: "Today's Diary frame 23",
    caption:
      "Those eyes of yours feel like a blessing, that smile feels like a festival.",
    category: "favourites",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
  {
    id: "today-24",
    src: "/Todays Pics/WhatsApp Image 2026-12-01 at 1.06.17 PM.jpeg",
    alt: "Today's Diary frame 24",
    caption:
      "Your presence feels like Maa Lakshmi herself has walked into my life. ❤️",
    category: "favourites",
    aspect: "tall",
    position: { x: 0, y: 0, z: 0 },
  },
];

/**
 * Reassigns photo order while keeping array immutable.
 */
export function shuffleGalaxyPhotos(items: PhotoItem[]): PhotoItem[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
