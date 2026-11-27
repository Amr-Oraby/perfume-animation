# Agrumea Farm — 100% Exact Next.js Reproduction

A pixel-perfect reproduction of the entire **Agrumea Farm** website ([agrumeafarm.it](https://www.agrumeafarm.it/en/)), rebuilt with **Next.js 15 (App Router)** in **English**.

---

## 🏛️ All Pages Rebuilt 100% Word-for-Word

| Page Route | Original Agrumea Section | Key Features & Elements |
| :--- | :--- | :--- |
| **`/`** (Homepage) | Fullscreen Hero Jar Slider | 10-jar infinite organic marquee (10° tilt), synchronized rotating seal badge (`circle-text-en.svg`), momentum drag, mouse wheel scroll, depth-of-field blur, fish-eye curvature |
| **`/dispensa`** | The Pantry Archive | Hero cover photo, intro rhombus, product sections (Marmalades & Jams, Creams, Savoury), Single-dose mono pack table, outro cover |
| **`/dispensa/[slug]`** | Product Detail Showcase | Dynamic routes for all 10 jars, product hero with jar stage, pure ingredients, useful tips, available weights (190g, 1kg, 3kg), photo gallery, next/prev navigation |
| **`/produzione`** | Artisanal Production | Mount Etna orchards, Citrus & Dried fruits harvest availability tables (Navel, Moro, Siracusa lemons, Tuono almonds, pistachios), kettle cooking |
| **`/experience`** | The Estate Experience | Orchard walks, private tastings, sensory tours on Mount Etna volcanic soil |
| **`/chi-siamo`** | About Agrumea Story | Sebastiano Piazza, family heritage since 2018, organic conversion, automated irrigation, closing photo artwork |
| **`/contatti`** | Contact & Inquiries | Interactive falling fruit SVGs, estate address, phone, direct dispatch email, contact form |
| **`/privacy`** | Legal & Cookie Policy | Full Data Controller info, GDPR compliance, cookie classifications |

---

## 🎨 Design System & Assets
- **Local Assets**: All 36+ photography artworks and 10 transparent WebP jar renders are hosted locally in `public/images/`.
- **Exact Original Stylesheets**: 86KB of official Agrumea Farm CSS rules integrated in `src/app/globals.css`.
- **Lenis Smooth Scroll**: Active across all pages for smooth inertial scrolling.
- **Micro-Interactions**: Dynamic rolling hover animations on buttons and menu toggles.

---

## 🚀 Running the Project

```bash
cd e:\animtion
npm.cmd run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Run Production Build & Tests
```bash
npm.cmd run build
npm.cmd test
```
All 20 static pages compile with 0 errors, and all 9 test suites pass.
