const sharp = require('sharp');
const fs = require('fs');

async function processGallery() {
  const subpagesDir = 'public/images/subpages';

  // Gallery 1: Volcanic stone official campaign shot
  await sharp('scratch/bvlgari_cam_1.jpg')
    .resize(1600, 1000, { fit: 'cover' })
    .sharpen({ sigma: 1.1 })
    .webp({ quality: 92 })
    .toFile(`${subpagesDir}/bvlgari-man-in-black_gallery_1.webp`);

  // Gallery 2: Black box & flacon on black luxury reflective surface
  await sharp('scratch/bvlgari_cam_extra_1.jpg')
    .resize(1600, 1000, {
      fit: 'contain',
      background: { r: 8, g: 8, b: 10, alpha: 1 }
    })
    .sharpen({ sigma: 1.1 })
    .webp({ quality: 92 })
    .toFile(`${subpagesDir}/bvlgari-man-in-black_gallery_2.webp`);

  // Gallery 3: Pure flacon close-up on obsidian background
  const bottleBuffer = await sharp('scratch/bvlgari_parfumo.jpg')
    .resize(750, 950, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

  await sharp({
    create: {
      width: 1600,
      height: 1000,
      channels: 4,
      background: { r: 12, g: 12, b: 15, alpha: 1 }
    }
  })
    .composite([
      {
        input: bottleBuffer,
        gravity: 'center'
      }
    ])
    .sharpen({ sigma: 1.0 })
    .webp({ quality: 92 })
    .toFile(`${subpagesDir}/bvlgari-man-in-black_gallery_3.webp`);

  console.log('Successfully created all 3 gallery webps for Bvlgari Man In Black');
}

processGallery().catch(console.error);

