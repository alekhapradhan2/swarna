import type { PhotoAspect } from "@/lib/utils";

export const HER_NAME = "Swarna";
export const MY_NAME = "Your Panda";

export interface LittleThingItem {
  id: string;
  label: string;
  title: string;
  message: string;
  image: string;
  aspect: PhotoAspect;
}

export const siteConfig = {
  herName: HER_NAME,
  myName: MY_NAME,
  meta: {
    title: `Her Universe — Made Just For ${HER_NAME}`,
    description:
      "A little universe made just for you — filled with moments, light, and quiet words.",
  },
  music: {
    src: "/audio/romantic-instrumental.mp3",
    title: "Starlight Reverie",
    subtitle: "Romantic Instrumental",
    defaultVolume: 0.45,
  },
  intro: {
    eyebrow: "FOR MY SPECIAL PERSON",
    title: "A LITTLE UNIVERSE",
    subtitle:
      "Somewhere between a thousand stars, there's one person who makes my world brighter.",
    whisper: "A little something, made just for you.",
    cta: "OPEN YOUR SURPRISE",
  },
  hero: {
    chapter: "CHAPTER 01 — ENTER HER UNIVERSE",
    heading: "Welcome to your little universe.",
    supporting: "Every beautiful story deserves its own little world.",
    scrollHint: "Scroll softly to wander through",
  },
  galaxy: {
    chapter: "CHAPTER 02 — HER LITTLE GALAXY",
    heading: "Constellations of You",
    subheading:
      "Every frame drifts in its own quiet orbit—pause on any moment to bring it closer.",
    floatingHint: "Move your cursor and explore.",
    mobileHint: "Swipe & tap any memory to bring it closer.",
  },
  littleThings: {
    chapter: "CHAPTER 03 — THE LITTLE THINGS I LOVE",
    heading: "The details that stay with me",
    subheading:
      "Quiet observations that never quite fit into ordinary conversation.",
    items: [
      {
        id: "smile",
        label: "01 / HER SMILE",
        title: "The way light finds you",
        message: "Your smile makes ordinary moments extraordinary.",
        image: "/images/details/smile.jpeg",
        aspect: "tall",
      },
      {
        id: "eyes",
        label: "02 / HER EYES",
        title: "Entire galaxies in a glance",
        message:
          "Some things are difficult to explain. You're one of my favourite feelings.",
        image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.17 PM.jpeg",
        aspect: "portrait",
      },
      {
        id: "candid",
        label: "03 / HER CANDID MOMENTS",
        title: "Unscripted, effortless grace",
        message: "There's something magical about simply being you.",
        image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.21 PM.jpeg",
        aspect: "landscape",
      },
      {
        id: "favourite",
        label: "04 / HER FAVOURITE FRAMES",
        title: "Pieces of time worth keeping",
        message:
          "Every time I look at these, the world slows down just a little.",
        image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.35 PM (1).jpeg",
        aspect: "square",
      },
      {
        id: "expressions",
        label: "05 / HER LITTLE EXPRESSIONS",
        title: "A language all your own",
        message:
          "Even the smallest look from you turns a fleeting second into a keepsake.",
        image: "/images/gallery/WhatsApp Image 2026-11-30 at 1.32.50 PM (2).jpeg",
        aspect: "portrait",
      },
    ] satisfies LittleThingItem[],
  },
  memoriesSection: {
    chapter: "CHAPTER 04 — EVERY FRAME OF YOU",
    heading: "Moments held in soft focus",
    subheading:
      "Little reasons you are so endlessly adorable, radiant, and deeply loved.",
  },
  letter: {
    chapter: "CHAPTER 05 — A LETTER FOR YOU",
    sealedPrompt: "There's something I want you to read.",
    openCta: "Unseal the Letter",
    salutation: "For my special person,",
    paragraphs: [
      "Hey, Swarna.",
      "I wanted to make something that is a little different from the usual surprises.",
      "So I created this tiny universe, filled with photographs, little moments, and words that remind me of you.",
      "Every picture here holds something beautiful.",
      "And if there's one thing I hope you remember, it's how special you are.",
      "This little world is yours.",
      "Always.",
    ],
    signOff: `With all my love,\n${MY_NAME}`,
  },
  final: {
    chapter: "CHAPTER 06 — THE FINAL MOMENT",
    primaryLine: "If I could choose again, I'd still choose you.",
    secondaryLine:
      "Out of all the stars in this universe, you're my favourite.",
    cta: "EXPERIENCE IT AGAIN",
    footerNote: `Crafted exclusively for ${HER_NAME}`,
  },
};
