const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';
const files = fs.readdirSync(dir).filter(f => f.includes('packshot'));

async function inspect() {
  for (const f of files) {
    const meta = await sharp(path.join(dir, f)).metadata();
    console.log(f, `${meta.width}x${meta.height}`, meta.format);
  }
}
inspect();

