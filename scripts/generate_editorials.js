const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const subpagesDir = 'e:/animtion/public/images/subpages';
const jarsDir = 'e:/animtion/public/images/jars';

// Helper to create an atmospheric editorial scene
function createEditorialSvg(w, h, config) {
  const {
    bgGrad,
    elementsSvg = '',
    textureType = 'grain',
    vignette = true,
    accentGlow = null
  } = config;

  return `
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    ${bgGrad}

    ${accentGlow ? `
    <radialGradient id="acc_glow" cx="${accentGlow.x}%" cy="${accentGlow.y}%" r="${accentGlow.r}%">
      <stop offset="0%" stop-color="${accentGlow.color}" stop-opacity="${accentGlow.opacity || 0.6}" />
      <stop offset="50%" stop-color="${accentGlow.color}" stop-opacity="${(accentGlow.opacity || 0.6) * 0.4}" />
      <stop offset="100%" stop-color="${accentGlow.color}" stop-opacity="0" />
    </radialGradient>
    ` : ''}

    <!-- Cinematic Vignette -->
    <radialGradient id="cinematic_vig" cx="50%" cy="50%" r="70%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0" />
      <stop offset="60%" stop-color="#000000" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.88" />
    </radialGradient>

    <!-- Grain / Organic Texture Filter -->
    <filter id="film_grain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${textureType === 'waves' ? '0.015 0.04' : '0.65'}" numOctaves="3" result="noise" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.08 0" result="coloredNoise" />
      <feComposite in="SourceGraphic" in2="coloredNoise" operator="over" />
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="${w}" height="${h}" fill="url(#bg_main)" />

  ${accentGlow ? `<rect width="${w}" height="${h}" fill="url(#acc_glow)" />` : ''}

  <!-- Artwork Elements -->
  <g filter="url(#film_grain)">
    ${elementsSvg}
  </g>

  ${vignette ? `<rect width="${w}" height="${h}" fill="url(#cinematic_vig)" />` : ''}

  <!-- Subtle Editorial Framing Border -->
  <rect x="24" y="24" width="${w - 48}" height="${h - 48}" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
</svg>
`;
}

// 1. Generate staged editorial photo with bottle on luxury plinth
async function renderStagedBottleScene(slug, w, h, stageConfig, outPath) {
  const jarPath = path.join(jarsDir, `${slug}.webp`);
  const jarBuffer = await sharp(jarPath)
    .resize({ height: Math.round(h * 0.76), fit: 'inside' })
    .toBuffer();

  const jarMeta = await sharp(jarBuffer).metadata();
  const left = Math.round((w - jarMeta.width) / 2);
  const top = Math.round(h * 0.12);

  // Pedestal / reflection SVG
  const stageSvg = `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pedestal_grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${stageConfig.pedestalEdge || '#111'}" />
        <stop offset="50%" stop-color="${stageConfig.pedestalCenter || '#282828'}" />
        <stop offset="100%" stop-color="${stageConfig.pedestalEdge || '#111'}" />
      </linearGradient>
      <linearGradient id="horizon_rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${stageConfig.accentColor || '#fff'}" stop-opacity="0" />
        <stop offset="50%" stop-color="${stageConfig.accentColor || '#fff'}" stop-opacity="${stageConfig.accentOpacity || 0.35}" />
        <stop offset="100%" stop-color="${stageConfig.accentColor || '#fff'}" stop-opacity="0" />
      </linearGradient>
    </defs>
    <!-- Background Horizon Line -->
    <line x1="0" y1="${Math.round(h * 0.82)}" x2="${w}" y2="${Math.round(h * 0.82)}" stroke="url(#horizon_rim)" stroke-width="2" />
    <!-- Ground plane / pedestal -->
    <rect x="${Math.round(w * 0.15)}" y="${Math.round(h * 0.82)}" width="${Math.round(w * 0.7)}" height="${Math.round(h * 0.12)}" rx="8" fill="url(#pedestal_grad)" />
    <!-- Pedestal bevel highlight -->
    <line x1="${Math.round(w * 0.15)}" y1="${Math.round(h * 0.82)}" x2="${Math.round(w * 0.85)}" y2="${Math.round(h * 0.82)}" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5" />
    <!-- Pedestal shadow drop -->
    <ellipse cx="${Math.round(w * 0.5)}" cy="${Math.round(h * 0.94)}" rx="${Math.round(w * 0.32)}" ry="${Math.round(h * 0.04)}" fill="#000000" fill-opacity="0.8" />
  </svg>
  `;

  // Base background
  const baseSvg = createEditorialSvg(w, h, {
    bgGrad: stageConfig.bgGrad,
    elementsSvg: stageSvg,
    accentGlow: stageConfig.accentGlow
  });

  const baseBuffer = await sharp(Buffer.from(baseSvg)).toBuffer();

  // Composite bottle onto scene
  await sharp(baseBuffer)
    .composite([
      {
        input: jarBuffer,
        left,
        top
      }
    ])
    .webp({ quality: 92 })
    .toFile(outPath);
}

// Full gallery and preview generation definitions
async function run() {
  console.log('Generating remaining gallery images & previews...');

  // ==========================================
  // PREVIEWS (367 x 481) for the other 6 items
  // ==========================================
  const previewConfigs = [
    {
      slug: 'sauvage-elixir',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a101d" />
          <stop offset="60%" stop-color="#05080f" />
          <stop offset="100%" stop-color="#020306" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 35, r: 60, color: '#2a4d87', opacity: 0.45 },
      pedestalEdge: '#0b101c',
      pedestalCenter: '#1b263e',
      accentColor: '#5c8ade'
    },
    {
      slug: 'bleu-de-chanel',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#080e18" />
          <stop offset="60%" stop-color="#04070d" />
          <stop offset="100%" stop-color="#010204" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 30, r: 60, color: '#385c8a', opacity: 0.4 },
      pedestalEdge: '#090f1a',
      pedestalCenter: '#182740',
      accentColor: '#6a98d4'
    },
    {
      slug: 'tobacco-vanille',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1c1209" />
          <stop offset="60%" stop-color="#0e0804" />
          <stop offset="100%" stop-color="#050301" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 35, r: 55, color: '#8c5017', opacity: 0.5 },
      pedestalEdge: '#1a1007',
      pedestalCenter: '#3d2511',
      accentColor: '#d69745'
    },
    {
      slug: 'creed-aventus',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14161a" />
          <stop offset="60%" stop-color="#0a0b0d" />
          <stop offset="100%" stop-color="#030405" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 30, r: 55, color: '#4a535c', opacity: 0.4 },
      pedestalEdge: '#14161a',
      pedestalCenter: '#262a32',
      accentColor: '#9aa5b3'
    },
    {
      slug: 'grand-soir',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#241407" />
          <stop offset="60%" stop-color="#120903" />
          <stop offset="100%" stop-color="#060301" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 35, r: 65, color: '#bf7319', opacity: 0.55 },
      pedestalEdge: '#241407',
      pedestalCenter: '#4a2c10',
      accentColor: '#f2a93d'
    },
    {
      slug: 'oud-wood',
      bgGrad: `
        <linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#161314" />
          <stop offset="60%" stop-color="#0c0a0b" />
          <stop offset="100%" stop-color="#040304" />
        </linearGradient>
      `,
      accentGlow: { x: 50, y: 35, r: 55, color: '#5e4b52', opacity: 0.35 },
      pedestalEdge: '#161314',
      pedestalCenter: '#2e262a',
      accentColor: '#9e858f'
    }
  ];

  for (const item of previewConfigs) {
    const out = path.join(subpagesDir, `${item.slug}_preview.webp`);
    await renderStagedBottleScene(item.slug, 367, 481, item, out);
    console.log(`Rendered preview: ${out}`);
  }

  // ==========================================
  // GALLERY 1 (1600 x 1000) for the other 6 items
  // ==========================================
  for (const item of previewConfigs) {
    const out = path.join(subpagesDir, `${item.slug}_gallery_1.webp`);
    await renderStagedBottleScene(item.slug, 1600, 1000, item, out);
    console.log(`Rendered gallery 1: ${out}`);
  }

  // ==========================================
  // GALLERY 2 & 3 (1600 x 1000) for all 10 fragrances
  // Deep, moody luxury editorial textures:
  // ==========================================
  const macroTextures = [
    // 1. OMBRE LEATHER
    {
      file: 'ombre-leather_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#14110e" /><stop offset="100%" stop-color="#080706" /></linearGradient>`,
      accentGlow: { x: 30, y: 40, r: 50, color: '#8f5b24', opacity: 0.35 },
      elementsSvg: `
        <!-- Italian Black Saddle Leather Texture & Saddle Stitching -->
        <path d="M 0 350 Q 800 280 1600 350 L 1600 1000 L 0 1000 Z" fill="#110e0c" />
        <path d="M 0 348 Q 800 278 1600 348" stroke="#a67638" stroke-width="3" stroke-dasharray="14 10" stroke-opacity="0.8" />
        <path d="M 0 358 Q 800 288 1600 358" stroke="#000000" stroke-width="2" stroke-opacity="0.9" />
        <ellipse cx="480" cy="400" rx="420" ry="250" fill="#241a14" fill-opacity="0.3" />
        <!-- Floating raw cardamom and amber dust specks -->
        <circle cx="340" cy="220" r="4" fill="#d99f52" fill-opacity="0.6" />
        <circle cx="560" cy="180" r="6" fill="#d99f52" fill-opacity="0.4" />
        <circle cx="890" cy="260" r="3" fill="#ffffff" fill-opacity="0.5" />
        <circle cx="1120" cy="210" r="5" fill="#d99f52" fill-opacity="0.5" />
      `
    },
    {
      file: 'ombre-leather_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a140f" /><stop offset="100%" stop-color="#070503" /></linearGradient>`,
      accentGlow: { x: 70, y: 60, r: 60, color: '#9e621f', opacity: 0.4 },
      elementsSvg: `
        <!-- Smoky cardamom vapor and deep folded dark leather -->
        <path d="M 0 600 C 400 500, 800 700, 1600 550 L 1600 1000 L 0 1000 Z" fill="#0d0b09" />
        <path d="M 0 750 C 500 680, 1000 820, 1600 720 L 1600 1000 L 0 1000 Z" fill="#060504" />
        <path d="M 200 400 Q 500 200 800 350 T 1400 250" stroke="#f0a94d" stroke-opacity="0.25" stroke-width="45" filter="blur(30px)" fill="none" />
      `
    },

    // 2. Y LE PARFUM
    {
      file: 'y-le-parfum_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a0c10" /><stop offset="100%" stop-color="#030406" /></linearGradient>`,
      accentGlow: { x: 65, y: 35, r: 50, color: '#384252', opacity: 0.45 },
      elementsSvg: `
        <!-- Midnight Onyx Silk Folds & Metallic Chrome Reflections -->
        <path d="M 0 200 Q 450 600 900 300 T 1600 450 L 1600 1000 L 0 1000 Z" fill="#0c0e12" />
        <path d="M 100 0 Q 550 500 1100 180 T 1600 300" stroke="#8fa0b5" stroke-opacity="0.3" stroke-width="25" filter="blur(20px)" fill="none" />
        <path d="M 0 550 Q 600 400 1200 750 T 1600 600 L 1600 1000 L 0 1000 Z" fill="#050608" />
        <line x1="200" y1="350" x2="600" y2="350" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1.5" />
      `
    },
    {
      file: 'y-le-parfum_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f1218" /><stop offset="100%" stop-color="#040507" /></linearGradient>`,
      accentGlow: { x: 30, y: 70, r: 60, color: '#2a3442', opacity: 0.4 },
      elementsSvg: `
        <!-- Dark Mineral Slate, Frosted Sage & Smoldering Cedarwood Smoke -->
        <rect x="300" y="450" width="1000" height="400" rx="16" fill="#13161c" stroke="#2a2e38" stroke-width="2" />
        <line x1="300" y1="450" x2="1300" y2="450" stroke="#8c98a8" stroke-opacity="0.5" stroke-width="2" />
        <path d="M 400 800 Q 700 300 1200 600" stroke="#ffffff" stroke-opacity="0.12" stroke-width="60" filter="blur(40px)" fill="none" />
      `
    },

    // 3. ACQUA DI GIO PROFUMO
    {
      file: 'acqua-di-gio-profumo_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1216" /><stop offset="100%" stop-color="#030608" /></linearGradient>`,
      accentGlow: { x: 50, y: 40, r: 55, color: '#1a323d', opacity: 0.5 },
      elementsSvg: `
        <!-- Volcanic Black Rocks of Pantelleria & Ocean Twilight Foam -->
        <polygon points="0,450 350,300 700,520 1150,280 1600,480 1600,1000 0,1000" fill="#0c1014" />
        <path d="M 0 580 Q 400 520 800 610 T 1600 540" stroke="#79a3b5" stroke-opacity="0.3" stroke-width="12" filter="blur(10px)" fill="none" />
        <polygon points="200,600 600,420 1000,650 1400,400 1600,550 1600,1000 200,1000" fill="#080b0e" />
      `
    },
    {
      file: 'acqua-di-gio-profumo_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f1519" /><stop offset="100%" stop-color="#040607" /></linearGradient>`,
      accentGlow: { x: 40, y: 60, r: 50, color: '#162830', opacity: 0.45 },
      elementsSvg: `
        <!-- Burning Incense Embers on Wet Obsidian Sea Stone -->
        <ellipse cx="800" cy="650" rx="650" ry="280" fill="#0e1317" stroke="#25323a" stroke-width="2" />
        <circle cx="680" cy="580" r="6" fill="#e8853a" filter="blur(4px)" />
        <circle cx="680" cy="580" r="2" fill="#fff" />
        <circle cx="890" cy="620" r="8" fill="#d9682b" filter="blur(5px)" />
        <circle cx="890" cy="620" r="3" fill="#ffe0b2" />
        <!-- Incense smoke vapor -->
        <path d="M 680 580 Q 750 350 700 200 T 800 80" stroke="#ffffff" stroke-opacity="0.18" stroke-width="25" filter="blur(20px)" fill="none" />
      `
    },

    // 4. ACQUA DI GIO PARFUM
    {
      file: 'acqua-di-gio-parfum_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0e161c" /><stop offset="100%" stop-color="#04070a" /></linearGradient>`,
      accentGlow: { x: 50, y: 30, r: 65, color: '#254457', opacity: 0.5 },
      elementsSvg: `
        <!-- Oceanic Sea Mist, Cold Granite & Crashing Marine Waves -->
        <path d="M 0 380 Q 500 280 1000 420 T 1600 320 L 1600 1000 L 0 1000 Z" fill="#0d1419" />
        <path d="M 0 520 Q 600 440 1100 580 T 1600 480" stroke="#8cb2c7" stroke-opacity="0.35" stroke-width="16" filter="blur(12px)" fill="none" />
        <rect x="400" y="600" width="800" height="350" rx="20" fill="#080d11" stroke="#1c2d38" stroke-width="2" />
      `
    },
    {
      file: 'acqua-di-gio-parfum_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#121b22" /><stop offset="100%" stop-color="#05080a" /></linearGradient>`,
      accentGlow: { x: 60, y: 50, r: 50, color: '#2b4d5e', opacity: 0.4 },
      elementsSvg: `
        <!-- Macro Water Beads on Polished Dark Gunmetal Plate -->
        <rect x="250" y="300" width="1100" height="550" rx="16" fill="#10171e" stroke="#2c3e4a" stroke-width="2" />
        <ellipse cx="480" cy="450" rx="22" ry="16" fill="#88b5cc" fill-opacity="0.5" stroke="#ffffff" stroke-width="1.5" />
        <ellipse cx="720" cy="520" rx="35" ry="24" fill="#88b5cc" fill-opacity="0.6" stroke="#ffffff" stroke-width="2" />
        <ellipse cx="980" cy="480" rx="18" ry="12" fill="#88b5cc" fill-opacity="0.4" stroke="#ffffff" stroke-width="1.2" />
        <ellipse cx="610" cy="640" rx="28" ry="20" fill="#88b5cc" fill-opacity="0.55" stroke="#ffffff" stroke-width="1.8" />
        <ellipse cx="1120" cy="580" rx="25" ry="18" fill="#88b5cc" fill-opacity="0.5" stroke="#ffffff" stroke-width="1.5" />
      `
    },

    // 5. SAUVAGE ELIXIR
    {
      file: 'sauvage-elixir_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1220" /><stop offset="100%" stop-color="#03050a" /></linearGradient>`,
      accentGlow: { x: 40, y: 40, r: 55, color: '#294373', opacity: 0.5 },
      elementsSvg: `
        <!-- French Nyons Lavender, Spices & Midnight Blue Desert Moonlight -->
        <path d="M 0 420 Q 600 320 1200 480 T 1600 380 L 1600 1000 L 0 1000 Z" fill="#0a0f1c" />
        <path d="M 200 200 Q 600 600 1000 300 T 1500 500" stroke="#688cc7" stroke-opacity="0.25" stroke-width="35" filter="blur(25px)" fill="none" />
        <!-- Glowing spices & starlight dust -->
        <circle cx="450" cy="300" r="5" fill="#a4c2f4" fill-opacity="0.6" />
        <circle cx="820" cy="220" r="7" fill="#ffffff" fill-opacity="0.7" />
        <circle cx="1200" cy="280" r="4" fill="#a4c2f4" fill-opacity="0.5" />
      `
    },
    {
      file: 'sauvage-elixir_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d1424" /><stop offset="100%" stop-color="#04060d" /></linearGradient>`,
      accentGlow: { x: 60, y: 60, r: 60, color: '#1f3459', opacity: 0.45 },
      elementsSvg: `
        <!-- Crushed Cardamom, Licorice Root & Smoldering Frankincense Smoke -->
        <polygon points="100,500 500,350 950,550 1450,380 1600,480 1600,1000 100,1000" fill="#080c16" />
        <path d="M 300 700 Q 600 350 900 500 T 1400 300" stroke="#ffffff" stroke-opacity="0.15" stroke-width="40" filter="blur(30px)" fill="none" />
      `
    },

    // 6. BLEU DE CHANEL
    {
      file: 'bleu-de-chanel_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#08101e" /><stop offset="100%" stop-color="#020408" /></linearGradient>`,
      accentGlow: { x: 50, y: 35, r: 55, color: '#1f3e69', opacity: 0.45 },
      elementsSvg: `
        <!-- Architectural Cold Navy Marble & Polished Titanium Lines -->
        <rect x="200" y="350" width="1200" height="500" rx="8" fill="#09111f" stroke="#1d304f" stroke-width="2" />
        <line x1="200" y1="350" x2="1400" y2="350" stroke="#7aa4db" stroke-opacity="0.6" stroke-width="2" />
        <line x1="200" y1="600" x2="1400" y2="600" stroke="#1a2b47" stroke-width="1.5" />
        <!-- White crystalline marble veins -->
        <path d="M 300 350 Q 550 500 700 850" stroke="#d5e4f7" stroke-opacity="0.2" stroke-width="2" fill="none" />
        <path d="M 900 350 Q 1100 550 1300 850" stroke="#d5e4f7" stroke-opacity="0.15" stroke-width="1.5" fill="none" />
      `
    },
    {
      file: 'bleu-de-chanel_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0a1222" /><stop offset="100%" stop-color="#03050a" /></linearGradient>`,
      accentGlow: { x: 40, y: 65, r: 60, color: '#1a3357', opacity: 0.4 },
      elementsSvg: `
        <!-- New Caledonian Sandalwood, Cedar & Frosted Mint Twilight -->
        <ellipse cx="800" cy="620" rx="600" ry="250" fill="#09101d" stroke="#1a2d4a" stroke-width="2" />
        <path d="M 200 450 Q 600 250 1100 480 T 1500 350" stroke="#4d7bb8" stroke-opacity="0.25" stroke-width="30" filter="blur(20px)" fill="none" />
      `
    },

    // 7. TOBACCO VANILLE
    {
      file: 'tobacco-vanille_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1308" /><stop offset="100%" stop-color="#070401" /></linearGradient>`,
      accentGlow: { x: 45, y: 40, r: 55, color: '#9e5917', opacity: 0.5 },
      elementsSvg: `
        <!-- Split Madagascar Vanilla Orchid Beans & Cured Cuban Tobacco Leaves -->
        <path d="M 100 500 Q 500 300 900 520 T 1500 400" stroke="#d48c35" stroke-opacity="0.4" stroke-width="35" filter="blur(20px)" fill="none" />
        <ellipse cx="600" cy="550" rx="350" ry="180" fill="#241508" stroke="#4d2e13" stroke-width="2" />
        <!-- Vanilla orchid bean pod representation -->
        <path d="M 350 450 Q 600 580 950 420" stroke="#0a0502" stroke-width="12" stroke-linecap="round" fill="none" />
        <path d="M 350 450 Q 600 580 950 420" stroke="#cfa053" stroke-width="2" stroke-dasharray="4 8" fill="none" />
        <!-- Golden amber resin granules -->
        <circle cx="520" cy="480" r="5" fill="#f0ad46" />
        <circle cx="740" cy="540" r="7" fill="#f0ad46" />
        <circle cx="880" cy="460" r="4" fill="#f0ad46" />
      `
    },
    {
      file: 'tobacco-vanille_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#24160a" /><stop offset="100%" stop-color="#080502" /></linearGradient>`,
      accentGlow: { x: 65, y: 60, r: 60, color: '#8a4b12', opacity: 0.45 },
      elementsSvg: `
        <!-- Polished Dark Mahogany Library Table, Antique Leather & Candlelight Warmth -->
        <rect x="150" y="450" width="1300" height="420" rx="12" fill="#170d05" stroke="#3d230d" stroke-width="2" />
        <line x1="150" y1="450" x2="1450" y2="450" stroke="#e8a346" stroke-opacity="0.6" stroke-width="2.5" />
        <!-- Candlelight bokeh circle -->
        <circle cx="1100" cy="300" r="90" fill="#ffb44d" fill-opacity="0.25" filter="blur(30px)" />
        <circle cx="1100" cy="300" r="16" fill="#ffffff" fill-opacity="0.8" filter="blur(6px)" />
      `
    },

    // 8. CREED AVENTUS
    {
      file: 'creed-aventus_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#14181c" /><stop offset="100%" stop-color="#040507" /></linearGradient>`,
      accentGlow: { x: 40, y: 35, r: 55, color: '#4a5763', opacity: 0.45 },
      elementsSvg: `
        <!-- Charred Birch Wood Bark, Dark Oakmoss & Fresh Bergamot Mist -->
        <rect x="250" y="380" width="1100" height="480" rx="14" fill="#101418" stroke="#252e36" stroke-width="2" />
        <line x1="250" y1="380" x2="1350" y2="380" stroke="#8fa0b0" stroke-opacity="0.5" stroke-width="2" />
        <!-- Birch bark striations -->
        <line x1="320" y1="450" x2="520" y2="450" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
        <line x1="600" y1="520" x2="850" y2="520" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
        <line x1="950" y1="470" x2="1200" y2="470" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
        <path d="M 400 650 Q 800 300 1200 550" stroke="#ffffff" stroke-opacity="0.12" stroke-width="45" filter="blur(30px)" fill="none" />
      `
    },
    {
      file: 'creed-aventus_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#161a20" /><stop offset="100%" stop-color="#050608" /></linearGradient>`,
      accentGlow: { x: 60, y: 65, r: 60, color: '#384350', opacity: 0.4 },
      elementsSvg: `
        <!-- Imperial Black Velvet Drapery with Chiseled Silver Medallion -->
        <path d="M 0 350 Q 400 600 800 380 T 1600 480 L 1600 1000 L 0 1000 Z" fill="#0d1014" />
        <ellipse cx="800" cy="550" rx="120" ry="120" fill="#182026" stroke="#909fae" stroke-width="3" />
        <circle cx="800" cy="550" r="95" fill="none" stroke="#637280" stroke-width="2" stroke-dasharray="8 4" />
        <text x="800" y="565" font-family="'Cinzel', serif" font-size="34" font-weight="700" fill="#d0dbe6" text-anchor="middle">1760</text>
      `
    },

    // 9. GRAND SOIR
    {
      file: 'grand-soir_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#261608" /><stop offset="100%" stop-color="#080401" /></linearGradient>`,
      accentGlow: { x: 50, y: 35, r: 60, color: '#c4781a', opacity: 0.55 },
      elementsSvg: `
        <!-- Molten Benzoin Amber Tears & Raw Golden Resin on Black Lacquer -->
        <ellipse cx="800" cy="600" rx="580" ry="240" fill="#140b04" stroke="#47260c" stroke-width="2" />
        <!-- Glowing golden resin drops -->
        <ellipse cx="620" cy="560" rx="45" ry="30" fill="#ffaa3b" fill-opacity="0.75" filter="blur(6px)" />
        <ellipse cx="620" cy="560" rx="35" ry="22" fill="#fff3d1" />
        <ellipse cx="880" cy="620" rx="60" ry="40" fill="#f09826" fill-opacity="0.8" filter="blur(8px)" />
        <ellipse cx="880" cy="620" rx="45" ry="28" fill="#fffaeb" />
        <ellipse cx="1060" cy="540" rx="30" ry="20" fill="#ffaa3b" fill-opacity="0.7" />
      `
    },
    {
      file: 'grand-soir_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a180a" /><stop offset="100%" stop-color="#090502" /></linearGradient>`,
      accentGlow: { x: 45, y: 60, r: 65, color: '#b06512', opacity: 0.5 },
      elementsSvg: `
        <!-- Warm Golden Bokeh Lights Over Haussmannian Paris Twilight Balcony -->
        <circle cx="350" cy="250" r="120" fill="#f5a438" fill-opacity="0.18" filter="blur(40px)" />
        <circle cx="750" cy="180" r="150" fill="#f5a438" fill-opacity="0.22" filter="blur(50px)" />
        <circle cx="1250" cy="280" r="110" fill="#f5a438" fill-opacity="0.18" filter="blur(40px)" />
        <rect x="100" y="550" width="1400" height="350" rx="16" fill="#140c06" stroke="#40230f" stroke-width="2" />
        <line x1="100" y1="550" x2="1500" y2="550" stroke="#f0a946" stroke-opacity="0.6" stroke-width="2.5" />
      `
    },

    // 10. OUD WOOD
    {
      file: 'oud-wood_gallery_2.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#181416" /><stop offset="100%" stop-color="#050405" /></linearGradient>`,
      accentGlow: { x: 50, y: 35, r: 55, color: '#574249', opacity: 0.4 },
      elementsSvg: `
        <!-- Rare Resinous Agarwood (Oud) Cross-Section Woodgrain -->
        <ellipse cx="800" cy="550" rx="550" ry="320" fill="#141012" stroke="#33282c" stroke-width="3" />
        <!-- Concentric organic annual wood rings -->
        <ellipse cx="800" cy="550" rx="440" ry="250" fill="none" stroke="#241d20" stroke-width="2" />
        <ellipse cx="800" cy="550" rx="340" ry="190" fill="none" stroke="#876873" stroke-opacity="0.4" stroke-width="2" />
        <ellipse cx="800" cy="550" rx="230" ry="130" fill="none" stroke="#241d20" stroke-width="2" />
        <ellipse cx="800" cy="550" rx="120" ry="70" fill="#302328" stroke="#a37e8c" stroke-opacity="0.5" stroke-width="2" />
      `
    },
    {
      file: 'oud-wood_gallery_3.webp',
      bgGrad: `<linearGradient id="bg_main" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a1517" /><stop offset="100%" stop-color="#060506" /></linearGradient>`,
      accentGlow: { x: 60, y: 65, r: 60, color: '#4a383f', opacity: 0.4 },
      elementsSvg: `
        <!-- Minimalist Japanese Charcoal Slate & Smoldering Rosewood Incense Vapor -->
        <rect x="250" y="420" width="1100" height="420" rx="12" fill="#120e10" stroke="#2b2126" stroke-width="2" />
        <line x1="250" y1="420" x2="1350" y2="420" stroke="#7d636e" stroke-opacity="0.5" stroke-width="2" />
        <path d="M 400 750 Q 700 300 1000 480 T 1400 220" stroke="#ffffff" stroke-opacity="0.14" stroke-width="45" filter="blur(30px)" fill="none" />
      `
    }
  ];

  for (const item of macroTextures) {
    const out = path.join(subpagesDir, item.file);
    const svg = createEditorialSvg(1600, 1000, {
      bgGrad: item.bgGrad,
      elementsSvg: item.elementsSvg,
      accentGlow: item.accentGlow
    });
    await sharp(Buffer.from(svg))
      .webp({ quality: 92 })
      .toFile(out);
    console.log(`Rendered texture gallery: ${out}`);
  }

  console.log('All gallery and preview images successfully generated!');
}

run().catch(console.error);
