# Matchday Programme Personal Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Kunal Sinha's personal website in the Matchday Programme (Swiss Grid) aesthetic using TypeScript and shadcn/ui, integrating 9 optimized personal photos, an owned shadcn `Timeline`, interactive `Tabs`/`Accordion`/`Dialog` primitives, and WCAG AA+ contrast over the UEFA Champions League stadium backdrop.

**Architecture:** Migrate the Next.js 16 App Router site from JavaScript/MDX to TypeScript with typed content modules (`data/work.ts`, `data/education.ts`, `data/photos.ts`) and owned shadcn/ui components (`components/ui/*`) styled on Tailwind CSS v4. Keep page files (`app/page.tsx`, `app/work/page.tsx`, `app/education/page.tsx`) as Server Components importing focused client islands for interactive state (`SiteHeader`, `SoloPortraitRotator`, `PhotoLightbox`, `WorkTimeline`, `CourseworkAccordion`).

**Tech Stack:** Next.js 16.5 (App Router, React 19, React Compiler), TypeScript, Tailwind CSS v4, shadcn/ui + Radix UI primitives, `lucide-react`, `sharp` + macOS `sips`, Vitest 5 + Testing Library, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-18-matchday-programme-redesign-design.md`

## Global Constraints

- Node.js `>=26.0.0` (`.nvmrc` pinned to `26`); `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run test`, `npm run build`, `npx playwright test`, and `npm audit` (0 vulnerabilities) must all pass.
- Preserve existing routes `/`, `/work`, `/education`, and permanent redirect `/home` → `/` in `next.config.ts`.
- Keep `public/images/bg2.webp` as the fixed stadium backdrop and `public/favicon.svg` as the browser favicon.
- Enforce WCAG AA+ contrast (≥ 4.5:1; no `stone-500` or darker grays for text) using `#faf8f4`/`#ffffff` primary, `#e6e3dc` body, `#d8d5ce`/`#c8c4bc` metadata, and `#ebd39c` exclusively for award recognition.
- No AI/SaaS clichés: no blue-to-emerald gradient text, no pulsing status pills, no KPI stat cards, no tag soup under jobs, no text overlaid on photos.
- Strip all EXIF metadata from the 9 personal photos during WebP conversion (`≤ 1400px`, ~80 quality).
- Footer social links must keep accessible `aria-label` attributes (`GitHub`, `LinkedIn`, `Twitter`, `Resume`).

## Review Focus

1. **`prefers-reduced-motion: reduce` on solo portrait rotator:** Visitors with reduced motion enabled must not experience automatic image crossfading, while still being able to switch portraits manually via the indicator dots. (Pinned by test in Task 3.)
2. **Keyboard dismissal & focus handling in the photo lightbox:** Clicking any solo portrait or contact-sheet photo opens the Radix `Dialog`, and pressing `Escape` or activating the Close button closes it cleanly without leaving broken state. (Pinned by tests in Task 3 & Task 6.)
3. **Active navigation state across routes:** Visiting `/`, `/work`, or `/education` must mark the matching header link with `aria-current="page"` and highlight only that route. (Pinned by test in Task 2.)
4. **Work Experience filter tabs resetting cleanly without losing company metadata:** Switching between `ALL`, `CARGURUS`, and `INTERNSHIPS` must show only the matching employers while preserving locations, dates, the 8-engineer bullet, and the Recognition award block. (Pinned by test in Task 4.)
5. **EXIF stripping and non-zero dimensions on converted WebP photos:** Every generated file in `public/images/photos/*.webp` must exist, be valid WebP with `exif === undefined`, and stay under 300 KB. (Pinned by verification step in Task 1.)

---

## File Structure

- **Config & Tooling:** `tsconfig.json`, `next.config.ts` (replaces `next.config.js`), `vitest.config.ts` (replaces `vitest.config.js`), `vitest-setup.tsx` (replaces `vitest-setup.jsx`), `playwright.config.ts` (replaces `playwright.config.js`), `components.json`, `eslint.config.mjs`, `package.json`, `lib/utils.ts`. Remove `jsconfig.json`, `mdx-components.jsx`, `app/work/page.mdx`, `app/education/page.mdx`, `public/images/Avatar.svg`.
- **Photos (`public/images/photos/`):** `solo-granada.webp`, `solo-tokyo.webp`, `solo-boston.webp`, `solo-kyoto.webp`, `solo-hakone.webp`, `gallery-tokyo.webp`, `gallery-granada.webp`, `gallery-machu-picchu.webp`, `gallery-santorini.webp`.
- **Typed Data (`data/`):** `data/photos.ts`, `data/work.ts`, `data/education.ts`.
- **shadcn/ui Primitives (`components/ui/`):** `button.tsx`, `tabs.tsx`, `accordion.tsx`, `dialog.tsx`, `separator.tsx`, `timeline.tsx`.
- **Feature Components (`components/`):** `site-header.tsx`, `footer.tsx`, `photo-lightbox.tsx`, `solo-portrait-rotator.tsx`, `home-gallery.tsx`, `work-timeline.tsx`, `coursework-accordion.tsx`.
- **Pages & Styles:** `styles/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/work/page.tsx`, `app/education/page.tsx`.
- **Tests:** `components/site-header.test.tsx`, `components/footer.test.tsx`, `app/page.test.tsx`, `app/work/page.test.tsx`, `app/education/page.test.tsx`, `tests/navigation.spec.ts`.

---

### Task 1: TypeScript Foundation, shadcn/ui Primitives, Data Modules & Optimized Photos

**Files:**
- Create: `tsconfig.json`, `components.json`, `lib/utils.ts`, `next.config.ts`, `vitest.config.ts`, `vitest-setup.tsx`, `playwright.config.ts`
- Create: `components/ui/button.tsx`, `components/ui/tabs.tsx`, `components/ui/accordion.tsx`, `components/ui/dialog.tsx`, `components/ui/separator.tsx`, `components/ui/timeline.tsx`
- Create: `data/photos.ts`, `data/work.ts`, `data/education.ts`
- Create: `public/images/photos/*.webp` (9 files listed in Spec Section 5)
- Modify: `package.json`, `package-lock.json`, `eslint.config.mjs`
- Delete: `jsconfig.json`, `next.config.js`, `vitest.config.js`, `vitest-setup.jsx`, `playwright.config.js`

**Interfaces:**
- Produces:
  - `lib/utils.ts`: `cn(...inputs: ClassValue[]): string`
  - `components/ui/button.tsx`: `Button`, `buttonVariants` (`variant: 'default' | 'outline' | 'ghost'`, `size: 'default' | 'sm' | 'icon'`, `asChild?: boolean`)
  - `components/ui/tabs.tsx`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`
  - `components/ui/accordion.tsx`: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
  - `components/ui/dialog.tsx`: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogClose`
  - `components/ui/separator.tsx`: `Separator`
  - `components/ui/timeline.tsx`: `Timeline`, `TimelineItem`, `TimelineConnector`, `TimelineDot` (`active?: boolean`), `TimelineContent`
  - `data/photos.ts`: `PhotoItem` interface (`id`, `src`, `alt`, `location`, `caption`, `objectPosition`), `SOLO_PORTRAITS: readonly PhotoItem[]` (5 items), `GALLERY_PHOTOS: readonly PhotoItem[]` (4 items)
  - `data/work.ts`: `WorkAward`, `WorkRole`, `WorkCompany` (`group: 'cargurus' | 'internships'`), `WORK_EXPERIENCE: readonly WorkCompany[]`
  - `data/education.ts`: `CourseItem` (`code`, `title`), `EDUCATION_INFO`, `CS_COURSES: readonly CourseItem[]` (17 items), `OTHER_COURSES: readonly CourseItem[]` (15 items)

- [ ] **Step 1: Install TypeScript, shadcn/ui, Radix, and Lucide dependencies; remove unused MDX and FontAwesome packages**

Update `package.json` to add `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-tabs`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-slot`, `@radix-ui/react-separator` in `dependencies`, and `typescript`, `@types/react`, `@types/react-dom`, `@types/node` in `devDependencies`. Remove `@fortawesome/*`, `@next/mdx`, `@mdx-js/*`, `@types/mdx`. Run `npm install` and `npm audit`.
Expected: `npm audit` exits 0 with `found 0 vulnerabilities`.

- [ ] **Step 2: Configure TypeScript, Next.js, Vitest, Playwright, ESLint, and shadcn**

Create `tsconfig.json` (`strict: true`, `paths: { "@/*": ["./*"] }`, Next.js plugin), `next.config.ts` (keeping `reactCompiler: true` and `/home` → `/` permanent redirect), `vitest.config.ts` (pointing to `./vitest-setup.tsx` and `@` alias via `import.meta.dirname`), `vitest-setup.tsx` (mocking `next/image`, `next/link`, `next/navigation` default `usePathname` returning `'/'`), `playwright.config.ts`, `components.json` (`tsx: true`, Tailwind v4 CSS path `styles/globals.css`), and `lib/utils.ts` exporting `cn`. Update `eslint.config.mjs` to include `eslint-config-next/typescript` alongside `core-web-vitals`. Remove superseded `.js`/`.jsx` config files and `jsconfig.json`.

- [ ] **Step 3: Implement owned shadcn/ui primitives in `components/ui/`**

Create `button.tsx`, `tabs.tsx`, `accordion.tsx`, `dialog.tsx`, `separator.tsx`, and `timeline.tsx` styled with Matchday Programme sharp hairline tokens (`border-white/20`, crisp high-contrast states, focus-visible rings). `Timeline` renders semantic `<ol>`/`<li>` markup with `TimelineDot` highlighting `active` entries in `#ffffff` and prior entries in `#c8c4bc`.

- [ ] **Step 4: Convert the 9 curated source photos from `/Users/kunalsinha/Downloads/` to EXIF-stripped WebP in `public/images/photos/`**

Decode `Facetune_24-10-2024-16-17-33.heic` via macOS `sips` to a temporary JPEG, then process all 9 files from Spec Section 5 through `sharp(src).rotate().resize(1400, 1400, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 })` into `public/images/photos/<target>.webp`.

Verify with a Node `sharp` inspection command that all 9 files exist, have `format === 'webp'`, `exif === undefined`, and file size `< 300 KB`.

- [ ] **Step 5: Create typed data modules `data/photos.ts`, `data/work.ts`, and `data/education.ts`**

Populate exact copy and confirmed company locations from Spec Section 5 (`CarGurus — Boston, MA` with "Leading a team of 8 engineers, hiring, and mentoring." and `CarGurus "We are collaborative" Award`, `Cerner Corporation — Kansas City, MO`, `Indiana Health Information Exchange — Indianapolis, IN`, `Johnson & Johnson Vision Care — Jacksonville, FL`, all 17 CS courses and 15 other courses, and the 9 WebP photo entries with tuned `objectPosition`).

- [ ] **Step 6: Verify TypeScript compilation of foundation modules and commit**

Run: `npx tsc --noEmit` (or check after Task 2 if existing `.jsx` app files haven't been converted yet; confirm new `.ts`/`.tsx` files have 0 TS errors).
Commit: `chore: set up TypeScript, shadcn/ui primitives, data modules, and WebP photos`

---

### Task 2: Global Matchday Shell — Layout, Header, Footer & High-Contrast Styles

**Files:**
- Create: `components/site-header.tsx`, `components/footer.tsx`, `app/layout.tsx`, `components/site-header.test.tsx`, `components/footer.test.tsx`
- Modify: `styles/globals.css`
- Delete: `components/footer.jsx`, `components/footer.test.jsx`, `app/layout.jsx`

**Interfaces:**
- Consumes: `lib/utils.ts` (`cn`)
- Produces:
  - `components/site-header.tsx`: `SiteHeader()` (Client Component using `usePathname()`)
  - `components/footer.tsx`: `Footer()` (Server Component with accessible `GitHub`, `LinkedIn`, `Twitter`, `Resume` icon links)
  - `app/layout.tsx`: `metadata`, `RootLayout({ children })` loading `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) via `next/font/google`

- [ ] **Step 1: Write failing unit tests for `SiteHeader` and `Footer`**

In `components/site-header.test.tsx`:
- Renders `KUNAL SINHA` brand link pointing to `/` and nav links `01 Home` (`/`), `02 Work` (`/work`), `03 Education` (`/education`).
- When `usePathname()` returns `'/work'`, marks the Work link with `aria-current="page"` and does not set `aria-current` on Home or Education.
- Renders `BOS · 42.36° N`.

In `components/footer.test.tsx`:
- Renders copyright text with current year and `Kunal Sinha`.
- Renders accessible icon links with labels `GitHub`, `LinkedIn`, `Twitter`, and `Resume` and exact `href` values (`https://github.com/KunalSinha7/`, `https://www.linkedin.com/in/kunalsinha98/`, `https://twitter.com/sinhaRMA`, `https://drive.google.com/open?id=1Ug2UJG2EeNNkOuP84khJy2Krdp5IG_hv`).

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run components/site-header.test.tsx components/footer.test.tsx`
Expected: FAIL because `site-header.tsx` does not exist and `footer.tsx` is not yet updated.

- [ ] **Step 3: Update `styles/globals.css` and implement `SiteHeader`, `Footer`, and `app/layout.tsx`**

- Clean `styles/globals.css`: remove unused `.diff`, `.btn`, `.input`, `.markdown`, `.timeline-wrapper`, and `--background-image-noise`; configure `@theme` with `--font-sans: var(--font-inter), ...` and `--font-mono: var(--font-jetbrains-mono), ...`; define `.a11y-stadium-scrim` with dual radial + vertical dark-navy overlay (`rgba(6, 10, 19, 0.88)` across the reading column) and `font-size-adjust: from-font` on `body`.
- Implement `components/site-header.tsx` with `max-w-5xl`, `border-b border-white/15 bg-[#060a13]/65 backdrop-blur-md`, `aria-current="page"` on active route.
- Implement `components/footer.tsx` with inline SVG brand icons for GitHub, LinkedIn, X/Twitter and `FileText` from `lucide-react` for Resume.
- Implement `app/layout.tsx` replacing `app/layout.jsx` with `Inter` + `JetBrains_Mono`, fixed `bg2.webp` (`preload`), `.a11y-stadium-scrim`, `SiteHeader`, `<main>`, and `Footer`. Delete legacy `app/layout.jsx`, `components/footer.jsx`, `components/footer.test.jsx`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run components/site-header.test.tsx components/footer.test.tsx`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit**

```bash
git add styles/globals.css app/layout.tsx components/site-header.tsx components/site-header.test.tsx components/footer.tsx components/footer.test.tsx
git rm app/layout.jsx components/footer.jsx components/footer.test.jsx
git commit -m "feat: add Matchday Programme layout, header, icon footer, and high-contrast styles"
```

---

### Task 3: Home Page — Hero, Auto-Rotating Solo Portraits, Contact Sheet & Lightbox

**Files:**
- Create: `components/photo-lightbox.tsx`, `components/solo-portrait-rotator.tsx`, `components/home-gallery.tsx`, `app/page.tsx`, `app/page.test.tsx`
- Delete: `app/page.jsx`, `app/page.test.jsx`

**Interfaces:**
- Consumes: `data/photos.ts` (`PhotoItem`, `SOLO_PORTRAITS`, `GALLERY_PHOTOS`), `components/ui/dialog.tsx`, `components/ui/button.tsx`
- Produces:
  - `components/photo-lightbox.tsx`: `PhotoLightbox({ photo, onOpenChange }: { photo: PhotoItem | null; onOpenChange: (open: boolean) => void })`
  - `components/solo-portrait-rotator.tsx`: `SoloPortraitRotator({ photos }: { photos: readonly PhotoItem[] })`
  - `components/home-gallery.tsx`: `HomeGallery({ photos }: { photos: readonly PhotoItem[] })`
  - `app/page.tsx`: `HomePage()` (Server Component)

- [ ] **Step 1: Write failing unit tests in `app/page.test.tsx`**

Test cases:
- Renders `<h1>` containing `Hi, I’m Kunal. I’m a software developer, tech enthusiast, and team lead at CarGurus.`
- Renders body copy mentioning `team of eight engineers`, `International Dealer Growth`, `Purdue Hackers`, `Lydia`, and `#HALAMADRID`.
- Renders primary CTA links `Work Experience` (`/work`) and `Education` (`/education`).
- Renders 5 solo portrait indicator buttons (`role="tab"`), switches active portrait location label when clicking a dot, and does not auto-advance when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`.
- Renders `INDEX / 02 — AWAY FROM THE DESK WITH LYDIA` with all 4 gallery photos (including `Getting engaged in Granada`) and opens/closes the `Dialog` lightbox when a photo is clicked and dismissed.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run app/page.test.tsx`
Expected: FAIL because new components and `app/page.tsx` do not exist yet.

- [ ] **Step 3: Implement `PhotoLightbox`, `SoloPortraitRotator`, `HomeGallery`, and `app/page.tsx`**

- `PhotoLightbox`: wraps shadcn `Dialog` (`DialogContent`, `DialogTitle`, `DialogDescription`) displaying the selected photo (`object-contain`), caption/location header, and accessible Close button (`Escape` supported natively by Radix Dialog).
- `SoloPortraitRotator`: renders stacked `next/image` frames (`aspect-[4/5]`, `fetchPriority="high"` + `preload` on index `0`), crossfades every `4500ms` unless hovered, focused, lightbox is open, or `prefers-reduced-motion: reduce` matches; renders location caption and `role="tablist"` dots; clicking opens `PhotoLightbox`.
- `HomeGallery`: renders the `INDEX / 02 — AWAY FROM THE DESK WITH LYDIA` 4-frame `4/5` contact sheet with below-image `location`, `01`..`04` frame numbers, and `caption`; clicking any frame opens `PhotoLightbox`.
- `app/page.tsx`: Server Component assembling the 12-column Matchday hero (`8/4` split with `border-t border-b border-white/20`), `Button asChild` links to `/work` and `/education`, `SoloPortraitRotator`, and `HomeGallery`. Delete legacy `app/page.jsx` and `app/page.test.jsx`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run app/page.test.tsx`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit**

```bash
git add components/photo-lightbox.tsx components/solo-portrait-rotator.tsx components/home-gallery.tsx app/page.tsx app/page.test.tsx
git rm app/page.jsx app/page.test.jsx
git commit -m "feat: redesign Home page with Matchday hero, rotating portraits, and photo contact sheet"
```

---

### Task 4: Work Experience Page — shadcn Tabs, Date-Rail Timeline & Award Recognition

**Files:**
- Create: `components/work-timeline.tsx`, `app/work/page.tsx`, `app/work/page.test.tsx`
- Delete: `app/work/page.mdx`

**Interfaces:**
- Consumes: `data/work.ts` (`WorkCompany`, `WORK_EXPERIENCE`), `components/ui/tabs.tsx`, `components/ui/timeline.tsx`
- Produces:
  - `components/work-timeline.tsx`: `WorkTimeline({ companies }: { companies: readonly WorkCompany[] })`
  - `app/work/page.tsx`: `metadata` (`title: 'Work Experience'`), `WorkPage()` (Server Component)

- [ ] **Step 1: Write failing unit tests in `app/work/page.test.tsx`**

Test cases:
- Renders `INDEX / 02` and `<h1>Work Experience</h1>`.
- Renders all 4 companies with their confirmed locations (`CarGurus` / `Boston, MA`, `Cerner Corporation` / `Kansas City, MO`, `Indiana Health Information Exchange` / `Indianapolis, IN`, `Johnson & Johnson Vision Care` / `Jacksonville, FL`).
- Renders `Leading a team of 8 engineers, hiring, and mentoring.` under `Team Lead, International Dealer Growth`.
- Renders the celebratory Recognition block with `Recognition` eyebrow and `CarGurus "We are collaborative" Award`.
- Clicking the `CARGURUS` tab displays only CarGurus; clicking `INTERNSHIPS` displays Cerner, IHIE, and J&J while hiding CarGurus; clicking `ALL` restores all 4.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run app/work/page.test.tsx`
Expected: FAIL because `app/work/page.tsx` does not exist yet.

- [ ] **Step 3: Implement `WorkTimeline` and `app/work/page.tsx`**

- `WorkTimeline`: Client Component using shadcn `Tabs` (`ALL`, `CARGURUS`, `INTERNSHIPS`) and rendering each matching company in a 12-column date-rail grid (`3` cols company/tenure/location, `9` cols shadcn `Timeline`, `TimelineItem`, `TimelineDot`, `TimelineConnector`, `TimelineContent`), with `Award` icon from `lucide-react` in `#ebd39c` inside the bordered `Recognition` callout when `role.award` is present.
- `app/work/page.tsx`: Server Component exporting `metadata` and rendering `<WorkTimeline companies={WORK_EXPERIENCE} />`. Delete `app/work/page.mdx`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run app/work/page.test.tsx`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit**

```bash
git add components/work-timeline.tsx app/work/page.tsx app/work/page.test.tsx
git rm app/work/page.mdx
git commit -m "feat: rebuild Work Experience with shadcn Timeline, filter tabs, and award block"
```

---

### Task 5: Education Page — Purdue Header, Campus Life Row & Coursework Accordion

**Files:**
- Create: `components/coursework-accordion.tsx`, `app/education/page.tsx`, `app/education/page.test.tsx`
- Delete: `app/education/page.mdx`, `mdx-components.jsx`, `public/images/Avatar.svg`

**Interfaces:**
- Consumes: `data/education.ts` (`CourseItem`, `EDUCATION_INFO`, `CS_COURSES`, `OTHER_COURSES`), `components/ui/accordion.tsx`
- Produces:
  - `components/coursework-accordion.tsx`: `CourseworkAccordion({ csCourses, otherCourses }: { csCourses: readonly CourseItem[]; otherCourses: readonly CourseItem[] })`
  - `app/education/page.tsx`: `metadata` (`title: 'Education'`), `EducationPage()` (Server Component)

- [ ] **Step 1: Write failing unit tests in `app/education/page.test.tsx`**

Test cases:
- Renders `INDEX / 03`, `<h1>Education</h1>`, `Purdue University — B.S. in Computer Science`, and `CLASS OF MAY 2020 · WEST LAFAYETTE, IN` (confirming `Purdue Hackers` is NOT inside the graduation subtitle).
- Renders a dedicated `Campus Life` section containing a link to `https://purduehackers.com` (`Purdue Hackers`), IEEE, and Mackey Arena.
- Renders shadcn `Accordion` triggers for `Computer Science Coursework` (`17`) open by default (showing `CS 18000`) and `Mathematics, Science & Electives` (`15`) collapsed by default, and reveals `MA 26500` when the second trigger is clicked.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run app/education/page.test.tsx`
Expected: FAIL because `app/education/page.tsx` does not exist yet.

- [ ] **Step 3: Implement `CourseworkAccordion` and `app/education/page.tsx`, and clean up legacy MDX/Avatar files**

- `CourseworkAccordion`: Client Component wrapping shadcn `Accordion` (`type="multiple"`, `defaultValue={['cs']}`) rendering crisp 2-column monospace course code + title rows.
- `app/education/page.tsx`: Server Component exporting `metadata` and rendering the 12-column header, dedicated `Campus Life` row, and `CourseworkAccordion`.
- Remove `app/education/page.mdx`, `mdx-components.jsx`, and unused `public/images/Avatar.svg` (keep `public/favicon.svg` intact).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run app/education/page.test.tsx`
Expected: PASS (all tests green).

- [ ] **Step 5: Commit**

```bash
git add components/coursework-accordion.tsx app/education/page.tsx app/education/page.test.tsx
git rm app/education/page.mdx mdx-components.jsx public/images/Avatar.svg
git commit -m "feat: rebuild Education page with Campus Life section and shadcn Accordion"
```

---

### Task 6: Playwright E2E Suite, README Refresh & Full Verification

**Files:**
- Create: `tests/navigation.spec.ts`
- Modify: `README.md`
- Delete: `tests/navigation.spec.js`

**Interfaces:**
- Consumes: Live Next.js app served by Playwright `webServer` at `http://localhost:3000`

- [ ] **Step 1: Write expanded E2E suite in `tests/navigation.spec.ts` and remove `tests/navigation.spec.js`**

Cover:
- Navigation between `/`, `/work`, and `/education` via both Home CTA buttons and top `SiteHeader` links (asserting `h1` text and `aria-current="page"`).
- Permanent redirect `/home` → `/`.
- Work Experience filter tabs (`CARGURUS` hides `Cerner Corporation`; `INTERNSHIPS` shows `Cerner Corporation`; `ALL` shows all 4 + `CarGurus "We are collaborative" Award`).
- Education accordion toggling (`Mathematics, Science & Electives` expands to reveal `MA 26500`).
- Photo lightbox interaction on `/` (clicking a gallery photo opens `[role="dialog"]`, pressing `Escape` closes it).
- Footer visibility and `footer a[aria-label="GitHub"]` `href`.

- [ ] **Step 2: Update `README.md` tech stack & project structure**

Reflect TypeScript, shadcn/ui, Lucide icons, and the `data/` + `components/ui/` structure cleanly.

- [ ] **Step 3: Run full verification suite fresh**

Run in order:
- `npx tsc --noEmit` → Expected: exit 0, 0 errors
- `npm run lint` → Expected: exit 0, 0 errors, 0 warnings
- `npm run test` → Expected: all test files pass
- `npm run build` → Expected: exit 0, static routes `/`, `/_not-found`, `/education`, `/work` built cleanly
- `npx playwright test --reporter=list` → Expected: all E2E tests pass
- `npm audit` → Expected: `found 0 vulnerabilities`

- [ ] **Step 4: Commit**

```bash
git add tests/navigation.spec.ts README.md
git rm tests/navigation.spec.js
git commit -m "test: expand Playwright E2E coverage and update README for redesign"
```
