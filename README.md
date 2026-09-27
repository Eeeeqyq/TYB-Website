<div align="center">

<img src="public/TYB_logo.jpeg" alt="TYB Holdings" width="96" />

# TYB Holdings

**International business group — Bangkok, Thailand**

Corporate website for TYB Holdings, connecting South-East Asian resources to global
markets through trade, partnerships and industrial development.

[**tybholdings.com**](https://tybholdings.com)

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deployed-000000?logo=vercel&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%C2%B7%20%E4%B8%AD%E6%96%87%20%C2%B7%20%E0%B9%84%E0%B8%97%E0%B8%A2-C9A84C)

</div>

---

## Overview

A five-page marketing site, fully static, published in **English, Chinese and Thai**.
There is no backend, database or CMS — every page is prerendered at build time and
served from Vercel's edge network.

| Route | What's on it |
|---|---|
| `/` | Hero showcase, company intro, interactive world map, section links |
| `/about` | Company story, three divisions, core values, timeline, mission |
| `/businesses` | Expandable breakdown of trade, construction and partnership operations |
| `/relationships` | Backers and trade partners |
| `/contact` | Address, email and a direct enquiry link |

Two pieces of the site are hand-built rather than pulled from a library: a **rotating
greyscale globe** in the hero, and a **flat world map** further down. Both are drawn
with d3 and share one coordinate table, so they always show the same thirteen
locations with Bangkok marked as headquarters.

---

## Quick start

Requires **Node 18.18+** (20 LTS recommended).

```bash
git clone https://github.com/Eeeeqyq/TYB-Website.git
cd TYB-Website
npm install
npm run dev
```

Open <http://localhost:3000>. Edits hot-reload; no restart needed.

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build — **the real check** before pushing |
| `npm start` | Serve a finished production build locally |
| `npx tsc --noEmit` | Type check; also catches missing translations |

> [!WARNING]
> Do not run `npm run build` while `npm run dev` is running — the production build
> overwrites the dev server's manifests and the page starts returning 500. Stop the dev
> server first.
>
> `npm run lint` does not work: the script exists but ESLint was never installed, so it
> drops into an interactive installer. Use `npx tsc --noEmit` instead.

---

## Project structure

```
app/                      Pages — one folder per route
  layout.tsx              SEO metadata, structured data, header + footer shell
  page.tsx                Homepage, including the hero
  globals.css             Tailwind layers and theme variables

components/ui/            Every component in the project
  header-2.tsx            Navigation, language switcher, mobile menu
  site-footer.tsx         Footer
  hero-globe.tsx          Rotating greyscale globe with trade-route beams
  world-map.tsx           Flat world map with markers and tooltips
  language-context.tsx    Language state and the useLanguage() hook

lib/
  translations.ts         ALL website text, in all three languages
  locations.ts            The thirteen locations shown on the map and globe

public/                   Served at the site root
  assets/docs/            PDFs and customer downloads
  assets/images/          Photography and artwork

docs/                     Domain, SEO and launch checklists
```

---

## The one rule that matters

**No visible text is ever written into a component.** Every word on the site lives in
[`lib/translations.ts`](lib/translations.ts), which holds three objects of identical
shape — `en`, `zh` and `th`. Components read from it:

```tsx
const { t } = useLanguage();
return <h2>{t.about.headline}</h2>;
```

So changing wording never means touching a component, and **adding a new phrase means
adding it to all three languages in the same edit**. `npx tsc --noEmit` will fail if one
is missing — that is the safety net, so run it after any text change.

A few arrays are position-sensitive: the thirteen map locations, the four hero images,
the five core values. Their lengths are wired into layout and coordinates, so changing
a count is a code change rather than a copy change. The full list of these constraints
is in [`CLAUDE.md`](CLAUDE.md).

---

## Common tasks

| I want to… | Do this |
|---|---|
| Fix a typo or reword something | Edit [`lib/translations.ts`](lib/translations.ts) — all three languages |
| Offer a PDF for download | Drop it in `public/assets/docs/`, link to `/assets/docs/your-file.pdf` |
| Add photos | Drop them in `public/assets/images/` — see [the assets README](public/assets/README.md) |
| Replace the hero showcase images | Overwrite the four files in `public/assets/images/hero/`, keeping the names |
| Add a city to the map and globe | Coordinates in [`lib/locations.ts`](lib/locations.ts), plus a label at the same index in all three `map.locations` arrays |
| Change brand colours | `#0A1628` navy and `#C9A84C` gold are hardcoded — grep for them |
| Add a whole new page | Follow the recipe in [`CLAUDE.md`](CLAUDE.md) § 10 |

---

## Deployment

Vercel builds this repository automatically.

| Branch | Result |
|---|---|
| `main` | **Production** — live at [tybholdings.com](https://tybholdings.com) |
| any other branch | A private preview URL, isolated from production |

Push a branch, review its preview URL, then open a pull request into `main`. Merging is
what publishes.

---

## Documentation

| File | For |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | The complete technical reference — conventions, constraints, gotchas. Also what AI coding assistants read automatically |
| [`WEBSITE-STRUCTURE.md`](WEBSITE-STRUCTURE.md) | Shorter structural overview |
| [`public/assets/README.md`](public/assets/README.md) | Where to put PDFs and images, and how to link them |
| [`docs/`](docs/) | Domain setup, Google Search Console, SEO and launch checklists |
| [`PRD.md`](PRD.md) | Original product requirements (written for the first launch) |

---

## Known issues

- **The four hero showcase images are placeholder illustrations.** The repository holds
  no photography of real TYB sites. Replace them before treating the homepage as final.
- **`robots.txt` and `sitemap.xml` sit at the repository root**, so Next.js never serves
  them and both return 404 in production. They need to move into `public/`. The sitemap
  also still lists only the homepage, from when the site was a single page.
- **All five pages share one browser title and description**, because every page is a
  client component and so cannot declare its own metadata.
- **`styles.css` and `script.js` at the root are dead files** left over from the original
  hand-written HTML version of this site. Nothing loads them.

---

<div align="center">
<sub>© TYB Holdings · Huai Khwang, Bangkok, Thailand · <a href="mailto:enquiries@tyb-int.com">enquiries@tyb-int.com</a></sub>
</div>
