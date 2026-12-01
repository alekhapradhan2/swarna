import { photos, type PhotoItem } from "@/config/photos";

export interface DiaryPage {
  pageNumber: number;
  chapterIndex: number; // 1..5 in 3D background choreography
  chapterBadge: string;
  quote: string;
  subline?: string;
  photo: PhotoItem;
  isFinale?: boolean;
}

const byId = (id: string): PhotoItem =>
  photos.find((p) => p.id === id) ?? photos[0];

export const DIARY_PAGES: DiaryPage[] = [
  // ❤️ About Her Eyes (Pages 1 - 5)
  {
    pageNumber: 1,
    chapterIndex: 1,
    chapterBadge: "❤️ ABOUT HER EYES",
    quote:
      "Your eyes hold a kind of magic I could spend my entire life getting lost in.",
    photo: byId("today-02"),
  },
  {
    pageNumber: 2,
    chapterIndex: 1,
    chapterBadge: "❤️ ABOUT HER EYES",
    quote:
      "I don't know what heaven looks like, but I imagine it has eyes like yours.",
    photo: byId("today-03"),
  },
  {
    pageNumber: 3,
    chapterIndex: 1,
    chapterBadge: "❤️ ABOUT HER EYES",
    quote: "Your eyes are my favourite place to get lost.",
    photo: byId("today-04"),
  },
  {
    pageNumber: 4,
    chapterIndex: 1,
    chapterBadge: "❤️ ABOUT HER EYES",
    quote:
      "If I could ask for one blessing, it would be to wake up every morning looking into those eyes.",
    photo: byId("today-05"),
  },
  {
    pageNumber: 5,
    chapterIndex: 1,
    chapterBadge: "❤️ ABOUT HER EYES",
    quote: "Your eyes don't just capture my attention; they capture my soul.",
    photo: byId("today-06"),
  },

  // 🌸 Comparing Her to Goddess Lakshmi (Pages 6 - 10)
  {
    pageNumber: 6,
    chapterIndex: 2,
    chapterBadge: "🌸 MY LAKSHMI",
    quote: "You're not just my love; you're my Lakshmi, my greatest blessing.",
    photo: byId("today-07"),
  },
  {
    pageNumber: 7,
    chapterIndex: 2,
    chapterBadge: "🌸 MY LAKSHMI",
    quote:
      "I must have done something really good in my past life to deserve a Lakshmi like you.",
    photo: byId("today-08"),
  },
  {
    pageNumber: 8,
    chapterIndex: 2,
    chapterBadge: "🌸 MY LAKSHMI",
    quote:
      "Wherever you go, you bring the beauty and positivity of Goddess Lakshmi.",
    photo: byId("today-09"),
  },
  {
    pageNumber: 9,
    chapterIndex: 2,
    chapterBadge: "🌸 MY LAKSHMI",
    quote:
      "You're my Lakshmi, and having you in my life feels like God's most beautiful blessing.",
    photo: byId("today-10"),
  },
  {
    pageNumber: 10,
    chapterIndex: 2,
    chapterBadge: "🌸 MY LAKSHMI",
    quote:
      "I don't need a festival to celebrate Goddess Lakshmi; I see my blessing every time I look at you.",
    photo: byId("today-11"),
  },

  // 🥹 Deep Romantic Compliments (Pages 11 - 15)
  {
    pageNumber: 11,
    chapterIndex: 3,
    chapterBadge: "🥹 DEEP ROMANTIC COMPLIMENTS",
    quote: "Your smile makes even my worst days feel beautiful.",
    photo: byId("today-12"),
  },
  {
    pageNumber: 12,
    chapterIndex: 3,
    chapterBadge: "🥹 DEEP ROMANTIC COMPLIMENTS",
    quote:
      "I could look at your face a thousand times and still fall in love like it's the first.",
    photo: byId("today-13"),
  },
  {
    pageNumber: 13,
    chapterIndex: 3,
    chapterBadge: "🥹 DEEP ROMANTIC COMPLIMENTS",
    quote:
      "You are the kind of beautiful that words will never do justice to.",
    photo: byId("today-14"),
  },
  {
    pageNumber: 14,
    chapterIndex: 3,
    chapterBadge: "🥹 DEEP ROMANTIC COMPLIMENTS",
    quote:
      "If God ever wanted to show me what perfection looks like, He showed me you.",
    photo: byId("today-15"),
  },
  {
    pageNumber: 15,
    chapterIndex: 3,
    chapterBadge: "🥹 DEEP ROMANTIC COMPLIMENTS",
    quote:
      "I hope you see yourself through my eyes someday, because then you'd understand why I call you my whole world.",
    photo: byId("today-16"),
  },

  // ✨ A Little Unique and Powerful (Pages 16 - 20)
  {
    pageNumber: 16,
    chapterIndex: 4,
    chapterBadge: "✨ A LITTLE UNIQUE & POWERFUL",
    quote: "You're poetry in a world that has forgotten how to write.",
    photo: byId("today-17"),
  },
  {
    pageNumber: 17,
    chapterIndex: 4,
    chapterBadge: "✨ A LITTLE UNIQUE & POWERFUL",
    quote: "Even the moon would envy the glow on your face.",
    photo: byId("today-18"),
  },
  {
    pageNumber: 18,
    chapterIndex: 4,
    chapterBadge: "✨ A LITTLE UNIQUE & POWERFUL",
    quote: "Your beauty is not something I just see; it's something I feel.",
    photo: byId("today-19"),
  },
  {
    pageNumber: 19,
    chapterIndex: 4,
    chapterBadge: "✨ A LITTLE UNIQUE & POWERFUL",
    quote: "You are my favourite prayer that God answered.",
    photo: byId("today-20"),
  },
  {
    pageNumber: 20,
    chapterIndex: 4,
    chapterBadge: "✨ A LITTLE UNIQUE & POWERFUL",
    quote:
      "I don't just want to admire your beauty; I want to spend my entire life reminding you how beautiful you are.",
    photo: byId("today-21"),
  },

  // ❤️ My Favourite For Her (Pages 21 - 24)
  {
    pageNumber: 21,
    chapterIndex: 5,
    chapterBadge: "MY FAVOURITE FOR HER",
    quote:
      "I will be the first in my entire bloodline to have the most beautiful wife.",
    subline: "Proud beyond words, always yours.",
    photo: byId("today-22"),
  },
  {
    pageNumber: 22,
    chapterIndex: 5,
    chapterBadge: "MY FAVOURITE FOR HER",
    quote:
      "Those eyes of yours feel like a blessing, that smile feels like a festival.",
    photo: byId("today-23"),
  },
  {
    pageNumber: 23,
    chapterIndex: 5,
    chapterBadge: "MY FAVOURITE FOR HER",
    quote:
      "Your presence feels like Maa Lakshmi herself has walked into my life. ❤️",
    photo: byId("today-24"),
  },
  {
    pageNumber: 24,
    chapterIndex: 5,
    chapterBadge: "MY FAVOURITE FOR HER",
    quote:
      "Those eyes of yours feel like a blessing, that smile feels like a festival, and your presence feels like Maa Lakshmi herself has walked into my life. ❤️",
    subline:
      "I will be the first in my entire bloodline to have the most beautiful wife",
    photo: byId("today-01"),
    isFinale: true,
  },
];
