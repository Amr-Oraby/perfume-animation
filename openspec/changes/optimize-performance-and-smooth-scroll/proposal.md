# Proposal

## Why

The Atelier Noir showcase demo currently suffers from severe GPU thrashing, leaked/always-on `requestAnimationFrame` loops, render-blocking external fonts, 92 KB of mostly unused CSS, and unoptimized full-resolution images (`unoptimized: true`). These bottlenecks cause visible scroll and animation stutter on weak or mobile devices and drag down Lighthouse Performance scores—undermining the ultra-luxury impression this Vercel demo is meant to showcase.

## What Changes

- **GPU-composited hero carousel rendering (`HeroJarSlider`)**: Eliminate nested per-frame CSS `blur()` + `drop-shadow()` re-rasterization, replace root-level CSS variable writes with direct element transforms, cache viewport dimensions, skip offscreen items, pause `rAF` when the document is hidden, and apply adaptive filter budgeting for weak devices and `prefers-reduced-motion` while keeping 100% identical desktop visual design and interaction physics.
- **Lifecycle-safe smooth scroll & demand-driven motion (`SiteShell`, `ProductDetailView`, `SiteHeader`, `PhotoSlider`)**:
  - Fix the uncancelled `Lenis` `rAF` leak in `SiteShell`, disable `Lenis` on the non-scrolling homepage (`/`) and on touch devices (preserving native 60–120fps touch scrolling), and pause idle loops.
  - Convert `ProductDetailView`'s always-on `tiltLoop` into a demand-driven `rAF` loop that sleeps when settled, off-screen, or on touch devices, and clamp/skip redundant `--ph` scroll style writes once past the hero scroll range.
  - Replace layout-animating `transition-all` padding changes on `SiteHeader` with compositor-friendly transitions and optimize its scrolled backdrop rendering.
  - Fix `PhotoSlider`'s drag-stutter bug caused by `isDragging` in `tick`/`measure` dependencies tearing down `ResizeObserver` and cancelling `rAF` on pointer down/up, and avoid redundant `measure()` layout reads on image load.
- **Next.js / Vercel asset, font, and CSS optimization**:
  - Enable Next.js Image Optimization for Vercel (`formats: ["image/avif", "image/webp"]`, responsive `deviceSizes`/`imageSizes`, long `minimumCacheTTL`) and migrate bottle and gallery `<img>` elements to responsive `<Image>` with accurate `sizes` and selective `priority` loading.
  - Remove unused Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`) stylesheets from `layout.tsx` and load the active Typekit stylesheet (`ivymode` / `ivystyle-sans`) non-render-blocking so FCP/LCP are never stalled while preserving exact typography.
  - Prune ~75%+ dead legacy Agrumea CSS and duplicate `.jar-slider` blocks from `src/app/globals.css` while keeping every active Atelier Noir visual style intact.
  - Remove unused runtime/heavy dependencies (`three`, `@types/three`) and unreferenced legacy files if confirmed unused by tests and build.

## Capabilities

### New Capabilities

- `hero-carousel-rendering`: High-frame-rate, GPU-composited hero bottle carousel rendering with visibility-aware animation scheduling, cached geometry, and adaptive filter budgets that preserve exact visual design and drag/wheel physics.
- `smooth-scroll-and-motion`: Lifecycle-safe smooth scrolling, demand-driven 3D bottle tilt, bounded scroll-driven product hero updates, compositor-only header transitions, and stutter-free horizontal gallery physics on desktop and weak/mobile devices.
- `asset-and-bundle-delivery`: Next.js and Vercel-tuned responsive image delivery (AVIF/WebP), non-blocking webfont loading with zero dead font requests, and lean active-only CSS bundling targeting 100 Lighthouse Performance without breaking existing asset or route contracts.

### Modified Capabilities

<!-- None: no existing specs under openspec/specs/. -->

## Impact

- **Configuration & Build**: `next.config.ts`, `package.json` (audit/removal of unused `three` / `@types/three`).
- **Layout & Styling**: `src/app/layout.tsx`, `src/app/globals.css`.
- **Client Components**: `src/components/SiteShell.tsx`, `src/components/SiteHeader.tsx`, `src/components/HeroJarSlider.tsx`, `src/components/ProductDetailView.tsx`, `src/components/PhotoSlider.tsx`.
- **Tests & Verification**: Existing Vitest suites (`tests/products.test.ts`, `tests/e2e.test.ts`) must continue passing 100%, plus production build (`npm run build`) and Lighthouse / frame-timing verification on `/` and `/dispensa/[slug]`.
