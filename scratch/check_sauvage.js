const sharp = require('sharp');
const path = require('path');

const file = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/dior_sauvage_elixir_packshot_1793909576166.jpg';

async function checkSauvage() {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  for (let y = 880; y < 960; y += 5) {
    let dark = 0, mid = 0, bright = 0;
    for (let x = 200; x < 800; x++) {
      const idx = (y * info.width + x) * 3;
      const b = (data[idx] + data[idx+1] + data[idx+2]) / 3;
      if (b < 80) dark++;
      else if (b > 180) bright++;
      else mid++;
    }
    console.log(`y=${y}: dark=${dark}, mid=${mid}, bright=${bright}`);
  }
}
checkSauvage();

