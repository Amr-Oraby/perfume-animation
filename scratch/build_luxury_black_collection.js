const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const brainDir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';
const userUploadsDir = path.join(brainDir, '.user_uploaded');
const webPhotosDir = 'e:/animtion/scratch/web_photos';
const jarsDir = 'e:/animtion/public/images/jars';
const subpagesDir = 'e:/animtion/public/images/subpages';

// Ensure directories exist
[jarsDir, subpagesDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const PRODUCTS_CONFIG = [
  {
    slug: 'ombre-leather',
    title: 'Ombré Leather',
    brand: 'Tom Ford',
    packshotFile: 'luxury_black_perfume_packshot_1793909504336.jpg',
    campaignSrc: path.join(userUploadsDir, 'media_1793905848185_8992b48c.jpg'),
    gallery2Src: path.join(webPhotosDir, 'dark_leather_macro.jpg'),
    gallery3Src: path.join(webPhotosDir, 'dark_silk_smoke.jpg'),
  },
  {
    slug: 'y-le-parfum',
    title: 'Y Le Parfum',
    brand: 'Yves Saint Laurent',
    packshotFile: 'ysl_y_le_parfum_packshot_v3_1793909607777.jpg',
    campaignSrc: path.join(userUploadsDir, 'media_1793905859769_652966f8.jpg'),
    gallery2Src: path.join(webPhotosDir, 'perfume_smoke.jpg'),
    gallery3Src: path.join(webPhotosDir, 'dark_silk_smoke.jpg'),
  },
  {
    slug: 'acqua-di-gio-profumo',
    title: 'Acqua Di Giò Profumo',
    brand: 'Giorgio Armani',
    packshotFile: 'acqua_di_gio_profumo_packshot_1793909568821.jpg',
    campaignSrc: path.join(userUploadsDir, 'media_1793905867839_1464c816.jpg'),
    gallery2Src: path.join(webPhotosDir, 'dark_water_slate.jpg'),
    gallery3Src: path.join(webPhotosDir, 'perfume_noir.jpg'),
  },
  {
    slug: 'acqua-di-gio-parfum',
    title: 'Acqua Di Giò Parfum',
    brand: 'Giorgio Armani',
    packshotFile: 'adg_parfum_packshot_1793909624778.jpg',
    campaignSrc: path.join(userUploadsDir, 'media_1793905877370_b3738c98.jpg'),
    gallery2Src: path.join(webPhotosDir, 'dark_water_slate.jpg'),
    gallery3Src: path.join(webPhotosDir, 'dark_silk_smoke.jpg'),
  },
  {
    slug: 'sauvage-elixir',
    title: 'Sauvage Elixir',
    brand: 'Dior',
    packshotFile: 'dior_sauvage_elixir_packshot_1793909576166.jpg',
    campaignSrc: path.join(webPhotosDir, 'sauvage_campaign.jpg'),
    gallery2Src: path.join(webPhotosDir, 'sauvage_detail.jpg'),
    gallery3Src: path.join(webPhotosDir, 'sauvage_macro.jpg'),
  },
  {
    slug: 'bleu-de-chanel',
    title: 'Bleu de Chanel',
    brand: 'Chanel',
    packshotFile: 'bleu_de_chanel_parfum_packshot_1793909592153.jpg',
    campaignSrc: path.join(webPhotosDir, 'chanel_campaign.jpg'),
    gallery2Src: path.join(webPhotosDir, 'chanel_detail.jpg'),
    gallery3Src: path.join(webPhotosDir, 'chanel_macro.jpg'),
  },
  {
    slug: 'noir-extreme',
    title: 'Noir Extreme',
    brand: 'Tom Ford',
    packshotFile: 'tom_ford_tobacco_vanille_packshot_1793909597925.jpg',
    campaignSrc: path.join(webPhotosDir, 'noir_campaign.jpg'),
    gallery2Src: path.join(webPhotosDir, 'noir_detail.jpg'),
    gallery3Src: path.join(webPhotosDir, 'noir_macro.jpg'),
  },
  {
    slug: 'creed-aventus',
    title: 'Absolu Aventus',
    brand: 'Creed',
    packshotFile: 'creed_aventus_packshot_v3_1793909644931.jpg',
    campaignSrc: path.join(webPhotosDir, 'creed_campaign.jpg'),
    gallery2Src: path.join(webPhotosDir, 'creed_detail.jpg'),
    gallery3Src: path.join(webPhotosDir, 'creed_macro.jpg'),
  }
];

// Anti-aliased corner flood-fill edge matting & de-fringing
async function createPackshotCutout(inputPath, destJarPath, destPreviewPath) {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;
  const threshold = 236;

  for (let x = 0; x < w; x++) {
    let idx = x;
    let b = (data[idx * 3] + data[idx * 3 + 1] + data[idx * 3 + 2]) / 3;
    if (b >= threshold && !isBg[idx]) { isBg[idx] = 1; queue[tail++] = idx; }
    idx = (h - 1) * w + x;
    b = (data[idx * 3] + data[idx * 3 + 1] + data[idx * 3 + 2]) / 3;
    if (b >= threshold && !isBg[idx]) { isBg[idx] = 1; queue[tail++] = idx; }
  }

  for (let y = 0; y < h; y++) {
    let idx = y * w;
    let b = (data[idx * 3] + data[idx * 3 + 1] + data[idx * 3 + 2]) / 3;
    if (b >= threshold && !isBg[idx]) { isBg[idx] = 1; queue[tail++] = idx; }
    idx = y * w + (w - 1);
    b = (data[idx * 3] + data[idx * 3 + 1] + data[idx * 3 + 2]) / 3;
    if (b >= threshold && !isBg[idx]) { isBg[idx] = 1; queue[tail++] = idx; }
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % w;
    const cy = Math.floor(curr / w);
    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < w - 1 ? curr + 1 : -1,
      cy > 0 ? curr - w : -1,
      cy < h - 1 ? curr + w : -1
    ];
    for (const n of neighbors) {
      if (n !== -1 && !isBg[n]) {
        const b = (data[n * 3] + data[n * 3 + 1] + data[n * 3 + 2]) / 3;
        if (b >= threshold) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
  }

  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3];
    const g = data[i * 3 + 1];
    const b = data[i * 3 + 2];
    const brightness = (r + g + b) / 3;

    if (isBg[i]) {
      rgba[i * 4] = 0; rgba[i * 4 + 1] = 0; rgba[i * 4 + 2] = 0; rgba[i * 4 + 3] = 0;
    } else {
      const cx = i % w;
      const cy = Math.floor(i / w);
      let hasBgNeighbor = false;
      if (cx > 0 && isBg[i - 1]) hasBgNeighbor = true;
      else if (cx < w - 1 && isBg[i + 1]) hasBgNeighbor = true;
      else if (cy > 0 && isBg[i - w]) hasBgNeighbor = true;
      else if (cy < h - 1 && isBg[i + w]) hasBgNeighbor = true;

      let alpha = 255;
      if (hasBgNeighbor && brightness > 210) {
        alpha = Math.max(20, Math.min(255, Math.round(((threshold - brightness) / (threshold - 210)) * 255)));
      }

      const alphaNorm = alpha / 255;
      let outR = r, outG = g, outB = b;
      if (alpha < 255 && alphaNorm > 0.05) {
        outR = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alphaNorm)) / alphaNorm)));
        outG = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alphaNorm)) / alphaNorm)));
        outB = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alphaNorm)) / alphaNorm)));
      }

      rgba[i * 4] = outR;
      rgba[i * 4 + 1] = outG;
      rgba[i * 4 + 2] = outB;
      rgba[i * 4 + 3] = alpha;
    }
  }

  const isolated = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim()
    .png()
    .toBuffer();

  await sharp(isolated)
    .resize(995, 1600, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 96, effort: 5 })
    .toFile(destJarPath);

  await sharp(isolated)
    .resize(367, 481, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 94, effort: 5 })
    .toFile(destPreviewPath);
}

// Generate luxury editorial composite for Gallery 1
async function createEditorialGallery(sourcePath, destPath) {
  // If source is already a 1600x1000 landscape, optimize and add subtle dark vignette
  const meta = await sharp(sourcePath).metadata();
  const isLandscape = meta.width > meta.height;

  if (isLandscape && meta.width >= 1600) {
    const vignette = `
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="v" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0" />
          <stop offset="60%" stop-color="#000000" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.75" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#v)" />
    </svg>`;

    await sharp(sourcePath)
      .resize(1600, 1000, { fit: 'cover', position: 'center' })
      .composite([{ input: Buffer.from(vignette), left: 0, top: 0 }])
      .webp({ quality: 92 })
      .toFile(destPath);
    return;
  }

  // Portrait mode: composite foreground over atmospheric dark blurred background
  const bg = await sharp(sourcePath)
    .resize(1600, 1000, { fit: 'cover' })
    .blur(45)
    .modulate({ brightness: 0.3, saturation: 0.85 })
    .toBuffer();

  const fg = await sharp(sourcePath)
    .resize({ height: 920, fit: 'inside' })
    .toBuffer();

  const fgMeta = await sharp(fg).metadata();
  const left = Math.round((1600 - fgMeta.width) / 2);
  const top = Math.round((1000 - fgMeta.height) / 2);

  const frameSvg = `
  <svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="v" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0" />
        <stop offset="60%" stop-color="#000000" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.85" />
      </radialGradient>
    </defs>
    <rect width="1600" height="1000" fill="url(#v)" />
    <rect x="${left - 2}" y="${top - 2}" width="${fgMeta.width + 4}" height="${fgMeta.height + 4}" fill="none" stroke="#f4f4f5" stroke-opacity="0.12" stroke-width="1.5" />
  </svg>`;

  await sharp(bg)
    .composite([
      { input: fg, left, top },
      { input: Buffer.from(frameSvg), left: 0, top: 0 }
    ])
    .webp({ quality: 92 })
    .toFile(destPath);
}

async function main() {
  console.log('Generating 100% Black Luxury Perfume Collection...');

  for (const p of PRODUCTS_CONFIG) {
    console.log(`\nProcessing: ${p.title} (${p.slug})`);

    // 1. Packshot cutout
    const rawPackshot = path.join(brainDir, p.packshotFile);
    const destJar = path.join(jarsDir, `${p.slug}.webp`);
    const destPreview = path.join(subpagesDir, `${p.slug}_preview.webp`);
    if (fs.existsSync(rawPackshot)) {
      await createPackshotCutout(rawPackshot, destJar, destPreview);
      console.log(`✓ Packshot cutout: ${destJar}`);
    } else {
      console.warn(`! Packshot file not found: ${rawPackshot}`);
    }

    // 2. Gallery 1 (Campaign)
    const destG1 = path.join(subpagesDir, `${p.slug}_gallery_1.webp`);
    if (fs.existsSync(p.campaignSrc)) {
      await createEditorialGallery(p.campaignSrc, destG1);
      console.log(`✓ Gallery 1: ${destG1}`);
    }

    // 3. Gallery 2 (Detail)
    const destG2 = path.join(subpagesDir, `${p.slug}_gallery_2.webp`);
    if (fs.existsSync(p.gallery2Src)) {
      await createEditorialGallery(p.gallery2Src, destG2);
      console.log(`✓ Gallery 2: ${destG2}`);
    }

    // 4. Gallery 3 (Macro)
    const destG3 = path.join(subpagesDir, `${p.slug}_gallery_3.webp`);
    if (fs.existsSync(p.gallery3Src)) {
      await createEditorialGallery(p.gallery3Src, destG3);
      console.log(`✓ Gallery 3: ${destG3}`);
    }
  }

  console.log('\nAll 8 Black Luxury Fragrance packshots & galleries completed successfully!');
}

main().catch(console.error);

