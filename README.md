# Kunal Sinha's Personal Website

A minimalist personal portfolio built with Next.js, TypeScript, Tailwind CSS v4, and shadcn/ui over a UEFA Champions League stadium backdrop.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19, React Compiler)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling & UI:** [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives + owned `Timeline` component)
- **Icons:** [Lucide](https://lucide.dev/) + inline brand SVGs
- **Testing:** [Vitest](https://vitest.dev/) + Testing Library (unit) and [Playwright](https://playwright.dev/) (E2E)
- **Deployment:** [Netlify](https://www.netlify.com/)

## Project Structure

- `app/`: App Router pages, layout, and unit tests (`layout.tsx`, `page.tsx`, `work/page.tsx`, `education/page.tsx`).
- `components/`: Shared UI (`site-header.tsx`, `footer.tsx`, `solo-portrait-rotator.tsx`, `home-gallery.tsx`, `photo-lightbox.tsx`, `work-timeline.tsx`, `coursework-accordion.tsx`) and shadcn/ui primitives under `components/ui/`.
- `data/`: Typed content modules (`work.ts`, `education.ts`, `photos.ts`).
- `styles/`: Tailwind v4 theme variables and high-contrast stadium scrim in `globals.css`.
- `public/`: Optimized WebP photos (`public/images/photos/`), stadium background (`bg2.webp`), and favicon (`favicon.svg`).
- `tests/`: Playwright end-to-end tests (`navigation.spec.ts`).

## Local Development

### Prerequisites

- **Node.js:** 26+ (Active LTS, pinned in `.nvmrc`)

### Commands

```bash
npm ci               # Install locked dependencies
npm run dev          # Start local Next.js dev server
npm run lint         # Run ESLint (flat config + TypeScript rules)
npx tsc --noEmit     # Type-check
npm run test         # Run Vitest unit tests
npm run build        # Production build
npm run test:e2e     # Run Playwright E2E tests
```

## Deployment

Configured for Netlify via `netlify.toml`:
- **Build Command:** `npm run build`
- **Publish Directory:** `.next`
- **Node Version:** `.nvmrc` (`26`)
