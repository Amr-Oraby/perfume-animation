const sharp = require('e:/animtion/node_modules/sharp');
const fs = require('fs');
const path = require('path');

const labelsDir = 'e:/animtion/public/images/labels';
if (!fs.existsSync(labelsDir)) {
  fs.mkdirSync(labelsDir, { recursive: true });
}

const perfumes = [
  {
    slug: 'ombre-leather',
    brand: 'TOM FORD',
    title: 'OMBRÉ LEATHER',
    type: 'PARFUM',
    extra: '50 ML / 100 ML • MADE IN USA',
    accentColor: '#E2E8F0',
    plateBg: '#0d0d10',
    border: '#27272a'
  },
  {
    slug: 'y-le-parfum',
    brand: 'YVES SAINT LAURENT',
    title: 'Y LE PARFUM',
    type: 'PARFUM ABSOLU',
    extra: 'PARIS • 100 ML • 3.3 FL.OZ.',
    accentColor: '#F4F4F5',
    plateBg: '#09090b',
    border: '#3f3f46'
  },
  {
    slug: 'acqua-di-gio-profumo',
    brand: 'GIORGIO ARMANI',
    title: 'ACQUA DI GIÒ',
    subtitle: 'PROFUMO',
    type: 'PARFUM POUR HOMME',
    extra: 'MILANO • 75 ML • 2.5 FL.OZ.',
    accentColor: '#F4F4F5',
    plateBg: '#0c0d10',
    border: '#27272a'
  },
  {
    slug: 'acqua-di-gio-parfum',
    brand: 'GIORGIO ARMANI',
    title: 'ACQUA DI GIÒ',
    subtitle: 'PARFUM',
    type: 'EXTRAIT DE PARFUM',
    extra: 'MILANO • 100 ML • 3.4 FL.OZ.',
    accentColor: '#FFFFFF',
    plateBg: '#090a0d',
    border: '#3f3f46'
  },
  {
    slug: 'sauvage-elixir',
    brand: 'DIOR',
    title: 'SAUVAGE',
    subtitle: 'ELIXIR',
    type: 'CONCENTRATED PARFUM',
    extra: 'PARIS • 60 ML • 2.0 FL.OZ.',
    accentColor: '#E4E4E7',
    plateBg: '#070913',
    border: '#27272a'
  },
  {
    slug: 'bleu-de-chanel',
    brand: 'CHANEL',
    title: 'BLEU DE CHANEL',
    subtitle: 'PARFUM',
    type: 'PARFUM VAPORISATEUR SPRAY',
    extra: 'PARIS • 100 ML • 3.4 FL.OZ.',
    accentColor: '#E2E8F0',
    plateBg: '#080a12',
    border: '#27272a'
  },
  {
    slug: 'tobacco-vanille',
    brand: 'TOM FORD',
    title: 'TOBACCO VANILLE',
    type: 'EAU DE PARFUM',
    extra: 'NEW YORK • 100 ML • 3.4 FL.OZ.',
    accentColor: '#E2E8F0',
    plateBg: '#120f0d',
    border: '#3f3f46'
  },
  {
    slug: 'creed-aventus',
    brand: 'CREED',
    title: 'AVENTUS',
    type: 'MILLESIME',
    extra: 'FROM FATHER TO SON SINCE 1760 • 100 ML',
    accentColor: '#F4F4F5',
    plateBg: '#0d0d10',
    border: '#52525b'
  },
  {
    slug: 'grand-soir',
    brand: 'MAISON FRANCIS KURKDJIAN',
    title: 'GRAND SOIR',
    type: 'EXTRAIT DE PARFUM',
    extra: 'PARIS • 70 ML • 2.4 FL.OZ.',
    accentColor: '#E4E4E7',
    plateBg: '#120d08',
    border: '#3f3f46'
  },
  {
    slug: 'oud-wood',
    brand: 'TOM FORD',
    title: 'OUD WOOD',
    type: 'EAU DE PARFUM',
    extra: 'PRIVATE BLEND • 100 ML',
    accentColor: '#E2E8F0',
    plateBg: '#0f1113',
    border: '#27272a'
  }
];

async function generateLabels() {
  console.log('Generating 1600x600 3D cylindrical wrap labels for all 10 fragrances...');

  for (const p of perfumes) {
    const subtitleBlock = p.subtitle
      ? `<text x="800" y="325" font-family="'Times New Roman', serif" font-size="28" font-weight="600" letter-spacing="12" fill="${p.accentColor}" text-anchor="middle">${p.subtitle}</text>`
      : '';

    const svg = `
    <svg width="1600" height="600" viewBox="0 0 1600 600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${p.plateBg}" stop-opacity="0.95" />
          <stop offset="50%" stop-color="#18181b" stop-opacity="0.98" />
          <stop offset="100%" stop-color="${p.plateBg}" stop-opacity="0.95" />
        </linearGradient>
        <linearGradient id="silverSheen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#71717a" />
          <stop offset="50%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="#71717a" />
        </linearGradient>
      </defs>

      <!-- Cylinder Label Background Canvas -->
      <rect x="0" y="0" width="1600" height="600" fill="transparent" />

      <!-- Back Left Details (Wraps around back side) -->
      <g opacity="0.65" transform="translate(140, 200)">
        <text x="0" y="0" font-family="'Helvetica Neue', sans-serif" font-size="16" letter-spacing="4" fill="#a1a1aa">HAUTE PARFUMERIE PARIS</text>
        <text x="0" y="30" font-family="'Helvetica Neue', sans-serif" font-size="14" letter-spacing="3" fill="#71717a">ALCOHOL DENAT. • PARFUM (FRAGRANCE) • AQUA</text>
        <text x="0" y="55" font-family="'Helvetica Neue', sans-serif" font-size="14" letter-spacing="3" fill="#71717a">80% VOL. • LOT N° 24089 • EXTRAIT NOIR</text>
        <line x1="0" y1="80" x2="300" y2="80" stroke="#3f3f46" stroke-width="1" />
        <text x="0" y="110" font-family="'Helvetica Neue', sans-serif" font-size="13" letter-spacing="4" fill="#71717a">ATELIER NOIR • 75008 PARIS</text>
      </g>

      <!-- Center Main Plaque (Direct Front Facing) -->
      <g transform="translate(0, 0)">
        <!-- Center Plaque Card Body -->
        <rect x="520" y="100" width="560" height="400" rx="6" fill="url(#bgGrad)" stroke="${p.border}" stroke-width="1.5" />
        <rect x="532" y="112" width="536" height="376" rx="4" fill="none" stroke="${p.accentColor}" stroke-opacity="0.25" stroke-width="1" />

        <!-- Crest Icon -->
        <polygon points="800,145 814,165 800,185 786,165" fill="${p.accentColor}" opacity="0.9" />

        <!-- Brand Name -->
        <text x="800" y="225" font-family="'Helvetica Neue', 'Avenir Next', sans-serif" font-size="22" font-weight="700" letter-spacing="8" fill="#a1a1aa" text-anchor="middle">
          ${p.brand}
        </text>

        <!-- Perfume Name -->
        <text x="800" y="280" font-family="'Times New Roman', serif" font-size="38" font-weight="700" letter-spacing="6" fill="${p.accentColor}" text-anchor="middle">
          ${p.title}
        </text>

        ${subtitleBlock}

        <line x1="680" y1="355" x2="920" y2="355" stroke="url(#silverSheen)" stroke-width="1" opacity="0.7" />

        <!-- Concentration & Specifications -->
        <text x="800" y="390" font-family="'Helvetica Neue', sans-serif" font-size="17" font-weight="600" letter-spacing="7" fill="#d4d4d8" text-anchor="middle">
          ${p.type}
        </text>

        <text x="800" y="440" font-family="'Helvetica Neue', sans-serif" font-size="14" letter-spacing="5" fill="#71717a" text-anchor="middle">
          ${p.extra}
        </text>
      </g>

      <!-- Back Right Details (Wraps around other side) -->
      <g opacity="0.65" transform="translate(1160, 200)">
        <text x="0" y="0" font-family="'Helvetica Neue', sans-serif" font-size="16" letter-spacing="4" fill="#a1a1aa">GRASSE — MILANO — NEW YORK</text>
        <text x="0" y="30" font-family="'Helvetica Neue', sans-serif" font-size="14" letter-spacing="3" fill="#71717a">CONCENTRATION: EXTRAIT DE PARFUM 28%</text>
        <text x="0" y="55" font-family="'Helvetica Neue', sans-serif" font-size="14" letter-spacing="3" fill="#71717a">CAUTION: FLAMMABLE UNTIL DRY</text>
        <line x1="0" y1="80" x2="300" y2="80" stroke="#3f3f46" stroke-width="1" />
        <text x="0" y="110" font-family="'Helvetica Neue', sans-serif" font-size="13" letter-spacing="4" fill="#71717a">DIST. BY HAUTE PARFUMERIE INC.</text>
      </g>
    </svg>
    `;

    const outPath = path.join(labelsDir, `${p.slug}.webp`);
    await sharp(Buffer.from(svg))
      .webp({ quality: 95, effort: 4 })
      .toFile(outPath);

    console.log(`✓ Generated 3D cylinder wrap label: ${p.slug}.webp`);
  }

  console.log('All 10 luxury cylinder wrap labels created successfully!');
}

generateLabels().catch(console.error);

