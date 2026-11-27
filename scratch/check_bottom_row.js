const sharp = require('sharp');
const path = require('path');

const file = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/luxury_black_perfume_packshot_1793909504336.jpg';

async function checkBottomRow() {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const y = info.height - 1;
  let minB = 255, maxB = 0;
  for (let x = 0; x < info.width; x++) {
    const idx = (y * info.width + x) * 3;
    const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
    if (b < minB) minB = b;
    if (b > maxB) maxB = b;
  }
  console.log(`Bottom row min brightness: ${minB}, max brightness: ${maxB}`);
}
checkBottomRow();

