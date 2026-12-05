# Jethro's Portfolio

React + Vite + TypeScript + Tailwind v4. Content: `src/data.ts`. Brand tokens: `@theme` in `src/index.css`.

## Brand identity (do not change without asking)
Mood: **smoky ash + ember**. Black and dusty/ash gray base with cloudy smoke, lit by ember-orange light; immersive and cinematic. Jethro chose the gray/black base on 2026-12-03 and then asked for colour ("it looks dead"), picking ember orange. This replaced the petrol + ice teal palette (which had replaced an earlier lime/emerald "green galaxy").
- Tokens in `src/index.css` @theme (names kept from older palettes, values are new):
  - `space` #0A0A0B soot black background · `deep` #111112 charcoal · `dark` #1C1C1E graphite surface
  - `aqua` #FF7A3D ember orange (primary accent) · `mint` #FFB37A amber · `ink` #ECEAE6 cloud text · `muted` #A9A6A0 dusty gray (lifted for contrast over smoke)
  - `emerald` #FF9A5C glow orange · `lime` #FFC896 warm light (brightest highlight, active states) · `cyan` #6E6B67 smoke gray
- Hard-coded colours elsewhere (rgba() in classes, 3D scenes, canvas fx) follow the same split: surfaces/backgrounds in neutral ash grays, accents/glows in the ember tokens. Keep orange as light, not as large flat fills.
- Atmosphere: `src/fx/Smoke.tsx` (WebGL domain-warped gray smoke lit by drifting ember light pockets and a cursor glow; churns/stretches with scroll speed, swirls behind a fast cursor; also veils the 3D hero), `src/fx/Galaxy.tsx` (embers rising through the smoke, faster when scrolling; CSS fog banks, vignette; shooting stars off), LightStreaks, FlowDiagram, useSpotlight.
- Motion: `src/fx/motion.ts` runs Lenis smooth scrolling (mouse/trackpad only, off for reduced motion; anchors offset -80) and exports `motion` (shared scroll velocity) for the canvas effects. Full-screen modals need `data-lenis-prevent`.
- Gen Z layer (`src/fx/Cursor.tsx`, `src/fx/GenZ.tsx`, `src/fx/useInteractions.ts`): custom cursor + click sparks, film grain, draggable stickers (only on Services, Skills and Projects headers, keep it to ~3), tape tickers, magnetic/rolling buttons, 3D card tilt, status dock. Gen Z slang stays in stickers/tickers; main copy stays professional. Scrambled eyebrow text was removed (read as a glitch); don't add it back. Section headings sit on a `.head-wash` dark radial wash so they stay readable over the smoke; `.accent` words are a solid ember shimmer (no gray stop).
- Translucent glass cards (`.glass`), Space Grotesk / Inter / JetBrains Mono, italic Instrument Serif accent words (`.accent`). For key-swapped animated words use `.accent-solid` + `.word-rise` (clip-path wipe): gradient text and transform/filter animations fail to paint in some renderers.
- **No purple, no neon, no teal/blue accents.** Gray/black smoke with ember-orange light; cinematic.
- Exception: skill pills (`src/SkillPill.tsx`) use each tool's **real brand colour and logo** (Jethro asked for this). Logos live in `src/brandIcons.ts` (copied from simple-icons, CC0); black marks render white; tools simple-icons lacks use a lucide symbol in their brand colour. Skills/specializations data: `techStack`, `specializations` in `src/data.ts`.

## Section order
Nav has 6 items (Services · About · Skills · Work · Creative · Résumé) plus the Hire me button; Jethro asked to cut the sections down (2026-12-05), so merge into existing sections rather than adding new top-level ones.

Hero (3D desk scene, `src/Hero.tsx` + `src/hero3d/`: the first screen must sell on its own (JETHRO wordmark + value line + card with status, one-liner, Hire me / Watch demos); scroll opens the laptop, then the full pitch fades in; lazy-loaded R3F, falls back to plain HTML without WebGL) → Services ("What I do") → AI showcase (`src/AIShowcase.tsx` + `src/ai/AvatarScene.tsx`: code-built 3D chibi avatar of Jethro (long black hair, cat-eye sunglasses, blush, pout, champagne barong with embroidered panels) that follows the cursor and peeks over the sunglasses on click, inside a HUD frame; lazy-loaded near viewport; not in the nav. Built in code rather than using the Pinterest reference image, to avoid copyright issues) → About (`src/About.tsx`: portrait in an arch with a giant drifting word behind it and its outline over it, floating proof tags, "why clients pick me" pitch, polaroid strip of event photos; images in `public/about/`, referenced via `import.meta.env.BASE_URL`) → Technical Skills (`#stack`) → **Work** (`#work`: Featured Projects tabbed showcase `#projects`, then the Demos swipeable flip-card deck of Drive videos `#demos`, `src/DemoDeck.tsx`, data in `demos`) → Creative (graphics & video: `src/Creative.tsx`, curved scrolling walls: three columns of work per side bent like a drum, streaming up/down, around a still centre with portrait + pitch; phones get two rolling rows; click flies a card into a case-study panel; data in `creativeWorks`, images from lh3.googleusercontent.com with a retry) → **Résumé** (`#resume`, `Resume` in `src/App.tsx`: tabs Experience | Education (degree card + "What I bring to a team" qualifications) | Leadership | Certificates (`src/Certificates.tsx` flip flashcards, data in `certificates`, files in Drive), plus a Full CV link. Panels are all rendered and toggled with `hidden` so `.reveal` observers still fire. Old hashes #experience/#qualifications/#leadership/#certificates open the matching tab) → "I build ___" band → Contact (`src/Contact.tsx`: "Let's talk about your idea" project-brief form that sends via mailto or WhatsApp (no backend), live San Pablo time + availability, contact links, "what happens next" timeline)

The site is positioned as **selling Jethro's skills** to clients/employers, not just a résumé. Layout was inspired by a reference reel, but keep the copy and visuals original and in the smoky ash palette.

## Pop-ups
Modals (case study, certificate viewer, demo video) render through `createPortal` to `document.body` so they sit above the fixed navbar.

## Project accuracy
**TalkReady** and **E-Athleta** are NOT Jethro's projects, and he has **no IEEE APWiMob paper**. Never add them back. Current projects: Joshua's Meat Products (forecasting), Succor Haven, eKalinga; demos: Genrev Systems, Sandalivid, Succor Haven.

## Experience accuracy
Keep the OJT (Alexa's Engineering Services), freelance work, and the Gallagher's Resource short-term engagement as **separate** entries. Don't present them as ongoing or full-time employment.
