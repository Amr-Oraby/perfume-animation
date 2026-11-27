const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const testUrls = [
  { name: 'chanel_black', url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?fm=jpg&q=80&w=1600' },
  { name: 'sauvage_dark', url: 'https://images.pexels.com/photos/12562775/pexels-photo-12562775.jpeg?auto=compress&cs=tinysrgb&w=1600' },
  { name: 'perfume_smoke', url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?fm=jpg&q=80&w=1600' },
  { name: 'perfume_noir', url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?fm=jpg&q=80&w=1600' }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed with status ${res.statusCode}`));
      }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close();
        resolve(dest);
      });
    }).on('error', reject);
  });
}

async function run() {
  const tmpDir = 'e:/animtion/scratch/test_dl';
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

  for (const item of testUrls) {
    const dest = path.join(tmpDir, `${item.name}.jpg`);
    try {
      console.log('Downloading', item.name, '...');
      await download(item.url, dest);
      const meta = await sharp(dest).metadata();
      console.log('✓ Success:', item.name, `${meta.width}x${meta.height}`, meta.format);
    } catch (e) {
      console.error('✗ Error downloading', item.name, e.message);
    }
  }
}
run();

