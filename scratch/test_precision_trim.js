const sharp = require('sharp');
const path = require('path');

const inputPath = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/luxury_black_perfume_packshot_1793909504336.jpg';

async function testPrecisionTrim() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;

  // 1. Detect bottom of bottle body precisely
  let bottomY = 0;
  for (let y = h - 1; y >= 0; y--) {
    let darkCount = 0;
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x++) {
      const idx = (y * w + x) * 3;
      const bri = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (bri < 75) darkCount++;
    }
    if (darkCount > 40) {
      bottomY = y;
      break;
    }
  }

  // 2. Flood-fill from outer edges down to bottomY + 2
  const isBg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0, tail = 0;

  // Enqueue top and side borders
  for (let x = 0; x < w; x++) {
    isBg[x] = 1; queue[tail++] = x; // top row
    // Any row below bottomY + 2 is 100% background!
    for (let y = bottomY + 3; y < h; y++) {
      isBg[y * w + x] = 1;
    }
  }

  for (let y = 0; y <= bottomY + 2; y++) {
    isBg[y * w] = 1; queue[tail++] = y * w;
    isBg[y * w + (w - 1)] = 1; queue[tail++] = y * w + (w - 1);
  }

  const threshold = 160; // Any exterior pixel with brightness > 160 is background!
  while (head < tail) {
    const curr = queue[head++];
    const cx = curr % w;
    const cy = Math.floor(curr / w);
    if (cy > bottomY + 2) continue;

    const neighbors = [
      cx > 0 ? curr - 1 : -1,
      cx < w - 1 ? curr + 1 : -1,
      cy > 0 ? curr - w : -1,
      cy <= bottomY + 1 ? curr + w : -1
    ];

    for (const n of neighbors) {
      if (n !== -1 && !isBg[n]) {
        const bri = (data[n * 3] + data[n * 3 + 1] + data[n * 3 + 2]) / 3;
        if (bri >= threshold) {
          isBg[n] = 1;
          queue[tail++] = n;
        }
      }
    }
  }

  // 3. Create RGBA buffer
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3];
    const g = data[i * 3 + 1];
    const b = data[i * 3 + 2];
    const bri = (r + g + b) / 3;
    const cy = Math.floor(i / w);

    if (isBg[i] || cy > bottomY + 2) {
      rgba[i * 4] = 0; rgba[i * 4 + 1] = 0; rgba[i * 4 + 2] = 0; rgba[i * 4 + 3] = 0;
    } else {
      // De-fringe & edge smooth
      const cx = i % w;
      let hasBgNeighbor = false;
      if (cx > 0 && isBg[i - 1]) hasBgNeighbor = true;
      else if (cx < w - 1 && isBg[i + 1]) hasBgNeighbor = true;
      else if (cy > 0 && isBg[i - w]) hasBgNeighbor = true;
      else if (cy < h - 1 && isBg[i + w]) hasBgNeighbor = true;

      let alpha = 255;
      if (hasBgNeighbor && bri > 140) {
        alpha = Math.max(0, Math.min(255, Math.round(((threshold - bri) / (threshold - 140)) * 255)));
      }

      // If at the very bottom cut edge, gently taper alpha
      if (cy === bottomY + 2) alpha = Math.min(alpha, 80);
      if (cy === bottomY + 1) alpha = Math.min(alpha, 180);

      rgba[i * 4] = r;
      rgba[i * 4 + 1] = g;
      rgba[i * 4 + 2] = b;
      rgba[i * 4 + 3] = alpha;
    }
  }

  // 4. Save and inspect
  const outPath = 'e:/animtion/scratch/test_tom_ford_clean.webp';
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim()
    .resize(995, 1600, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .sharpen({ sigma: 1.2, m1: 1.5, m2: 2.0 })
    .webp({ quality: 98, effort: 6 })
    .toFile(outPath);

  // Verify bottom rows of output
  const testImg = await sharp(outPath).raw().toBuffer({ resolveWithObject: true });
  let bottomWhiteCount = 0;
  for (let y = testImg.info.height - 100; y < testImg.info.height; y++) {
    for (let x = 0; x < testImg.info.width; x++) {
      const idx = (y * testImg.info.width + x) * 4;
      const r = testImg.data[idx], g = testImg.data[idx+1], b = testImg.data[idx+2], a = testImg.data[idx+3];
      if (a > 30 && r > 200 && g > 200 && b > 200) {
        bottomWhiteCount++;
      }
    }
  }
  console.log('✓ Precision trim finished. Bright white pixels in bottom 100 rows:', bottomWhiteCount);
}
testPrecisionTrim();

