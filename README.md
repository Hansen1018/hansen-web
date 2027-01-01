# Hansen Web · Personal Site

> [English](./README.md) · [中文](./README.zh-CN.md)

Personal portfolio built with **Next.js 16 App Router + React 19 + TypeScript**, styled with **Tailwind CSS v4 + shadcn/ui** on a neutral design-token layer. Static export, light and dark themes, scroll-spy navigation, typewriter hero, a live Hugo blog feed, and a selected-work grid.

**Live**: https://hansendong.top

---

## Preview

| Desktop | Mobile |
| --- | --- |
| ![Desktop full page](./screenshots/desktop-full.png) | ![Mobile full page](./screenshots/mobile-full.png) |

Desktop hero (above the fold):

![Desktop hero](./screenshots/desktop-hero.png)

Selected projects:

![Selected projects](./screenshots/desktop-projects.png)

Mobile menu drawer:

![Mobile menu open](./screenshots/mobile-menu-open.png)

---

## Features

- **Next.js App Router** with `output: 'export'` — a pure static site, zero runtime cost
- **React 19** server components by default; client JS only where interaction needs it
- **TypeScript strict** — full type safety across data, hooks and components
- **Tailwind CSS v4 + shadcn/ui** — `new-york` style, neutral base color, `data-slot` primitives (`Button`, `Card`, `Badge`, `Separator`, `Sheet`, `Tooltip`), Radix UI, `class-variance-authority`, lucide icons
- **Design tokens** — `tokens.json` is the single source; `scripts/build-tokens.mjs` emits `src/styles/tokens.generated.css` and `src/styles/tailwind-theme.generated.css`; `npm run check:tokens` fails when the generated files are stale. The palette is shared with the blog theme **[hugo-theme-quire](https://github.com/Hansen1018/hugo-theme-quire)**
- **Light and dark themes** — `:root` carries the dark palette, `[data-theme="light"]` overrides it. An inline script in `layout.tsx` sets `data-theme` before first paint from `localStorage` (or the system preference); `ThemeToggle` persists the choice. The light page canvas uses `--muted` with a 480px top gradient back to `--background`
- **Scroll-spy** — a single `IntersectionObserver` drives `SideNav` (desktop) and `MobileMenu` (mobile) through `NavController`
- **Hero typewriter** — a `type → pause → delete` state machine with a `prefers-reduced-motion` guard
- **Live blog feed** — client-side `fetch()` of `https://blog.hansendong.top/index.json` with `cache: "no-store"`, 5 min polling and a `visibilitychange` refresh; no build-time sync
- **Projects grid** — selected-work cards from `src/data/profile/projects.ts`; featured cards span the full row, covers fall back to the title initial on error. Current entries: `celadon-theme`, `hugo-theme-quire`, `hugo-theme-lumenveil`, `hansen-web`
- **Open Graph + JSON-LD** — metadata API, `Person` + `WebSite` + `WebPage` structured data, canonical URL, sitemap, robots and `llms.txt`
- **Responsive** — mobile drawer, fluid layout, reduced-motion support

## Tech Stack

| Layer | Tool | Version |
| --- | --- | --- |
| Framework | Next.js (App Router, `output: 'export'`) | 16.x |
| UI | React + react-dom | 19.x |
| Language | TypeScript (strict) | — |
| Styling | Tailwind CSS v4 + shadcn/ui (new-york, neutral) | 4.x |
| Primitives | radix-ui, class-variance-authority, lucide-react | — |
| Tokens | `tokens.json` → `scripts/build-tokens.mjs` | — |
| OG image | `sharp` (SVG → PNG) | — |
| Blog feed | Hugo `index.json` (live fetch, CORS-enabled) | — |
| Testing | Vitest + @testing-library/react + jsdom | 5.x / 16.x |
| Deploy | `rsync` → `/var/www/hansen-web/` via `deploy.sh` | — |

## Quick Start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # static export to out/
npm test             # vitest run (123 tests)
npm run type-check   # tsc --noEmit
npm run check:tokens # fail if generated token CSS is stale
```

`npm run build` runs one prebuild step first:

```
prebuild
└── scripts/gen-og.mjs          # public/og.svg → public/og.png (1200×630)
```

## Project Structure

```text
hansen-web/
├── package.json
├── next.config.mjs            # output: 'export' + images.unoptimized
├── tsconfig.json              # strict mode, @/* path alias
├── components.json            # shadcn/ui config (new-york, neutral)
├── tokens.json                # design tokens shared with hugo-theme-quire
├── vitest.config.ts           # jsdom env, alias @ → ./src, setup file
├── deploy.sh                  # atomic replace + healthcheck + blog handover
├── public/                    # favicon, og.svg / og.png, llms.txt, robots, sitemap
├── screenshots/               # README preview images
├── scripts/
│   ├── build-tokens.mjs       # tokens.json → generated CSS (+ --check)
│   ├── gen-og.mjs             # SVG → PNG (prebuild hook)
│   ├── capture-previews.mjs
│   └── verify-*.mjs / audit-*.mjs
├── src/
│   ├── app/
│   │   ├── layout.tsx         # metadata, JSON-LD, pre-paint theme script
│   │   ├── page.tsx           # composes the page
│   │   └── globals.css        # Tailwind v4 layers + token imports + base rules
│   ├── components/
│   │   ├── NavController.tsx          # client — scroll-spy hub
│   │   ├── SideNav.tsx                # server — presentational
│   │   ├── MobileMenu.tsx             # client — Sheet drawer
│   │   ├── SectionShell.tsx           # client — IntersectionObserver fade-in
│   │   ├── BackgroundLayer.tsx        # server — light/dark canvas and top fade
│   │   ├── HeroSection.tsx            # client — typewriter + scroll pill
│   │   ├── PageContent.tsx            # client — scroll state + section composition
│   │   ├── AboutSection.tsx           # server
│   │   ├── ProjectsSection.tsx        # client — cover image error fallback
│   │   ├── SkillsSection.tsx          # server
│   │   ├── BlogSection.tsx            # client — live feed fetch
│   │   ├── TimelineSection.tsx        # server
│   │   ├── SideHustleSection.tsx      # server
│   │   ├── ContactSection.tsx         # server
│   │   ├── ThemeToggle.tsx            # client — data-theme + localStorage
│   │   ├── socialIcons.ts             # shared SVG paths
│   │   └── ui/                        # shadcn/ui primitives
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       └── tooltip.tsx
│   ├── data/
│   │   └── profile/                   # all content, split per section
│   │       ├── index.ts               # interfaces, identity, socials, navSections
│   │       ├── about.ts
│   │       ├── projects.ts
│   │       ├── skills.ts
│   │       ├── side-hustles.ts
│   │       ├── blog.ts
│   │       └── timeline.ts
│   ├── hooks/
│   │   └── useActiveSection.ts        # scroll-spy state
│   ├── lib/
│   │   └── hue.ts
│   └── styles/
│       ├── motion.css                 # keyframes shared with Tailwind utilities
│       ├── tokens.generated.css       # generated — do not edit
│       └── tailwind-theme.generated.css
└── tests/
    ├── setup.ts
    ├── components/
    │   ├── BlogSection.test.tsx
    │   ├── ContactSection.test.tsx
    │   ├── HeroSection.test.tsx
    │   ├── PageContent.test.tsx
    │   └── SectionShell.test.tsx
    ├── deploy/
    │   ├── blog-handover.test.ts
    │   ├── csp-assert.test.ts
    │   └── csp-escape.test.ts
    └── lib/
        └── hue.test.ts
```

## Architecture

### Server vs client components

App Router uses React Server Components by default. The page is composed in `src/app/page.tsx`:

```
BackgroundLayer → NavController → ThemeToggle → PageContent (Hero, About, Projects, Skills, Blog, Timeline, SideHustle, Contact)
```

| Component | Type | Why |
| --- | --- | --- |
| `BackgroundLayer` | Server | Pure CSS background, zero JS |
| `AboutSection` / `SkillsSection` / `TimelineSection` / `SideHustleSection` / `ContactSection` | Server | Presentational |
| `SideNav` | Server | Presentational, props from the controller |
| `HeroSection` | Client | Typewriter state machine |
| `ProjectsSection` | Client | Cover `onError` fallback |
| `BlogSection` | Client | Live feed fetch + polling |
| `SectionShell` | Client | IntersectionObserver reveal |
| `NavController` | Client | Scroll-spy for both navigations |
| `MobileMenu` | Client | Sheet open state + body scroll lock |
| `PageContent` | Client | Scroll state, composition of sections |
| `ThemeToggle` | Client | `data-theme` + localStorage |
| `ui/separator`, `ui/sheet`, `ui/tooltip` | Client | Radix primitives |

The interactivity layer — scroll-spy, typewriter, drawer, live feed, theme toggle — is the only client JS.

### Design tokens and theming

```bash
node scripts/build-tokens.mjs         # write src/styles/{tokens,tailwind-theme}.generated.css
node scripts/build-tokens.mjs --check # fail if the generated files are stale
```

`tokens.json` holds the shadcn/ui neutral palette for dark and light, the radius scale and the font stacks. The semantic values are kept in sync with the blog theme's `tokens.json` ([`hugo-theme-quire`](https://github.com/Hansen1018/hugo-theme-quire)); blog-only tokens live in `themeOnly` on the theme side.

`:root` is the default dark palette and `[data-theme="light"]` overrides it. `ThemeToggle` writes `localStorage.theme`; the inline script in `layout.tsx` applies the stored (or system) theme before first paint, and `viewport.themeColor` follows the theme as well.

### Scroll-spy

`useActiveSection` in `src/hooks/useActiveSection.ts`:

1. Pick the section whose `rect.top <= 0.3 × innerHeight` has the largest `rect.top`
2. Last-section fallback: if the last section fits inside the viewport, pick it
3. Top fallback: if nothing matched, pick the closest one below the trigger line

`NavController` calls this hook once and feeds `active` + `scrollTo` to both `SideNav` (desktop) and `MobileMenu` (mobile).

### Live blog feed

`BlogSection` fetches `https://blog.hansendong.top/index.json` on mount with `cache: "no-store"`, re-polls every 5 minutes, and refreshes on `visibilitychange`. Nothing is synced at build time, so the portfolio always shows the latest Hugo posts.

## Deploy

```bash
bash deploy.sh
```

`deploy.sh` builds the static export, replaces `/var/www/hansen-web` atomically (the previous tree is swapped out, and `blog/feed.json` is carried over by the blog hand-over step), then runs the post-deploy healthcheck. Caching: hashed CSS/JS chunks are immutable; HTML revalidates hourly. Cloudflare sits in front via NPM.

The security-header check in `deploy.sh` reports a mismatch when the host nginx/Caddy is missing `connect-src` / `font-src` entries for `cdn.jsdelivr.net`; the recommended snippet is in `deploy/nginx-security-headers.conf`.

## License

MIT — see [LICENSE](./LICENSE).
