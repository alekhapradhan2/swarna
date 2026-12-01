export const HER_NAME = "Swarna";
export const MY_NAME = "Your Panda";

export interface DiaryChapterMeta {
  id: string;
  index: number;
  title: string;
}

export const FILM_SCENES: DiaryChapterMeta[] = [
  { id: "diary-cover", index: 0, title: "Today's Diary" },
  { id: "diary-eyes", index: 1, title: "About Her Eyes" },
  { id: "diary-lakshmi", index: 2, title: "My Lakshmi" },
  { id: "diary-compliments", index: 3, title: "Deep Compliments" },
  { id: "diary-poetry", index: 4, title: "Written In Stars" },
  { id: "diary-finale", index: 5, title: "My Favourite For Her" },
];

export const siteConfig = {
  herName: HER_NAME,
  myName: MY_NAME,
  meta: {
    title: `Today's Diary — Made For ${HER_NAME}`,
    description:
      "An interactive 3D celestial diary of today's moments and feelings — crafted exclusively for Swarna.",
  },
  music: {
    src: "/audio/romantic-instrumental.mp3",
    title: "Starlight Reverie",
    subtitle: "Romantic Instrumental",
    defaultVolume: 0.45,
  },
  cover: {
    eyebrow: "TODAY'S DIARY • FOR MY SPECIAL PERSON",
    line1: "Hey Swarna, I wrote today's pages only for you.",
    line2:
      "Every photograph from today carries a quiet feeling I wanted you to see ❤️",
    cta: "OPEN TODAY'S DIARY",
    leadImage: "/Todays Pics/WhatsApp Image 2026-12-01 at 12.54.17 PM.jpeg",
  },
  chapters: [
    {
      id: "eyes",
      badge: "❤️ ABOUT HER EYES",
      title: "Lost in your gaze",
      quotes: [
        "Your eyes hold a kind of magic I could spend my entire life getting lost in.",
        "I don't know what heaven looks like, but I imagine it has eyes like yours.",
        "Your eyes are my favourite place to get lost.",
        "If I could ask for one blessing, it would be to wake up every morning looking into those eyes.",
        "Your eyes don't just capture my attention; they capture my soul.",
      ],
    },
    {
      id: "lakshmi",
      badge: "🌸 MY LAKSHMI",
      title: "My greatest blessing",
      quotes: [
        "You're not just my love; you're my Lakshmi, my greatest blessing.",
        "I must have done something really good in my past life to deserve a Lakshmi like you.",
        "Wherever you go, you bring the beauty and positivity of Goddess Lakshmi.",
        "You're my Lakshmi, and having you in my life feels like God's most beautiful blessing.",
        "I don't need a festival to celebrate Goddess Lakshmi; I see my blessing every time I look at you.",
      ],
    },
    {
      id: "compliments",
      badge: "🥹 DEEP ROMANTIC COMPLIMENTS",
      title: "Everything I feel when I see you",
      quotes: [
        "Your smile makes even my worst days feel beautiful.",
        "I could look at your face a thousand times and still fall in love like it's the first.",
        "You are the kind of beautiful that words will never do justice to.",
        "If God ever wanted to show me what perfection looks like, He showed me you.",
        "I hope you see yourself through my eyes someday, because then you'd understand why I call you my whole world.",
      ],
    },
    {
      id: "poetry",
      badge: "✨ A LITTLE UNIQUE & POWERFUL",
      title: "Poetry written in stars",
      quotes: [
        "You're poetry in a world that has forgotten how to write.",
        "Even the moon would envy the glow on your face.",
        "Your beauty is not something I just see; it's something I feel.",
        "You are my favourite prayer that God answered.",
        "I don't just want to admire your beauty; I want to spend my entire life reminding you how beautiful you are.",
      ],
    },
  ],
  finale: {
    badge: "MY FAVOURITE FOR HER",
    bloodlineLine:
      "I will be the first in my entire bloodline to have the most beautiful wife",
    favouriteQuote:
      "Those eyes of yours feel like a blessing, that smile feels like a festival, and your presence feels like Maa Lakshmi herself has walked into my life. ❤️",
    signature: `Forever yours,\n${MY_NAME}`,
    cta: "READ TODAY'S DIARY AGAIN",
  },
};
