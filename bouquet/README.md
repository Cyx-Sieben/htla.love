# The flower stall and memory stick

This is a React single-page feature of **A Little Home For You**. The flower stall in the lobby and the birthday bouquet button both open `./bouquet/`. Back to Home returns to the existing lobby. The original field notes, journal and other rooms live in the host project.

## Run and build

Use Node.js 22 or newer. From this folder run:

```sh
npm ci
npm run dev
```

Open Vite’s printed URL to work on the feature. For a complete local preview, run `npm run build`, then from the repository root run `python -m http.server 8000 --directory dist` and open `http://127.0.0.1:8000/`. The build includes TypeScript checks and generates the offline file list. Publish the contents of `dist/` to either host. Keep the `bouquet/` subdirectory intact.

## Make it yours

Edit **src/config.ts**. Names, letter, flower meanings, six images and captions, reasons, memories, plans, map coordinates, photo indices, song embed URL, voice memo source and optional password live there. Paths for your personal media are relative to the feature. Place local media inside `public/` and rebuild. Use a YouTube embed URL, such as `https://www.youtube-nocookie.com/embed/VIDEO_ID`. The song iframe and map load when opened. The included images are original illustrated postcards. The locations are suggested outings around Kuala Lumpur, and the initial memory captions are prompts for your own stories. No personal photographs, voice recording or song have been supplied.

The optional password is a client-side surprise gate. Source and bundled assets are readable on a public static host. Use host-level access protection for confidential media.

## Components and assets

| File | Purpose |
| --- | --- |
| src/main.tsx | Host navigation, scene routing, unlock screen, help dialog and sound controls |
| src/Builder.tsx | Three-step flower count, wrapping and ribbon controls, tag and finished arrangement |
| src/Bouquet.tsx | Reusable SVG flower heads, composed bouquet, PNG rasterization and export |
| src/Scenes.tsx | Bottom-up LED bloom and drag/tap USB loading scene |
| src/Desktop.tsx | Draggable windows, taskbar, focus order, guided mode and memory items |
| src/MemoryMap.tsx | Lazy Leaflet map, photo pins and accessible location buttons |
| src/store.ts | Typed Zustand store, local persistence and validation |
| src/sounds.ts | Synthesized clicks, flower pop, paper rustle, USB tone and optional soft music |
| src/style.css | Responsive design, paper textures, window chrome and motion preferences |
| scripts/offline.mjs | Updates host offline assets after the Vite build |

| Swappable art | Size or aspect | Purpose |
| --- | --- | --- |
| src/art/rose.svg, tulip.svg, lily.svg, sunflower.svg, peony.svg | 80 × 80 each | First five flower heads |
| src/art/daisy.svg, lavender.svg, cherry.svg, hydrangea.svg, gerbera.svg | 80 × 80 each | Remaining flower heads |
| public/cards/01.svg through 06.svg | 480 × 360 each | Six placeholder postcards. For photos use JPG or WebP in the same 4:3 aspect and update config. |
| public/hills.svg | 800 × 520 | Pixel-art desktop wallpaper |
| fonts/home-stitch.ttf | Vector font | Host’s handmade pixel face |
| Optional public/voice.mp3 | Audio | Personal voice memo |
| Paper, ribbon, stems and tag | 320 × 330 viewBox | Editable paths in Bouquet.tsx. The CRT, USB and tabletop use CSS and need no image files. |

Use self-contained flower SVGs with an 80 × 80 viewBox, and keep original artwork or assets you have permission to distribute. Four additional open-source fonts come from the installed Fontsource packages and are bundled locally.

## State and composition

The store’s `choice` contains ordered `flowers: Flower[]`, `paper`, `ribbon`, `ribbonStyle` and `tag`. Duplicate flower IDs are separate stems. `scene` is builder, wrapped, bloom, plug or desktop. `opened` tracks discovered items, `windows` holds the open window IDs in stacking order, and `checked` stores completed plans. The feature saves choices, scene, opened items and checked plans under `littlehome.memory-stick.v1`. Window positions are temporary. Sound starts muted.

The builder enforces three to five stems and a 40-character tag. Each selection slot has a stable stagger and fan angle so the same bouquet appears after refresh and in the desktop photo. Rendering proceeds from paper backing and greenery through stems and heads to folded paper, ribbon and tag. PNG export serializes that composition, decodes it as a local SVG image and draws it onto a transparent canvas. Bloom uses the same rasterizer at 80 pixels wide, reads RGBA samples, and draws colored three-pixel dots on a four-pixel grid from bottom to top. Reduced motion presents the finished image immediately.

The USB port accepts a pointer collision or the accessible button action. Desktop windows move from their title bars. Clicking a window or its taskbar tab brings it forward. Close a window on a phone to return to the guided prompt. The Start menu can reopen any item or return to the builder.

