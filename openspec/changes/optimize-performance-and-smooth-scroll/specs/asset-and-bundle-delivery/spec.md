# Spec Delta

## Purpose

Optimizes initial page load, network payload, typography rendering, and CSS/JS delivery for Next.js deployed on Vercel so both routes target 100 Lighthouse Performance while preserving visual parity and all existing asset and route contracts.

## ADDED Requirements

### Requirement: Responsive Next.js/Vercel image optimization
The application SHALL enable Next.js image optimization with modern formats (`AVIF` and `WebP`) and responsive sizing for raster bottle packshots and gallery photography while keeping existing local files under `public/images/` accessible at their canonical URLs.

#### Scenario: Hero and product images served at viewport-appropriate resolution
- **WHEN** a user loads `/` or `/dispensa/<slug>` on mobile or desktop
- **THEN** raster bottle and gallery images are delivered via responsive `srcSet` and `sizes` in AVIF/WebP format rather than full-resolution unoptimized source files, with priority preloading reserved for above-the-fold LCP imagery and lazy loading for below-the-fold gallery slides

#### Scenario: Canonical public asset endpoints remain intact
- **WHEN** automated E2E checks or clients request canonical asset URLs under `/images/...` and `/favicon.svg`
- **THEN** all referenced SVG and WebP assets remain present in `public/` and respond with HTTP 200 OK

### Requirement: Non-blocking active typography delivery
The application SHALL remove unused external font stylesheet requests and SHALL load the active luxury typeface family (`ivymode` and `ivystyle-sans`) without blocking First Contentful Paint (FCP) or Largest Contentful Paint (LCP), while preserving exact rendered typography once loaded.

#### Scenario: Initial document head has zero dead or render-blocking font requests
- **WHEN** a browser loads `/` or `/dispensa/<slug>`
- **THEN** no unused Google Fonts stylesheets (`Cormorant Garamond` / `Plus Jakarta Sans`) are requested, and the active Typekit stylesheet loads non-blocking with preconnect hints so initial paint proceeds immediately

### Requirement: Lean active-only global stylesheet and clean runtime dependencies
The global stylesheet SHALL contain only rules required by active routes and shared layout primitives, with duplicate blocks and dead rules from removed legacy pages eliminated, and unused heavy runtime dependencies SHALL be audited and removed if unreferenced.

#### Scenario: Active routes preserve 100% visual styling with minimal CSS payload
- **WHEN** `/` and `/dispensa/[slug]` are built and rendered in production
- **THEN** the compiled CSS bundle excludes legacy unused page styles and duplicate `.jar-slider` definitions while preserving all typography, spacing, dark obsidian theme tokens, responsive breakpoints, and animation styles for both active routes

#### Scenario: Existing automated test suite and production build succeed
- **WHEN** production build and automated Vitest suites (`tests/products.test.ts` and `tests/e2e.test.ts`) are executed
- **THEN** the build completes with zero errors and all test assertions pass
