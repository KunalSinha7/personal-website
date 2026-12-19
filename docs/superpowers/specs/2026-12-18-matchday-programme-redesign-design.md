# Matchday Programme Personal Website Redesign — Design Spec

**Date:** 2026-12-18
**Status:** Approved

## 1. Intent & Why

Kunal's personal website currently uses ad-hoc custom CSS (such as `.timeline-wrapper` in `styles/globals.css`), a cartoon SVG avatar (`Avatar.svg`), and plain MDX bullet lists for Work Experience and Education. While the UEFA Champions League stadium background (`public/images/bg2.webp`) gives the site personal character, the overall UI lacks a cohesive component system and doesn't feel modern or personal.

The redesign transforms the site into a crafted, human, **Matchday Programme** (Swiss Grid) aesthetic powered by **TypeScript** and **shadcn/ui**—preserving the stadium backdrop while introducing real photography of Kunal and his partner Lydia, an accessible shadcn `Timeline` for career progression, structured coursework navigation, and a maintainable component architecture.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Visual craft without AI/SaaS clichés:** Crisp Swiss hairline grid rules, generous whitespace, high-contrast neutral typography, restrained gold accent (`#ebd39c`) reserved for celebratory recognition, and genuine first-person voice.
- **Consistent component system:** Adopt **shadcn/ui** on top of the existing Tailwind CSS v4 setup (with Radix UI primitives, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`), including an owned composable **`Timeline`** component (`components/ui/timeline.tsx`).
- **Long-term maintainability with TypeScript:** Migrate the compact codebase (~7 source/test files) to TypeScript (`.ts`/`.tsx`) so `shadcn/ui` components, registries, and data schemas have first-class type safety.
- **Real, optimized photography:** Replace `Avatar.svg` with an auto-rotating gallery of 5 solo portraits of Kunal and add a 4-frame "Away from the desk with Lydia" contact-sheet gallery with an accessible `Dialog` lightbox. Optimize all 9 photos from original downloads into EXIF-stripped WebP assets under `public/images/photos/`.
- **WCAG AA+ accessibility over the stadium backdrop:** Guarantee ≥ 4.5:1 contrast (targeting ≥ 7:1) for all headings, body copy, muted metadata, dates, locations, and controls even over the bright illuminated pitch and floodlights of `bg2.webp`.
- **Keep all core routes and CI green:** Preserve `/`, `/work`, `/education`, and the `/home` → `/` permanent redirect; maintain passing ESLint, Vitest, Next.js production build, and Playwright E2E checks on Node.js 26 LTS.

### Non-Goals
- Adding a blog, CMS, backend database, contact form, or dark/light theme toggle (the site is intentionally dark to complement the night-game Champions League stadium).
- Adding new top-level routes beyond `/`, `/work`, and `/education`.
- Redesigning or replacing the UEFA Champions League stadium background (`public/images/bg2.webp`).

### Anti-Goals (What Would Make This a Failure)
- Generic "AI portfolio" tropes: neon blue-to-emerald gradient text, pulsing green status pills, icon-in-tinted-square cards, vanity KPI stat boxes, tag soup under every job, or text overlaid on top of faces in photos.
- Low-contrast muted gray text (`stone-500` / `gray-500`) disappearing against the illuminated stadium pitch.
- Unoptimized multi-megabyte raw `.jpeg`/`.heic` photos committed to git or slowing down LCP.
- Treating the CarGurus *"We are collaborative"* award as an unstyled bullet or italic quote block instead of a distinct recognition milestone.

## 3. Constraints

- **Framework & Hosting:** Next.js 16.5 (App Router, React 19, React Compiler enabled in `next.config.ts`) deployed on Netlify (`netlify.toml` publishes `.next` via `npm run build`).
- **Node & CI:** Node.js 26 Active LTS (`.nvmrc`), GitHub Actions `build` (`npm ci`, `npm run lint`, `npm run test`, `npm run build`) and `e2e` (`npx playwright test`), plus `npm audit` with 0 vulnerabilities.
- **Accessibility:** Keyboard-navigable tabs, accordions, portrait controls, and lightbox dialog (`Escape` to close, focus trapping via Radix `Dialog`); `prefers-reduced-motion` pauses auto-rotation of the solo portrait carousel; all social links use accessible `aria-label` attributes (`GitHub`, `LinkedIn`, `Twitter`, `Resume`).
- **Asset Hygiene:** Strip EXIF metadata (including GPS/camera info) from all personal photos when converting to WebP; target ~100–250 KB per image (`max-width: 1400px`, quality ~80).

## 4. Approaches Considered

### Visual Direction
1. **Stadium Glass Bento (Rejected):** Frosted rounded glass cards with blue/emerald gradient text, KPI stat cards, and tag badges. Felt too generic and "vibecoded."
2. **Editorial Monolith (Runner-up):** Warm book-serif headings with subtle gold accents and an asymmetric photo essay. Clean and human, but the user preferred the sharper Swiss grid rhythm.
3. **Personal Scrapbook (Rejected):** Tilted Polaroid-style cards; less crisp than the Swiss grid.
4. **Matchday Programme — Swiss Grid (Selected):** Hairline architectural borders (`border-white/15`–`border-white/20`), numbered index labels (`INDEX / 01`, `02`, `03`), crisp geometric sans + tabular monospace metadata, date-rail shadcn `Timeline`, and a 35mm contact-sheet photo strip. Fits the UEFA Champions League night-match backdrop naturally.

### Technical Architecture
1. **JavaScript (`.jsx`) + shadcn/ui (`tsx: false`) (Rejected):** Smaller initial diff, but fights `shadcn/ui`'s TypeScript-first CLI and community registries long-term.
2. **TypeScript (`.tsx`) + shadcn/ui + Typed `data/` Modules (Selected):** Cleanly migrates the ~7 existing files to TypeScript, unlocks first-class `shadcn/ui` support, replaces brittle MDX `<div className="timeline-wrapper">` wrappers with typed data modules (`data/work.ts`, `data/education.ts`, `data/photos.ts`), and removes unused `@next/mdx` / `@mdx-js/*` dependencies and starter CSS bloat.

## 5. Decided Design & Architecture

### Visual System & Typography
- **Fonts (`next/font/google` in `app/layout.tsx`):**
  - Primary sans: `Inter` (`--font-inter`) for headlines and body copy.
  - Monospace metadata: `JetBrains Mono` (`--font-jetbrains-mono`) for index labels, dates, locations, course codes, and frame numbers.
- **Backdrop & WCAG AA+ Scrim:**
  - Keep `public/images/bg2.webp` fixed behind the viewport (`opacity-50 blur-[2px] scale-[1.03]`, `preload`).
  - Layer a dual radial + vertical dark-navy atmospheric scrim (`rgba(6, 10, 19, 0.88)` across the reading column, `0.78` mid-edges, `0.94` bottom) so stadium floodlights and pitch glow remain visible while all text maintains high contrast.
- **Color Palette (High Contrast):**
  - Primary ink: `#faf8f4` / `#ffffff`
  - Secondary body text: `#e6e3dc`
  - Metadata / dates / captions / inactive nav: `#d8d5ce` / `#c8c4bc` (no `stone-500` or darker grays for text)
  - Structural hairlines: `white/15` and `white/20`
  - Recognition accent: `#ebd39c` (warm gold ribbon icon & `RECOGNITION` eyebrow exclusively for awards)

### Global Shell (`app/layout.tsx`, `components/site-header.tsx`, `components/footer.tsx`)
- **Top Header (`max-w-5xl`):** Translucent dark bar (`border-b border-white/15 bg-[#060a13]/65 backdrop-blur-md`):
  - Left: `KUNAL SINHA` monospace uppercase brand link to `/`.
  - Center/Right: `01 HOME` (`/`), `02 WORK` (`/work`), `03 EDUCATION` (`/education`) with clear active underline state.
  - Far right (desktop `sm:`+): quiet coordinate marker `BOS · 42.36° N`.
- **Footer (`max-w-5xl`):** `© {currentYear} Kunal Sinha` on the left; accessible icon links (`GitHub`, `LinkedIn`, `Twitter`, `Resume`) on the right with `aria-label`, `target="_blank"`, and `rel="noopener noreferrer"`.

### Page 1: Home (`/`, `app/page.tsx`)
- **Hero Grid (`border-t border-b border-white/20`, 12-column desktop split `8 / 4` with vertical hairline divider):**
  - Left column:
    - Eyebrow: `INDEX / 01 — TEAM LEAD · CARGURUS`
    - `<h1>`: *"Hi, I’m Kunal. I’m a software developer, tech enthusiast, and team lead at CarGurus."*
    - Paragraph 1: *"In Boston, I lead a team of eight engineers working on International Dealer Growth—from digital deal funnels to dealer analytics. Before moving here, I spent four years at Purdue studying Computer Science and serving as President of Purdue Hackers."*
    - Paragraph 2: *"Away from the keyboard, you’ll usually find me exploring the city, traveling somewhere new with my partner Lydia, hacking on projects, or watching soccer on Champions League nights (#HALAMADRID)."*
    - Primary actions (using shadcn `Button`): `WORK EXPERIENCE` (`/work`) and `EDUCATION` (`/education`).
  - Right column:
    - **Rotating Solo Portrait Showcase (`components/solo-portrait-rotator.tsx`):** Smooth crossfade across 5 solo portraits of Kunal every ~4.5s, pausing on hover/focus and disabled when `prefers-reduced-motion: reduce` is active. Below the `4/5` frame: current location label on the left and clickable indicator dots (`role="tablist"`) on the right. Clicking the frame opens the photo in the lightbox `Dialog`.
- **35mm Contact Sheet (`INDEX / 02 — AWAY FROM THE DESK WITH LYDIA · 04 FRAMES`):**
  - 4-column desktop (`2`-column mobile) grid of `4/5` uncluttered frames (`border border-white/20`) with below-photo metadata (`Location` + `01`..`04` frame index + caption). Clicking any photo opens the shadcn `Dialog` lightbox (`components/photo-lightbox.tsx`).

### Page 2: Work Experience (`/work`, `app/work/page.tsx`)
- **Header:** `INDEX / 02`, `<h1>Work Experience</h1>`, and shadcn `Tabs` (`ALL`, `CARGURUS`, `INTERNSHIPS`) styled cleanly with sharp Matchday borders.
- **Date-Rail shadcn `Timeline` (`components/ui/timeline.tsx`):**
  - Companies separated by hairline rules in a 12-column layout (`3`-column left rail with company name, tenure, and location; `9`-column right rail with composable `Timeline`, `TimelineItem`, `TimelineDot`, `TimelineConnector`, `TimelineContent`).
  - Current role (`Team Lead, International Dealer Growth`) updated to **"Leading a team of 8 engineers, hiring, and mentoring."** with bright square node indicator.
  - **Award Celebration Block:** Under *Senior Software Engineer, International*, render a distinct bordered `RECOGNITION` block with ribbon award icon (`#ebd39c`), bold title `CarGurus "We are collaborative" Award`, and supporting description.
  - Preserves all 4 companies with confirmed locations: **CarGurus** (`Boston, MA`, 4 roles), **Cerner Corporation** (`Kansas City, MO`, Summer 2019), **Indiana Health Information Exchange** (`Indianapolis, IN`, Summer 2018), and **Johnson & Johnson Vision Care** (`Jacksonville, FL`, Summer 2017).

### Page 3: Education (`/education`, `app/education/page.tsx`)
- **Header (`border-b border-white/20`, 12-column split):**
  - Left (`8` cols): `INDEX / 03`, `<h1>Education</h1>`, subtitle `Purdue University — B.S. in Computer Science (Software Development & Database/Information Systems)`.
  - Right (`4` cols): `CLASS OF MAY 2020 · WEST LAFAYETTE, IN` (strictly graduation date & location).
- **Campus Life Row (`12`-column split `3 / 9`):**
  - Dedicated `CAMPUS LIFE` label + narrative highlighting President of [Purdue Hackers](https://purduehackers.com), IEEE bioengineering, Mackey Arena basketball games, and campus community.
- **Coursework Index (shadcn `Accordion`):**
  - Two collapsible sections: **Computer Science Coursework (17)** (default open) and **Mathematics, Science & Electives (15)** (default collapsed), rendering crisp 2-column code + course title rows.

### Curated Photo Set (`public/images/photos/`)
All 9 source files from `/Users/kunalsinha/Downloads/` will be converted locally using macOS `sips` (to decode `.heic` to temporary JPEG first, since stock npm `sharp` binaries do not bundle HEVC/HEIF decoders) followed by `sharp` (auto-rotate via `.rotate()`, EXIF stripped by default, resized to max 1400px, WebP quality ~80) into `public/images/photos/*.webp`:

| Target File | Role | Source Filename | Caption / Location |
|---|---|---|---|
| `solo-granada.webp` | Solo rotator #1 | `Lydia-Kunal-IsaMolinafotografía075.jpg` | Granada, Spain |
| `solo-tokyo.webp` | Solo rotator #2 | `96CE1509-AED6-4365-AD9C-5C7EF2C74E76.jpg` | Tokyo, Japan |
| `solo-boston.webp` | Solo rotator #3 | `PXL_20220708_225612732.PORTRAIT.jpg` | Boston Harbor |
| `solo-kyoto.webp` | Solo rotator #4 | `PXL_20241017_002538823.MP.jpg` | Arashiyama, Kyoto |
| `solo-hakone.webp` | Solo rotator #5 | `PXL_20241011_040057544.MP~2.jpg` | Lake Ashi, Hakone |
| `gallery-tokyo.webp` | Gallery 01 | `Facetune_24-10-2024-16-17-33.heic` | Tokyo, Japan — Walking through Shibuya at dusk with Lydia |
| `gallery-granada.webp` | Gallery 02 | `Lydia-Kunal-IsaMolinafotografía023.jpg` | Granada, Spain — Getting engaged in Granada |
| `gallery-machu-picchu.webp` | Gallery 03 | `PXL_20250819_194922461.jpg` | Machu Picchu, Peru — Early morning above the valley |
| `gallery-santorini.webp` | Gallery 04 | `DSCF3763.JPG` | Santorini, Greece — Late afternoon over the caldera |

### Component & Dependency Changes
- **Add:** `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-slot`, `@radix-ui/react-separator`.
- **Add shadcn config & primitives:** `components.json`, `lib/utils.ts` (`cn`), `components/ui/button.tsx`, `components/ui/tabs.tsx`, `components/ui/accordion.tsx`, `components/ui/dialog.tsx`, `components/ui/separator.tsx`, `components/ui/timeline.tsx`.
- **Remove unused leftovers:** `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx`, `mdx-components.jsx`, `jsconfig.json` (replaced by `tsconfig.json`), unused template styles (`.diff`, `.btn`, `.input`, `.timeline-wrapper`, `--background-image-noise`) from `styles/globals.css`.
- **Keep FontAwesome OR standardize icons:** Replace FontAwesome brand/solid icons in `components/footer.tsx` with clean inline brand SVGs (GitHub, LinkedIn, X/Twitter) + `lucide-react` (`FileText`, `Award`, `X`, etc.), removing the 4 `@fortawesome/*` packages to cut bundle size and keep one consistent icon system. *(Builder call — noted here for user awareness.)*

### Testing & Verification Plan
- **Unit tests (Vitest + React Testing Library):**
  - Update `app/page.test.tsx` (hero headline, team of eight / CarGurus copy, Work Experience & Education links, solo portrait rotator dots, contact-sheet gallery).
  - Update `components/footer.test.tsx` (copyright year + accessible GitHub/LinkedIn/Twitter/Resume links).
  - Add `app/work/page.test.tsx` (filter tabs switching between All / CarGurus / Internships, 8 engineers bullet, Recognition award block).
  - Add `app/education/page.test.tsx` (Purdue heading, Class of May 2020, Campus Life / Purdue Hackers separation, Accordion expand/collapse).
- **E2E tests (Playwright `tests/navigation.spec.ts`):**
  - Verify navigation across `/`, `/work`, `/education` (both via header nav and Home CTA buttons), `/home` → `/` redirect, Work filter tabs, Education accordion toggle, photo lightbox open/close with `Escape`, and footer links.
- **Checks:** `npx tsc --noEmit`, `npm run lint`, `npm run test`, `npm run build`, `npx playwright test`, and `npm audit` (0 vulnerabilities).

## 6. Left to the Builder

- Exact crossfade duration (default ~4.5s / 600ms transition) and `object-position` focal points for each of the 9 WebP images after inspecting cropped results.
- Exact `next.config.ts` / `tsconfig.json` compiler options aligned with Next.js 16 defaults.
- Exact internal sub-component split (e.g., whether `WorkTimelineSection` is its own client component imported by `app/work/page.tsx` so pages stay Server Components by default).
- Removing `public/images/Avatar.svg` vs keeping it only as `public/favicon.svg` (keep `public/favicon.svg` intact so browser tab icon still works!).
