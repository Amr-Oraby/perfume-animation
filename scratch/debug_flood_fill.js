const sharp = require('sharp');
const path = require('path');

const inputPath = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/luxury_black_perfume_packshot_1793909504336.jpg';

async function debugFloodFill() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  
  // Look at the bottom 150 rows of data
  for (let y = h - 150; y < h; y += 10) {
    let rowMin = 255, rowMax = 0, avg = 0;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 3;
      const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (b < rowMin) rowMin = b;
      if (b > rowMax) rowMax = b;
      avg += b;
    }
    console.log(`y=${y}: min=${rowMin.toFixed(1)}, max=${rowMax.toFixed(1)}, avg=${(avg/w).toFixed(1)}`);
  }
}
debugFloodFill();

