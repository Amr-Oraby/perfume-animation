# Design

## Context

Atelier Noir is a two-route Next.js 15 (App Router) showcase demo deployed on Vercel:
- `/` renders `HeroJarSlider` (6 freestanding black perfume flacons on a 10° infinite fish-eye wave marquee over an arch SVG and a 53 KB rotating clock-dial SVG).
- `/dispensa/[slug]` renders `ProductDetailView` (scroll-driven 3D hero stage, olfactory notes, specs grid) and `PhotoSlider` (infinite draggable parallax gallery).

See `proposal.md` for motivation and `specs/` for behavioral requirements. Key constraints observed in the codebase:
- `tests/e2e.test.ts` asserts that `/` HTML contains `"Atelier Noir"`, `"circle-text-en.svg"`, `"back-slider-home.svg"`, and excludes `"site-menu-toggle"`; `/dispensa/[slug]` HTML contains `"Notes:"`, `"Haute Parfumerie"`, `"photo-slider"`, and excludes `"The other fragrances"`; and raw `/images/...` paths return `200 OK`.
- `tests/products.test.ts` checks that all 6 products in `src/data/products.ts` point to existing files under `public/`.
- Active typography relies on `--font-serif: "ivymode"` and `--font-sans: "ivystyle-sans"` (served by `https://use.typekit.net/yey3ruw.css`). Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`) in `src/app/layout.tsx` are unused in CSS.
- Deployment target is Next.js on Vercel, where built-in Image Optimization (`/_next/image`) runs on the edge with AVIF/WebP negotiation.

## Goals / Non-Goals

**Goals:**
- Achieve 95–100 Lighthouse Performance (targeting 100 on desktop and mobile) across `/` and `/dispensa/[slug]` on Vercel.
- Sustain smooth 60fps scrolling and drag/marquee animations on low-powered laptops, integrated GPUs, and mid/low-tier mobile devices.
- Preserve 100% visual design fidelity, luxury obsidian styling, typography, and interactive physics.

**Non-Goals:**
- Redesigning UI layouts, changing fragrances/copy, or altering routes.
- Deleting raw source assets under `public/images/` that are referenced by `src/data/products.ts` or verified by `tests/e2e.test.ts` / `tests/products.test.ts`.
- Adding new client-side state libraries or third-party animation frameworks.

## Decisions

### 1. Hero Carousel GPU Architecture (`HeroJarSlider.tsx` + `globals.css`)
- **Decision**:
  1. **Direct element transforms instead of root CSS variable mutations**: Attach refs to `.jar-slider__shape-layer` and `.jar-slider__badge` so parallax and clock-dial rotation update only those two elements via `transform: translate3d(...) rotate(...)`, rather than setting `--jar-parallax-x`, `--jar-parallax-y`, `--jar-circle-rotation` on the `<section>` root (which invalidates style across the entire subtree 60x/s).
  2. **Eliminate nested per-frame CSS filters**: Remove `filter: drop-shadow(...)` from `.jar-slider__base` during continuous marquee motion and replace the grounding shadow with a lightweight GPU-composited pseudo-element (`::after` radial gradient beneath the bottle base) or baked shadow layer; keep a subtle brightness/opacity depth cue and apply `blur()` **only** when (a) the device is not low-power (`hardwareConcurrency > 4` and not `prefers-reduced-motion`), (b) the bottle is on-screen, and (c) quantized to `0.5px` increments (skipping DOM writes when unchanged). On hover, preserve the crisp elevated glow via compositor-friendly opacity transition on a pseudo-element or hover-only shadow.
  3. **Viewport caching, off-screen culling, and `visibilitychange` pause**: Cache `viewportW`, `viewportH`, and slider `rect` on `resize` (instead of reading `window.innerWidth` every frame and `getBoundingClientRect()` on every pointer move). Skip DOM mutations for off-screen bottles (`q < -0.25 || q > 1.25`), write `el.style.opacity` only on reveal/visibility change, use `translate3d(...)` for full GPU layer promotion, and narrow `will-change` to `transform` only (dropping `will-change: opacity, filter` to cut VRAM usage dramatically). Pause `rAF` on `document.hidden` and reset `lastTime` on resume.
  4. **Prefetch product routes on hover/pointerdown**: Call `router.prefetch('/dispensa/' + slug)` on hover/pointerdown so clicking a bottle transitions immediately after the 420ms fly-out with zero navigation stall.
- **Alternatives Considered**:
  - *Removing blur entirely on all devices*: Fastest, but slightly alters desktop depth-of-field look. Quantized adaptive blur with pseudo-element grounding shadow keeps exact desktop aesthetics while guaranteeing 60fps on weak GPUs.
  - *Rewriting hero in WebGL/Canvas*: High complexity, risks breaking SSR HTML/accessibility/SEO and E2E selectors.

### 2. Route-Aware, Lifecycle-Safe Smooth Scroll (`SiteShell.tsx`)
- **Decision**:
  - Use `usePathname()` in `SiteShell` to initialize `Lenis` **only** when `pathname !== "/"` (the homepage is `100svh; overflow: hidden` and handles wheel events directly in `HeroJarSlider`).
  - Disable `Lenis` on touch-primary devices (`window.matchMedia("(pointer: coarse)").matches`) and when `prefers-reduced-motion: reduce` is active—native touch scrolling already runs on the browser compositor thread at 60–120fps.
  - Store `rafId` and cancel it cleanly on cleanup (`cancelAnimationFrame(rafId)`), and pause `Lenis` `rAF` when `document.hidden` is true.
- **Alternatives Considered**:
  - *Removing Lenis entirely*: Simplest, but loses the signature silky wheel-scroll inertia on desktop product pages. Route + touch + lifecycle gating gives the best of both worlds.

### 3. Demand-Driven Tilt, Bounded Hero Scroll & Compositor Header (`ProductDetailView.tsx`, `SiteHeader.tsx`)
- **Decision**:
  - **`ProductDetailView` tilt loop**: Replace the unconditional 60fps `tiltLoop` with an on-demand `rAF` loop started only on non-touch `pointermove`/`pointerleave` and automatically stopped once `Math.abs(target - current) < 0.02`. Cache `stageRect` on resize/scroll-top and guard with an `IntersectionObserver` so no tilt work runs when the hero is off-screen.
  - **`ProductDetailView` scroll handler**: Cache `maxScroll = window.innerHeight * 0.4` on resize, coalesce scroll updates with `rAF`, track `lastProgress`, and skip `stage.style.setProperty("--ph", ...)` whenever `progress === lastProgress` (zero DOM writes once scrolled past 40vh).
  - **`SiteHeader`**: Replace `transition-all` + padding toggle (`py-6` -> `py-4`) with fixed vertical padding plus a compositor-only `transform: scaleY` / inner `translateY` + `opacity` / `background-color` transition on a pseudo/background bar, and keep backdrop blur light (`backdrop-blur-sm` or omitted on low-power devices with higher opacity `#08080a/92`) so scrolling never stalls weak GPUs.
- **Alternatives Considered**:
  - *CSS scroll-driven animations (`animation-timeline: scroll()`)*: Great performance in Chromium, but Safari/Firefox support still has edge cases; coalesced `rAF` with cached bounds + dirty-check works identically across all browsers with near-zero cost.

### 4. Stutter-Free `PhotoSlider.tsx`
- **Decision**:
  - Store `isDragging` in `stateRef.current.isDragging` (while keeping React state solely for the `.is-dragging` cursor class if needed, without putting `isDragging` in `tick` / `measure` / `useEffect` dependencies). This prevents `ResizeObserver` teardown and `rAF` cancellation on every drag press/release.
  - Remove `onLoad={measure}` from repeated `<img>` elements (dimensions are already deterministic from CSS `aspect-ratio` / `.photo-slider__slide` width and `ResizeObserver`).
  - Use `Math.round` / subpixel-clean `translate3d` and skip parallax calculations for slides far outside the viewport.
- **Alternatives Considered**:
  - *CSS scroll-snap carousel*: Loses the infinite circular wrap and custom inner-image parallax bleed. Fixing the React hook dependency bug preserves exact design and physics with zero stutter.

### 5. Next.js / Vercel Image, Font & CSS Optimization (`next.config.ts`, `layout.tsx`, `globals.css`)
- **Decision**:
  - **`next.config.ts`**: Remove `images: { unoptimized: true }` and configure `images: { formats: ["image/avif", "image/webp"], deviceSizes: [480, 640, 768, 1024, 1280, 1536], imageSizes: [160, 240, 320, 420, 560], minimumCacheTTL: 31536000 }`, plus `compress: true` and `poweredByHeader: false`.
  - **Images**: Convert `HeroJarSlider` bottles, `ProductDetailView` hero bottle, and `PhotoSlider` gallery slides to `next/image` (`<Image>`) with exact `sizes` props (e.g., `(max-width: 480px) 34vw, (max-width: 1024px) 28vw, 18vw` for hero bottles; `(max-width: 1024px) 280px, 26vw` for detail hero; `(max-width: 480px) 84vw, (max-width: 1024px) 74vw, 61vw` for gallery slides). Prioritize only the 3 center-visible bottles on `/` (and the main bottle on `/dispensa/[slug]`) with `priority` + `fetchPriority="high"`, and keep `PhotoSlider` images `loading="lazy"`. Keep `back-slider-home.svg` and `circle-text-en.svg` as `<Image>` (SVGs pass through directly on Next/Vercel, preserving `tests/e2e.test.ts` string matches).
  - **Fonts (`layout.tsx`)**: Remove unused Google Fonts `<link>` tags (`Cormorant Garamond` / `Plus Jakarta Sans`) and their preconnects completely. Keep `<link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />` + `<link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />`, and load `https://use.typekit.net/yey3ruw.css` non-render-blocking (via `preload` as `style` / non-blocking client or `<link media="print" onLoad=...>` + `<noscript>` fallback) so FCP/LCP are never blocked by third-party Typekit RTT.
  - **CSS pruning (`globals.css`)**: Audit every class referenced in `src/app/` and `src/components/` and remove the duplicate `.jar-slider` block (line 35 vs 38) plus dead legacy Agrumea blocks (`.site-full-page-nav`, `.site-nav-overlay`, `.cursor-label`, `.fruit-loader`, `.jar-flight`, `.page-transition`, `.not-found`, `.site-footer`, `.product-section*`, `.monodose*`, `.page-outro*`, `.salati*`, `.page-hero*`, `.product-nav*`, `.produzione*`, `.experience-proposals*`, `.vision*`, `.contatti*`, `.legal*`). Expected CSS reduction: **92 KB → ~14–18 KB**.
  - **Unused dependencies/files**: Verify `three`, `@types/three`, `src/lib/three-jar-engine.ts`, and `src/components/ProductSlider.tsx` are unreferenced anywhere in active routes/tests; remove `three` / `@types/three` from `package.json` (and clean up dead files if not needed) to streamline installs and build hygiene.

## Risks / Trade-offs

- **[Risk] Pruning a CSS rule still indirectly used by `/` or `/dispensa/[slug]`** → **Mitigation**: Build an explicit allowlist by extracting every class name and CSS custom property referenced in `src/app/**` and `src/components/**` (including `rich-text`, `container`, `grid-12`, `page-intro*`, `product-hero*`, `product-detail*`, `product-meta*`, `photo-slider*`, `jar-slider*`, `site-header*`, `site-main`, `visually-hidden`, `lenis`), diff carefully, and visually verify both routes on desktop & mobile viewports after pruning.
- **[Risk] Non-blocking Typekit stylesheet could cause a brief FOUT/CLS shift on slow connections** → **Mitigation**: Keep `preconnect` to `use.typekit.net` and `p.typekit.net`, pair `ivymode`/`ivystyle-sans` with closely metric-matched serif/sans fallbacks, and trigger `ProductDetailView`'s `updateLayout()` on `document.fonts.ready` so title placement stays pixel-accurate when Typekit finishes loading.
- **[Risk] Enabling Next.js `<Image>` optimization changes `src` attributes in HTML to `/_next/image?...`** → **Mitigation**: Confirm `tests/e2e.test.ts` expectations: it checks `circle-text-en.svg` and `back-slider-home.svg` in HTML (SVGs are not rewritten by Next Image unless `dangerouslyAllowSVG` is enabled) and directly fetches `/images/jars/*.webp` and `/images/subpages/*.webp` from `public/` (which stay untouched). Verify with `npm test` after changes.
- **[Risk] Pseudo-element grounding shadow vs. transparent bottle silhouette `drop-shadow`** → **Mitigation**: A bottle-shaped soft elliptical shadow + subtle dark radial vignette matches the obsidian `#08080a` background almost indistinguishably (on `#08080a`, a black `rgba(0,0,0,0.75)` drop-shadow is nearly invisible except against the arch/dial behind it!), while saving massive GPU rasterization cost. Preserve hover glow via a smooth composited halo.

## Verification & Deployment Plan

1. Run `npm run build` and inspect route bundle sizes and CSS chunk size (confirm `globals.css` drops from ~92 KB to <20 KB).
2. Run `npm test` to confirm all Vitest unit and E2E assertions pass against the production server (`next start`).
3. Verify Lighthouse Performance, FCP, LCP, CLS, TBT, and runtime frame pacing (DevTools Performance with 4x/6x CPU throttle) on `/` and `/dispensa/ombre-leather` (desktop + mobile) before deploying to Vercel.
4. Rollback is straightforward: single git revert restores `next.config.ts`, `globals.css`, and component files with zero database or schema side effects.
