# A Universe Made Of You — Cinematic 3D Photo Experience

A continuous, camera-driven 3D romantic film built with Next.js App Router, TypeScript, Three.js / React Three Fiber / Drei, GSAP + ScrollTrigger, Lenis, Framer Motion, and Tailwind CSS.

## The 7 Continuous 3D Film Scenes

1. **Scene 01 — The First Photograph**: Dark galaxy emergence; camera dollies forward as her lead portrait rotates, sharpens, and glows before entering.
2. **Scene 02 — The Photo Explosion**: Clicking **ENTER HER UNIVERSE** triggers a golden light flash and bursts 28 photographs outward into 3D space.
3. **Scene 03 — The Infinite Photo Tunnel**: The camera travels forward through a swirling cylindrical tunnel of photographs.
4. **Scene 04 — The Floating Photo Galaxy**: Circular planetary orbits with mouse/touch parallax, particle attraction, star shuffling across all 78 photos, and click-to-focus.
5. **Scene 05 — The Cinematic Portrait**: Surrounding frames drift outward as one portrait fills the screen with soft lighting and Prev/Next/Fullscreen controls.
6. **Scene 06 — The Memory Journey**: Scroll-choreographed ascending 3D spiral with camera curve and beat captions.
7. **Scene 07 — The Final Universe**: All photographs assemble into a glowing 3D Heart-Shaped Constellation as the camera pulls backward, paired with an optional note and **Replay** button.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalizing Text & Messages

Edit **`src/config/site.ts`**:
- `HER_NAME` and `MY_NAME`
- Scene 01–07 headlines, captions, Scene 06 journey beats (with optional `date`), and the quiet note in Scene 07.

## Replacing or Adding Photographs

- Place photos inside `public/images/gallery/` or `public/images/details/` and update **`src/config/photos.ts`**.
- The Three.js texture manager ([textureCache.ts](file:///c:/Users/BYTEIQ/Videos/personal/src/lib/textureCache.ts)) lazily loads textures, preserves exact portrait/landscape/square aspect ratios without distortion, caps mobile resolution (`768px`) for smooth GPU performance, and disposes unused textures automatically.

## Adding Romantic Instrumental Music

Place your audio file at:
`public/audio/romantic-instrumental.mp3`

Audio never autoplays before user interaction; it starts only after clicking **ENTER HER UNIVERSE**, with a graceful built-in Web Audio ambient fallback if no MP3 file is supplied yet.

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy directly on **Vercel** (`Next.js` preset, Root Directory `./`, no environment variables required).
