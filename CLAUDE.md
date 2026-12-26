# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A single-page developer portfolio for Sukrit Saha (sukritsaha27@gmail.com), built as an "Awwwards minimal" design: light warm-off-white theme, big grotesk typography, custom cursor, magnetic links, scroll-triggered reveals, and a film-grain overlay. The first screen is static on purpose: no preloader, no hero entrance animation, because those delay first paint.

Stack: **Vite 8 + React 19 SPA**. No CSS framework, no animation library, no router, no state library — all styling is plain CSS (`index.css` tokens + `App.css`), and every interaction is a hand-rolled vanilla-JS hook driven by `requestAnimationFrame` and inline style transitions.

The full design spec lives in `design_handoff_portfolio/README.md` (plus a self-contained reference prototype at `design_handoff_portfolio/Portfolio.dc.html` you can open in a browser). That README is the authority on intended look/motion; the code is a high-fidelity implementation of it. Note the README is stale in places: its project list, rotating hero word, preloader, and inertia scroll no longer apply. The live source of truth for content is `src/data/projects.js`.

## Commands

```bash
npm install        # install deps
npm run dev        # start Vite dev server
npm run build      # production build → dist/, then prerender.js writes the final HTML
npm run preview    # preview the production build
```

There is no test runner, no linter, and no type checking configured. Verification is manual (run `npm run dev`, exercise the page). The repo has Playwright MCP available for browser-based checks — the project's `.claude/settings.local.json` already allows its navigate/wait_for/find tools.

## Architecture

### Prerendering (`prerender.js`)
Runs at the end of `npm run build`. It renders `App` to HTML in `dist/index.html`, inlines the CSS, preloads the two fonts, and adds JSON-LD. `main.jsx` then hydrates. Two consequences:
- Components must render without `window`, and the first client render must match the prerendered HTML (`useIsTouch` assumes touch, `useScrollReveal` starts with everything visible).
- The site URL is repeated in `index.html`, `prerender.js`, `public/robots.txt`, and `public/sitemap.xml`. Change all four together.

`vercel.json` holds the cache headers.

### Data layer (`src/data/projects.js`)
Single source of truth for all site content:
- `PROJECTS` — array of project objects rendered as expandable rows. Each entry: `title`, `meta` (one-line summary), `blurb`, `tags` (pill chips), `code`/`codeLabel` (link, `null` if none), and `media` (`{ type: 'image'|'video'|'placeholder', src, fit? }`). The Work section header count and the preview swatch both derive from this array.
- `EXPERIENCE` — roles and education listed in About.
- `TOOLKIT` — skills grouped by category, listed in About and reused as `knowsAbout` in the JSON-LD. Keep it in step with the resume.

### Component tree (`src/App.jsx`)
App is a single flat composition of section components: `Nav`, `Hero`, `Work` (+ `ProjectRow`), `About`, `Contact`, `Footer`. There is no routing — it's one scrollable page. Components are props-in/style-out: App owns all global interaction state and passes it down.

### Global interaction hooks (`src/hooks/`) — mounted once in App
These are the heart of the "feels alive" design and are **DOM-scanning**: at effect time they `querySelectorAll` elements carrying specific data attributes, so any new interactive element must include the matching attribute to get behavior for free:

- `useIsTouch` — memoized `matchMedia('(pointer: coarse)')`. Every gimmick hook takes `isTouch` and fully disables itself on touch devices (native cursor, native scroll restored).
- `useCustomCursor` — dot tracks mouse 1:1; ring trails with lerp (0.18/frame). Returns `dotRef`/`ringRef` (attached to `Cursor`), `previewRef` (attached to the floating project preview swatch in `Work`), and `cursorLabel` state. Reads labels via delegated `mouseover` on `closest('[data-cursor]')`. Elements can set `data-cursor="VIEW"` (ring scales 2.4× + shows label) or `data-cursor=""` (ring scales 1.6×, no label).
- `useMagnetic` — any element with `data-magnetic="true"` translates 35% toward the cursor on hover.
- `useScrollReveal` — IntersectionObserver (threshold 0.15, fires once, then unobserves) over all `[data-reveal-id]` elements; stores revealed ids in a `Set`. Returns `reveal(id, delay)` helper producing inline styles (opacity + translateY) and `isRevealed(id)`. An element styled with `reveal(id)` must also carry `data-reveal-id={id}`, or it stays hidden.

### Interaction conventions (contracts to respect)
- Motion is **inline styles + CSS transitions**, never an animation library. Recurring easings: `cubic-bezier(.16,1,.3,1)` (reveals, ~0.7–0.9s), `cubic-bezier(.65,0,.35,1)` (panel expand, link underline).
- Rows in `Work` manage their own `expandedIndex`/`hoverIndex` state; expansion is an accordion (one panel at a time) using `max-height` 0→480px.
- ProjectRow staggers its reveal by `index * 0.04`. Changing a curve/timing means editing the inline style in the component.

### Design tokens (`src/index.css`)
`:root` defines the full palette in OKLCH: `--bg` (warm off-white), `--text`, `--muted`, `--line` (hairlines), `--wash` (hover tint), `--accent` (moss green). All other styling lives in `App.css`. Typography: Bricolage Grotesque (display/headings, weights 400–800) + Instrument Sans (body/labels), self-hosted Latin subsets in `src/fonts/`, so a character outside basic Latin needs the font re-subset. Layout is fluid — `clamp()` everywhere, flex-wrap, no fixed breakpoints/media queries.

## Assets

- `public/projects/` — project screenshots and videos for the 220×150 hover preview. Keep them around 480px wide. Referenced via `/projects/...` by `PROJECTS[].media.src`.
- `public/og.png`, `public/favicon.svg` — social share image and tab icon.
- `public/resume.pdf` — linked from Contact; must exist for the Résumé link to work.
- `dist/` — build output, gitignored.
- `design_handoff_portfolio/` — the design spec + reference prototype (see above); not shipped.

## Gotchas

- `useMagnetic` binds at effect time (mount). Elements added to the DOM after App mounts will not be magnetic; static content is fine today.
- Project row count, the `(NN) SELECTED WORK` overline, and the preview swatch all derive from `PROJECTS.length`/data — editing the array is enough; don't hardcode counts.
- The custom cursor is `display:none`-style skipped on touch via `{cursor: isTouch ? 'auto' : 'none'}` on the app root — keep touch fallbacks intact when touching cursor code.
- Section navigation is plain `href="#id"` anchors with CSS `scroll-behavior: smooth` (disabled for reduced motion). Don't hijack `wheel`.
