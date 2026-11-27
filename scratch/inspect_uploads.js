const sharp = require('sharp');
const path = require('path');

const files = [
  'media_1793905848185_8992b48c.jpg',
  'media_1793905859769_652966f8.jpg',
  'media_1793905867839_1464c816.jpg',
  'media_1793905877370_b3738c98.jpg'
];
const base = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/';

async function run() {
  for (const f of files) {
    const meta = await sharp(path.join(base, f)).metadata();
    console.log(f, meta.width, 'x', meta.height, meta.format);
  }
}
run();

