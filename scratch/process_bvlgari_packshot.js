const sharp = require('sharp');
const fs = require('fs');

async function processBvlgari() {
  const input = 'scratch/bvlgari_man_in_black_raw.png';
  const destJar = 'public/images/jars/bvlgari-man-in-black.webp';
  const destPreview = 'public/images/subpages/bvlgari-man-in-black_preview.webp';

  const trimmed = await sharp(input)
    .trim()
    .png()
    .toBuffer();

  const meta = await sharp(trimmed).metadata();
  console.log('Trimmed size:', meta.width, 'x', meta.height);

  await sharp(trimmed)
    .resize(995, 1600, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .sharpen({ sigma: 1.1, m1: 1.4, m2: 2.0 })
    .webp({ quality: 98, effort: 6 })
    .toFile(destJar);

  await sharp(trimmed)
    .resize(367, 481, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .sharpen({ sigma: 1.1, m1: 1.4, m2: 2.0 })
    .webp({ quality: 96, effort: 6 })
    .toFile(destPreview);

  console.log('Saved', destJar, 'and', destPreview);
}

processBvlgari().catch(console.error);

