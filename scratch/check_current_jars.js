const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const jars = ['ombre-leather.webp', 'y-le-parfum.webp', 'acqua-di-gio-profumo.webp', 'acqua-di-gio-parfum.webp'];
const jarsDir = 'e:/animtion/public/images/jars';

async function check() {
  for (const j of jars) {
    const p = path.join(jarsDir, j);
    const meta = await sharp(p).metadata();
    console.log(j, meta.width, 'x', meta.height, 'hasAlpha:', meta.hasAlpha, 'size:', fs.statSync(p).size);
  }
}
check();

