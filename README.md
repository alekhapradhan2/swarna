# Her Universe — A Little World Made Just For You

A cinematic, interactive 3D romantic web experience built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Three.js / React Three Fiber, and Lenis.

## Getting Started (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Personalizing Names, Letter & Messages

Edit **`src/config/site.ts`**:
- Update `HER_NAME` and `MY_NAME` at the top of the file.
- Customize the intro text, hero lines, *Little Things I Love* cards, full love letter paragraphs, and closing message.

Edit **`src/config/memories.ts`**:
- Customize the timeline chapters, titles, captions, whispers, and optional `date` strings.

## Adding Her Photographs

All photo slots are pre-wired with atmospheric placeholders inside `public/images/`. Replace them with real photographs (`.jpg`, `.jpeg`, `.png`, or `.webp`) while keeping the filenames—or update paths in `src/config/photos.ts`, `src/config/site.ts`, and `src/config/memories.ts`:

- `public/images/hero/hero-01.jpg` .. `hero-05.jpg` — Chapter 02 3D Hero floating frames
- `public/images/gallery/photo-01.jpg` .. `photo-20.jpg` — Chapter 03 3D Galaxy universe (20 frames; add more entries to `photos` in `src/config/photos.ts` anytime)
- `public/images/details/` — `smile.jpg`, `eyes.jpg`, `candid.jpg`, `favourite.jpg`, `expressions.jpg` (Chapter 04)
- `public/images/memories/memory-01.jpg` .. `memory-06.jpg` — Chapter 05 scroll timeline

## Adding Romantic Instrumental Music

1. Place an instrumental audio file you own or have permission to use at:
   `public/audio/romantic-instrumental.mp3`
2. Or update `siteConfig.music.src` in `src/config/site.ts`.
3. Note: Audio never autoplays before user interaction—music starts only after clicking **"OPEN YOUR SURPRISE"**. If no MP3 file is present yet, the player gracefully falls back to a gentle built-in Web Audio ambient progression.

## Production Build & Deployment

Verify the production build locally:
```bash
npm run build
npm run start
```

Deploy effortlessly to Vercel, Netlify, or any Node.js host supporting Next.js App Router:
- Push this repository to GitHub (keep personal photos private if desired).
- Import the project into Vercel and deploy with default Next.js build settings (`npm run build`).
