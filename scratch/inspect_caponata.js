const sharp = require('sharp');
const path = require('path');

async function inspectJars() {
  const caponata = await sharp('e:/animtion/public/images/jars/caponata.webp').metadata();
  console.log('caponata.webp:', caponata.width, 'x', caponata.height, 'hasAlpha:', caponata.hasAlpha, 'channels:', caponata.channels);
}
inspectJars();

