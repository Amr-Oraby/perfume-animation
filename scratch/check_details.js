const sharp = require('sharp');

async function checkDetails() {
  for (const s of ['sauvage-elixir', 'creed-aventus']) {
    const p = `e:/animtion/public/images/jars/${s}.webp`;
    const { data, info } = await sharp(p).raw().toBuffer({ resolveWithObject: true });
    
    for (let y = info.height - 30; y < info.height; y += 5) {
      let whiteCount = 0;
      for (let x = 0; x < info.width; x++) {
        const idx = (y * info.width + x) * 4;
        const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
        if (a > 30 && r > 200 && g > 200 && b > 200) whiteCount++;
      }
      console.log(`${s} at y=${y}: ${whiteCount} white pixels`);
    }
  }
}
checkDetails();

