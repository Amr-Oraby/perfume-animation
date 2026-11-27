const sharp = require('sharp');
const path = require('path');

const file = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/luxury_black_perfume_packshot_1793909504336.jpg';

async function checkRaw() {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  console.log('Raw info:', info);
  
  // Look at rows near bottom of bottle (say from 70% to 100% height)
  for (let y = Math.floor(info.height * 0.7); y < info.height; y += 20) {
    let dark = 0, bright = 0;
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 3;
      const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (b < 60) dark++;
      else if (b > 220) bright++;
    }
    console.log(`y=${y}: dark=${dark}, bright=${bright}, other=${info.width - dark - bright}`);
  }
}
checkRaw();

