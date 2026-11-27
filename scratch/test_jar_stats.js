const sharp = require('sharp');
const path = require('path');

async function testWhatIsInJar() {
  const meta = await sharp('e:/animtion/public/images/jars/ombre-leather.webp').stats();
  console.log('ombre-leather channels:', meta.channels.map(c => ({ mean: c.mean.toFixed(1), stdev: c.stdev.toFixed(1) })));
  
  const yMeta = await sharp('e:/animtion/public/images/jars/y-le-parfum.webp').stats();
  console.log('y-le-parfum channels:', yMeta.channels.map(c => ({ mean: c.mean.toFixed(1), stdev: c.stdev.toFixed(1) })));
}
testWhatIsInJar();

