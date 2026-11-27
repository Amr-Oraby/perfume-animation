const sharp = require('sharp');

async function finalCheck() {
  const { data, info } = await sharp('e:/animtion/public/images/jars/ombre-leather.webp')
    .raw()
    .toBuffer({ resolveWithObject: true });
    
  console.log('Final dimensions:', info.width, 'x', info.height);
  // Check the last 60 rows
  for (let y = info.height - 60; y < info.height; y += 10) {
    let rowPixels = [];
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
      if (a > 10) {
        rowPixels.push({ x, r, g, b, a });
      }
    }
    if (rowPixels.length > 0) {
      const avgR = (rowPixels.reduce((s, p) => s + p.r, 0) / rowPixels.length).toFixed(1);
      const avgG = (rowPixels.reduce((s, p) => s + p.g, 0) / rowPixels.length).toFixed(1);
      const avgB = (rowPixels.reduce((s, p) => s + p.b, 0) / rowPixels.length).toFixed(1);
      console.log(`y=${y}: ${rowPixels.length} visible pixels, avg RGB: (${avgR}, ${avgG}, ${avgB})`);
    } else {
      console.log(`y=${y}: 0 visible pixels (100% transparent)`);
    }
  }
}
finalCheck();

