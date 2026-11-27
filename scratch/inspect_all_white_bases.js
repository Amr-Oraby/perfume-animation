const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const jarsDir = 'e:/animtion/public/images/jars';
const files = fs.readdirSync(jarsDir).filter(f => f.endsWith('.webp'));

async function inspectAllJars() {
  for (const f of files) {
    const p = path.join(jarsDir, f);
    const { data, info } = await sharp(p).raw().toBuffer({ resolveWithObject: true });
    
    // Check for bright white/gray pixels where alpha > 0
    let totalBright = 0;
    let bottomBright = 0;
    const bottomThresholdY = info.height * 0.85;

    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const idx = (y * info.width + x) * 4;
        const r = data[idx], g = data[idx+1], b = data[idx+2], a = data[idx+3];
        if (a > 30 && r > 210 && g > 210 && b > 210) {
          totalBright++;
          if (y > bottomThresholdY) {
            bottomBright++;
          }
        }
      }
    }
    console.log(`${f.padEnd(30)}: bottomBright = ${bottomBright}, totalBright = ${totalBright}`);
  }
}
inspectAllJars();

