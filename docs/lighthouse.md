# Lighthouse: before and after (Phase 4)

Measured on 23 Dec 2026 with Lighthouse 12.6.1 and headless Chrome, against local production builds (`next build && next start`).

- **Before:** `main` @ 82eee3a (the Ember redesign with Zox, which is not yet deployed).
- **After:** this branch.

Scores are the median of 3 runs unless a row says otherwise. Each cell reads performance / accessibility / best practices / SEO.

## Home page

| | Mobile | Desktop |
|---|---|---|
| Before | 55 / 96 / 93 / 91 | 94 / 96 / 93 / 91 |
| After | **85 / 100 / 100 / 100** | **100 / 100 / 100 / 100** |
| Mobile LCP / TBT | 6.1 s / 1,054 ms → 3.1 s / 411 ms | |

## All pages after the redesign

| Page | Mobile (median of 3) | Desktop (median of 3) |
|---|---|---|
| `/` | 85 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/zox` | 92 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/kiv` | 82 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/work-with-us` | 90 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/contact` | 85 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

The desktop runs were taken before the last CSS fix (removing `text-wrap: pretty`), which only makes pages faster.

### Before, other pages (single run)

| Page | Mobile | Desktop |
|---|---|---|
| `/agency` | 55 / 99 / 93 / 100 | 87 / 99 / 93 / 100 |
| `/studio/kiv` | 51 / 99 / 93 / 100 | 76 / 99 / 93 / 100 |
| `/contact` | 66 / 96 / 93 / 100 | 93 / 92 / 93 / 100 |

## Target: 95+ everywhere

- **Met:**
  - Accessibility, best practices and SEO score 100 on every page, on both mobile and desktop.
  - Desktop performance scores 100 on every page.
- **Not met locally:** mobile performance, at 82–92.

**Why mobile performance falls short here.** Lighthouse's mobile preset slows the CPU 4×, and it assumes a fast machine underneath. This machine scored a benchmark index of about 550–880 during the runs; Lighthouse calibrates its 4× setting for roughly 1,000 or more. Brave, VS Code and Spotify were also running.

The unthrottled trace shows the real picture. The pages paint in about 0.5 s, with first and largest paint at the same moment. The simulated 3 s LCP and the blocking time come almost entirely from Next.js/React start-up (about 170 KB of framework JS), multiplied by the slowdown.

**Machine-adjusted check (labelled, not the standard setting).** I re-ran mobile with `--throttling.cpuSlowdownMultiplier=2` (one run per page):

| Page | Mobile at 2× |
|---|---|
| `/` | 89 |
| `/zox` | 93 |
| `/kiv` | 95 |
| `/work-with-us` | 96 |
| `/contact` | 96 |

The original home page scored 74 at the same setting.

**To confirm:** run PageSpeed Insights against a Vercel preview of this branch. It uses consistent hardware, so its result is the one to trust.

## What changed for performance

- Removed framer-motion. Content used to start invisible and fade in, which delayed LCP. Also removed sonner and Google Analytics (`@next/third-parties`).
- Every page is a server component, except the navbar's mobile menu and the contact form.
- Removed the big `blur()` glow filters and the navbar's `backdrop-filter`. The glows are now plain radial gradients.
- Inlined the CSS (`experimental.inlineCss`, about 7 KB gzipped), so no stylesheet request blocks rendering.
- Removed `text-wrap: pretty` from paragraphs. It cut style and layout time on home by about 40%.
- Replaced a 357 KB `kiv-logo.ico` with a 13 KB PNG, and fixed logo images that were stretched out of proportion.
- Vercel Analytics and Speed Insights now load only on Vercel. Elsewhere they returned 404s, which cost best-practices points.
- The Instrument Serif font loads in italic only.
