const sharp = require('sharp');
const path = require('path');

async function inspect() {
  const meta = await sharp('e:/animtion/public/images/jars/ombre-leather.webp').metadata();
  console.log(meta);
  
  // Find non-transparent bounding box and look at bottom pixels
  const { data, info } = await sharp('e:/animtion/public/images/jars/ombre-leather.webp')
    .raw()
    .toBuffer({ resolveWithObject: true });
    
  console.log('Channels:', info.channels, 'Width:', info.width, 'Height:', info.height);
  
  // Sample pixels at the bottom of the bottle
  for (let y = info.height - 100; y < info.height; y += 10) {
    let rowWhite = 0;
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
      if (a > 100 && r > 200 && g > 200 && b > 200) {
        rowWhite++;
      }
    }
    if (rowWhite > 0) {
      console.log(`Row y=${y} has ${rowWhite} bright white pixels!`);
    }
  }
}
inspect();

