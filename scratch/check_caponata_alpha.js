const sharp = require('sharp');

async function check() {
  const { data, info } = await sharp('e:/animtion/public/images/jars/caponata.webp')
    .raw()
    .toBuffer({ resolveWithObject: true });
  
  let transparentCount = 0;
  let solidCount = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] === 0) transparentCount++;
    else if (data[i] === 255) solidCount++;
  }
  console.log('Total pixels:', info.width * info.height);
  console.log('Transparent pixels (alpha=0):', transparentCount, (transparentCount / (info.width * info.height) * 100).toFixed(1) + '%');
  console.log('Solid pixels (alpha=255):', solidCount, (solidCount / (info.width * info.height) * 100).toFixed(1) + '%');
}
check();

