const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const brainDir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';
const jarsDir = 'e:/animtion/public/images/jars';
const subpagesDir = 'e:/animtion/public/images/subpages';

const BOTTLES_CONFIG = [
  {
    slug: 'ombre-leather',
    title: 'Tom Ford Ombré Leather',
    rawFile: 'luxury_black_perfume_packshot_1793909504336.jpg',
    bottomY: 918,
    bgThreshold: 160
  },
  {
    slug: 'y-le-parfum',
    title: 'YSL Y Le Parfum',
    rawFile: 'ysl_y_le_parfum_packshot_v3_1793909607777.jpg',
    bottomY: 928,
    bgThreshold: 165
  },
  {
    slug: 'acqua-di-gio-profumo',
    title: 'Acqua Di Giò Profumo',
    rawFile: 'acqua_di_gio_profumo_packshot_1793909568821.jpg',
    bottomY: 1042,
    bgThreshold: 165
  },
  {
    slug: 'sauvage-elixir',
    title: 'Dior Sauvage Elixir',
    rawFile: 'dior_sauvage_elixir_packshot_1793909576166.jpg',
    bottomY: 914,
    bgThreshold: 165
  },
  {
    slug: 'bleu-de-chanel',
    title: 'Bleu de Chanel Parfum',
    rawFile: 'bleu_de_chanel_parfum_packshot_1793909592153.jpg',
    bottomY: 880,
    bgThreshold: 165
  },
  {
    slug: 'creed-aventus',
    title: 'Creed Absolu Aventus',
    rawFile: 'creed_aventus_packshot_v3_1793909644931.jpg',
    bottomY: 874,
    bgThreshold: 165
  }
];

async function processPackshot(item) {
  const inputPath = path.join(brainDir, item.rawFile);
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  const bottomY = item.bottomY;

  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  // Mark all borders as background
  for (let x = 0; x < w; x++) {
    isBg[x] = 1;
    queue[tail++] = x;
    // Mark everything below bottomY as 100% background!
    for (let y = bottomY; y < h; y++) {
      isBg[y * w + x] = 1;
    }
  }

  for (let y = 0; y < bottomY; y++) {
    isBg[y * w] = 1; queue[tail++] = y * w;
    isBg[y * w + (w - 1)] = 1; queue[tail++] = y * w + (w - 1);
  }

  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % w;
    const cy = Math.floor(curr / w);
    if (cy >= bottomY) continue;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < w - 1 ? curr + 1 : -1,
      cy > 0 ? curr - w : -1,
      cy < bottomY - 1 ? curr + w : -1
    ];

    for (const n of neighbors) {
      if (n !== -1 && !isBg[n]) {
        const bri = (data[n * 3] + data[n * 3 + 1] + data[n * 3 + 2]) / 3;
        if (bri >= item.bgThreshold) {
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
    const bri = (r + g + b) / 3;
    const cy = Math.floor(i / w);

    if (isBg[i] || cy >= bottomY) {
      rgba[i * 4] = 0;
      rgba[i * 4 + 1] = 0;
      rgba[i * 4 + 2] = 0;
      rgba[i * 4 + 3] = 0;
    } else {
      const cx = i % w;
      let hasBgNeighbor = false;
      if (cx > 0 && isBg[i - 1]) hasBgNeighbor = true;
      else if (cx < w - 1 && isBg[i + 1]) hasBgNeighbor = true;
      else if (cy > 0 && isBg[i - w]) hasBgNeighbor = true;
      else if (cy < h - 1 && isBg[i + w]) hasBgNeighbor = true;

      let alpha = 255;
      if (hasBgNeighbor && bri > 130) {
        alpha = Math.max(0, Math.min(255, Math.round(((item.bgThreshold - bri) / (item.bgThreshold - 130)) * 255)));
      }

      if (cy === bottomY - 1) alpha = Math.min(alpha, 140);

      // De-fringing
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

  const destJar = path.join(jarsDir, `${item.slug}.webp`);
  const destPreview = path.join(subpagesDir, `${item.slug}_preview.webp`);

  const trimmed = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim()
    .png()
    .toBuffer();

  await sharp(trimmed)
    .resize(995, 1600, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .sharpen({ sigma: 1.1, m1: 1.4, m2: 2.0 })
    .webp({ quality: 98, effort: 6 })
    .toFile(destJar);

  await sharp(trimmed)
    .resize(367, 481, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .sharpen({ sigma: 1.1, m1: 1.4, m2: 2.0 })
    .webp({ quality: 96, effort: 6 })
    .toFile(destPreview);

  // Analysis of bottom 100 rows
  const verify = await sharp(destJar).raw().toBuffer({ resolveWithObject: true });
  let whiteCount = 0;
  for (let y = verify.info.height - 100; y < verify.info.height; y++) {
    for (let x = 0; x < verify.info.width; x++) {
      const idx = (y * verify.info.width + x) * 4;
      const r = verify.data[idx], g = verify.data[idx+1], b = verify.data[idx+2], a = verify.data[idx+3];
      if (a > 30 && r > 190 && g > 190 && b > 190) {
        whiteCount++;
      }
    }
  }
  console.log(`✓ ${item.title.padEnd(26)}: bottomWhitePixels = ${whiteCount}`);
}

async function run() {
  console.log('Generating 6 Ultra-Luxury Black Flacons with mathematically 0 white pedestal...\n');
  for (const b of BOTTLES_CONFIG) {
    await processPackshot(b);
  }
  console.log('\nFinished!');
}

run().catch(console.error);
