import type { PhotoAspect } from "@/lib/utils";

export interface MemoryItem {
  id: string;
  chapterTag: string;
  date?: string;
  title: string;
  caption: string;
  whisper?: string;
  image: string;
  aspect: PhotoAspect;
  alt: string;
  moodColor: string;
  align: "left" | "right";
}

/**
 * Editable showcase items for "Moments held in soft focus" using her real photographs.
 */
export const memories: MemoryItem[] = [
  {
    id: "memory-01",
    chapterTag: "01 / SO BEAUTIFUL",
    date: "",
    title: "You Are So Beautiful",
    caption:
      "Not just in how you look, but in the warmth and softness you carry everywhere you go.",
    whisper: "Honestly breathtaking, every single time.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.31.57 PM.jpeg",
    aspect: "portrait",
    alt: "You are so beautiful",
    moodColor: "rgba(216, 154, 167, 0.22)",
    align: "left",
  },
  {
    id: "memory-02",
    chapterTag: "02 / MY WHOLE WORLD",
    date: "",
    title: "Your Smile Is My Whole World To Me",
    caption:
      "One genuine smile from you is enough to turn even my heaviest day into pure sunlight.",
    whisper: "Never stop smiling like this.",
    image: "/images/details/smile.jpeg",
    aspect: "tall",
    alt: "Your smile is my whole world to me",
    moodColor: "rgba(234, 211, 177, 0.22)",
    align: "right",
  },
  {
    id: "memory-03",
    chapterTag: "03 / SO CUTE",
    date: "",
    title: "Too Cute For Words",
    caption:
      "Even your smallest expressions have a way of stealing my heart all over again.",
    whisper: "Always my favourite kind of adorable.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.10 PM (1).jpeg",
    aspect: "square",
    alt: "Too cute for words",
    moodColor: "rgba(182, 149, 192, 0.22)",
    align: "left",
  },
  {
    id: "memory-04",
    chapterTag: "04 / PURE GRACE",
    date: "",
    title: "Soft, Warm & Lovely",
    caption:
      "There is an effortless beauty in the way you simply exist without ever trying too hard.",
    whisper: "So naturally gorgeous.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.24 PM.jpeg",
    aspect: "landscape",
    alt: "Soft, warm, and lovely",
    moodColor: "rgba(243, 198, 207, 0.2)",
    align: "right",
  },
  {
    id: "memory-05",
    chapterTag: "05 / ADORABLE",
    date: "",
    title: "Precious Beyond Measure",
    caption:
      "Every time I look at you here, I fall a little more in love with who you are.",
    whisper: "You mean more than you know.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.42 PM (1).jpeg",
    aspect: "portrait",
    alt: "Precious beyond measure",
    moodColor: "rgba(216, 154, 167, 0.2)",
    align: "left",
  },
  {
    id: "memory-06",
    chapterTag: "06 / SWEETEST SOUL",
    date: "",
    title: "My Favourite Calm",
    caption:
      "Just seeing your face brings a peace nothing else in this world can give me.",
    whisper: "My favourite person in every way.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.37 PM.jpeg",
    aspect: "square",
    alt: "Sweetest soul",
    moodColor: "rgba(234, 211, 177, 0.2)",
    align: "right",
  },
  {
    id: "memory-07",
    chapterTag: "07 / RADIANT",
    date: "",
    title: "Glowing From Within",
    caption:
      "Some people light up a photograph; you light up every single day of my life.",
    whisper: "Pure magic, Swarna.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.46 PM (1).jpeg",
    aspect: "tall",
    alt: "Glowing from within",
    moodColor: "rgba(182, 149, 192, 0.22)",
    align: "left",
  },
  {
    id: "memory-08",
    chapterTag: "08 / ALWAYS YOU",
    date: "",
    title: "Everything I Adore",
    caption:
      "Cute, kind, radiant, and effortlessly beautiful—every frame of you feels like home.",
    whisper: "Forever grateful for you.",
    image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.54 PM.jpeg",
    aspect: "portrait",
    alt: "Everything I adore",
    moodColor: "rgba(234, 211, 177, 0.22)",
    align: "right",
  },
];
