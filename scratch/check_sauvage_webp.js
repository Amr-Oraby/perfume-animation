const sharp = require('sharp');

async function checkSauvageWebp() {
  const { data, info } = await sharp('e:/animtion/public/images/jars/sauvage-elixir.webp')
    .raw()
    .toBuffer({ resolveWithObject: true });
    
  for (let y = info.height - 100; y < info.height; y += 10) {
    let count = 0;
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
      if (a > 30 && r > 190 && g > 190 && b > 190) count++;
    }
    if (count > 0) console.log(`y=${y}: ${count} pixels`);
  }
}
checkSauvageWebp();

