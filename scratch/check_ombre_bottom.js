const sharp = require('sharp');

async function checkOmbre() {
  const { data, info } = await sharp('e:/animtion/public/images/jars/ombre-leather.webp')
    .raw()
    .toBuffer({ resolveWithObject: true });
    
  // Find where alpha > 0 and brightness > 200
  for (let y = 1400; y < info.height; y += 10) {
    let whitePixels = [];
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
      if (a > 50 && r > 200 && g > 200 && b > 200) {
        whitePixels.push(x);
      }
    }
    if (whitePixels.length > 0) {
      console.log(`y=${y}: ${whitePixels.length} white pixels, from x=${whitePixels[0]} to x=${whitePixels[whitePixels.length - 1]}`);
    }
  }
}
checkOmbre();

