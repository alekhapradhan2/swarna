export const HER_NAME = "Swarna";
export const MY_NAME = "Your Panda";

export interface SceneMetadata {
  id: string;
  index: number;
  code: string;
  title: string;
}

export const FILM_SCENES: SceneMetadata[] = [
  { id: "scene-01", index: 0, code: "SCENE 01", title: "The First Photograph" },
  { id: "scene-02", index: 1, code: "SCENE 02", title: "The Photo Explosion" },
  { id: "scene-03", index: 2, code: "SCENE 03", title: "The Infinite Tunnel" },
  { id: "scene-04", index: 3, code: "SCENE 04", title: "The Floating Galaxy" },
  { id: "scene-05", index: 4, code: "SCENE 05", title: "The Cinematic Portrait" },
  { id: "scene-06", index: 5, code: "SCENE 06", title: "The Memory Journey" },
  { id: "scene-07", index: 6, code: "SCENE 07", title: "My Laxmi" },
  { id: "scene-08", index: 7, code: "SCENE 08", title: "The Final Universe" },
];

export const siteConfig = {
  herName: HER_NAME,
  myName: MY_NAME,
  meta: {
    title: `A Universe Made Of You — For ${HER_NAME}`,
    description:
      "A 3D animated romantic film made from your photographs — crafted exclusively for Swarna.",
  },
  music: {
    src: "/audio/romantic-instrumental.mp3",
    title: "Starlight Reverie",
    subtitle: "Romantic Instrumental",
    defaultVolume: 0.45,
  },
  scene01: {
    eyebrow: "FOR MY SPECIAL PERSON",
    line1:
      "Hey Swarna, you're not just special to me—you are my peace, my smile, and the best part of my every day.",
    line2: "Made with all my love and respect, just for you ❤️",
    cta: "ENTER HER UNIVERSE",
    leadImage: "/images/details/smile.jpeg",
  },
  scene02: {
    eyebrow: "SCENE 02 — THE AWAKENING",
    heading: "A constellation born from every frame of you.",
    quote: "Your smile is my whole world to me.",
    subheading: "Scroll softly to read & travel forward",
  },
  scene03: {
    eyebrow: "SCENE 03 — INFINITE MEMORIES",
    heading: "For my special person",
    quotes: [
      "Hey, Swarna — I wanted to make something that feels like stepping inside a dream made only of you.",
      "Your smile makes ordinary moments extraordinary.",
      "Some things are difficult to explain. You're one of my favourite feelings.",
      "There's something magical about simply being you.",
    ],
  },
  scene04: {
    eyebrow: "SCENE 04 — HER FLOATING GALAXY",
    heading:
      "Every photograph here carries a piece of my favourite feelings—your smile, your warmth, and how bright you make every day.",
    subheading: "Move softly & tap any photograph to bring it closer.",
  },
  scene05: {
    eyebrow: "SCENE 05 — THE CINEMATIC PORTRAIT",
    message:
      "Some photographs capture moments. Yours capture my favourite feelings.",
    whisper: "Hey, Swarna — your smile is my whole world to me.",
  },
  scene06: {
    eyebrow: "SCENE 06 — THE MEMORY JOURNEY",
    heading: "Every chapter spirals back to you.",
    beats: [
      {
        title: "You Are So Beautiful",
        caption:
          "Not just in how you look, but in the warmth and softness you carry everywhere you go.",
        whisper: "Honestly breathtaking, every single time.",
        date: "",
      },
      {
        title: "Your Smile Is My Whole World To Me",
        caption:
          "One genuine smile from you is enough to turn even my heaviest day into pure sunlight.",
        whisper: "Never stop smiling like this.",
        date: "",
      },
      {
        title: "Too Cute For Words",
        caption:
          "Even your smallest expressions have a way of stealing my heart all over again.",
        whisper: "Always my favourite kind of adorable.",
        date: "",
      },
      {
        title: "Every Picture Holds Something Beautiful",
        caption:
          "And if there's one thing I hope you remember, it's how deeply special you are.",
        whisper: "Cute, kind, and radiant from within.",
        date: "",
      },
      {
        title: "This Little World Is Yours",
        caption: "Always, in every universe and every lifetime.",
        whisper: `With all my love, ${MY_NAME}`,
        date: "",
      },
    ],
  },
  scene07: {
    headline: "You are my Laxmi",
    caption:
      "You are my Laxmi—how could I ever use a bad word or slang for you?",
    whisper: "Only love, respect, and gratitude for you, Swarna.",
  },
  scene08: {
    eyebrow: "SCENE 08 — THE FINAL UNIVERSE",
    primaryLine: "Out of all the stars in this universe, you're my favourite.",
    secondaryLine: "If I could choose again, I'd still choose you.",
    signature: `With all my love,\n${MY_NAME}`,
    cta: "REPLAY THE FILM",
  },
};
