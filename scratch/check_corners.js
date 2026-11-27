const sharp = require('sharp');
const path = require('path');

const dir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';

async function checkCorners() {
  const file = 'acqua_di_gio_profumo_packshot_1793909568821.jpg';
  const img = sharp(path.join(dir, file));
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  console.log('Top-left pixel RGB:', data[0], data[1], data[2]);
  console.log('Top-right pixel RGB:', data[(info.width - 1) * 3], data[(info.width - 1) * 3 + 1], data[(info.width - 1) * 3 + 2]);
}
checkCorners();

