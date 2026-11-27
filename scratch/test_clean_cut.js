const sharp = require('sharp');
const path = require('path');

const inputPath = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/luxury_black_perfume_packshot_1793909504336.jpg';

async function testCleanCut() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;

  // Let's inspect where the bottle actually ends at the bottom
  // A black bottle has dark pixels (say R < 90, G < 90, B < 90)
  // Let's find the bottom-most row that contains the dark bottle body
  let bottleBottomY = 0;
  for (let y = h - 1; y >= 0; y--) {
    let darkCount = 0;
    for (let x = Math.floor(w * 0.2); x < Math.floor(w * 0.8); x++) {
      const idx = (y * w + x) * 3;
      const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (b < 75) darkCount++;
    }
    if (darkCount > 50) {
      bottleBottomY = y;
      break;
    }
  }
  console.log('Bottle bottom Y is detected at:', bottleBottomY, 'out of total height:', h);
}
testCleanCut();

