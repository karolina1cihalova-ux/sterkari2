@AGENTS.md

# Stěrkaři (sterkari.cz)

Czech-only marketing site for stucco (stěrka) workshops: people learn to do stucco walls themselves, get tools and materials, then do it at home.

## Stack
- Astro 7 (static) + Tailwind CSS v4 via `@tailwindcss/vite` + React 19 via `@astrojs/react` (use React components as islands only where interactivity needs it, e.g. `<Comp client:load />`; plain Astro components otherwise). Brand tokens live in `src/styles/global.css` (`@theme static`).
- Font: DM Sans, self-hosted via `@fontsource-variable/dm-sans` (no Google Fonts requests: GDPR).
- Content/data: `src/data/sterky.ts` (structures, shades, rooms, nav).
- Struktury stěrek (content collection `inspirace`): one Markdown file each in `src/content/inspirace/` (schema in `src/content.config.ts`), shown as cards in the homepage section `#struktury` (no room filter) and as pages at `/struktury/<file-name>/`. File names ASCII only. Photos via `cover:` / `gallery:`; without a cover a generated texture is shown. `sample: true` shows a "placeholder" notice. Per structure: `fits:` rooms (keys of `STERKY_ROOMS`), `level` 1–3 (Náročnost), `video:` YouTube URL ("Video aplikace" button, shown as "brzy" until set), `realizace: [{ mistnost, foto, popis? }]` (photos under the room tabs on its page). `room`/`structure`/`shade` only matter for the generated example entries.
- Notifications: Sonner, one `<Toaster />` in `src/components/Notifications.tsx` (mounted once in Layout). From Astro scripts show one with `window.dispatchEvent(new CustomEvent('toast', { detail: { message, description, type } }))`.
- Restart the dev server after adding a new content collection, config file or npm dependency (use `--force` if a React island fails to hydrate).
- On Windows, run npm/npx as `npm.cmd` / `npx.cmd` (PowerShell script execution is disabled).

## Design rules (agreed with the owner)
- Follow the existing look of https://sterkaristerky.vercel.app/: DM Sans, ink `#1A1A1A`, terracotta `#C45C26`, paper `#F7F4EF` alternating with white, 10px radius.
- Buttons: 8px corners (`rounded-lg`), also filter pills, Stěrky tabs and the burger. Hover = "polished plaster": 2px lift + warm shadow, slight warm tint, one soft sheen sweep, arrow (`Arrow.astro`) nudges; same curve (`--ease-hover`) in and out; `.btn::after` keeps the whole button hoverable while lifted. No black↔white swaps. "Chci na workshop" (header only; removed from the hero) and the hero's "Jak to funguje" are `btn-dark`.
- Header: logo `STĚRKAŘI.` always left, buttons always right (`CHCI REALIZACI NA KLÍČ` btn-line → `/#jak-to-funguje-na-klic`, `CHCI NA WORKSHOP` btn-dark), equal gaps around the menu; header row is 1320px wide; menu switches to the hamburger only when it no longer fits (measured in `Header.astro`); in hamburger mode the na-klíč button moves into the menu panel. "Místnosti" opens a two-column room dropdown (Stěny / Podlahy).
- Layout: left-aligned, no centred sections. Each section has its own head pattern (hero: headline with its single "Jak to funguje" button directly under it, left-aligned; Jak to funguje split head aligned to the step grid + tabs Realizace svépomocí / Realizace na klíč po celé ČR (svépomocí 6 steps incl. Workshop, na klíč 5 steps; step buttons are `<details>` panels per step (`more` in `JakToFunguje.astro`), "Průběh workshopu" links to `#workshop`; deep links `#jak-to-funguje-<variant>`), FAQ sticky heading column). FAQ and Cenová nabídka (both paper) share one 1 : 2 grid; keep them aligned.
- Motion follows Emil Kowalski's design-engineering rules (`emil-design-eng` skill): custom ease-out curves, UI animations < 300ms, `scale(0.97)` on press, hover only on hover devices, respect `prefers-reduced-motion`.
- Czech typography: no single-letter word (a, i, k, o, s, u, v, z) at a line end — use `&nbsp;` in markup or `cz()` from `src/data/sterky.ts`. Prices `2 490 Kč`, dates `13. 3. 2027`.
- Místnosti section (`Sterky.astro`, `#mistnosti`): switch Stěny · Dekorativní stěrky / Podlahy · Mikrocement (`ROOM_GROUPS`, `WALL_ROOMS`, `FLOOR_ROOMS` in `sterky.ts`; floor keys start with `p-`), all rooms as tabs (counts when >0), cards of structures whose `fits` include the room, otherwise a "Fotky realizací (…) brzy doplníme" note; opens on the first room that has structures. Deep link `/#mistnosti-<room>`. Real structures = entries with a cover and no `structure` (`getSterky()` in `src/lib/sterky.ts`).
- Cenová nabídka form (`Kontakt.astro`): variant switch Materiál + workshop zdarma / Realizace na klíč (adds required Lokalita), deep links `#nabidka-material` / `#nabidka-na-klic`; several structures as photo checkboxes + "Zatím nevím" (exclusive); `?stena=<id>` preselects one. Sends FormData to `PUBLIC_FORM_ENDPOINT` (see `.env.example`, e.g. Formspree); without it, demo mode.
- Shadows: warm brown only (tokens in `global.css`): `shadow-card` for white/paper panels and small cards, `shadow-float` for pictures and the booking form; structure cards go card → float on hover; header gets a soft shadow once scrolled.
- Textures are generated SVG placeholders until real photos exist; mark examples as "ukázka"/"ilustrační".
