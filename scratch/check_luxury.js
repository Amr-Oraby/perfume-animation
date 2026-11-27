const sharp = require('sharp');
const path = require('path');

const dir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';

async function checkLuxury() {
  const file = 'luxury_black_perfume_packshot_1793909504336.jpg';
  const img = sharp(path.join(dir, file));
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  console.log('luxury_black_perfume:', info.width, info.height);
  console.log('Top-left RGB:', data[0], data[1], data[2]);
}
checkLuxury();

