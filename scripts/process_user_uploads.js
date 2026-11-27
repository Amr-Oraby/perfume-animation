const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const uploads = [
  {
    slug: 'ombre-leather',
    src: 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/media_1793905848185_8992b48c.jpg',
    tint: '#171513',
    title: 'Tom Ford Ombré Leather on black leather jacket'
  },
  {
    slug: 'y-le-parfum',
    src: 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/media_1793905859769_652966f8.jpg',
    tint: '#0e1014',
    title: 'YSL Y Le Parfum on black cloth'
  },
  {
    slug: 'acqua-di-gio-profumo',
    src: 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/media_1793905867839_1464c816.jpg',
    tint: '#0f1518',
    title: 'Acqua Di Giò Profumo on black silk'
  },
  {
    slug: 'acqua-di-gio-parfum',
    src: 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/media_1793905877370_b3738c98.jpg',
    tint: '#111619',
    title: 'Acqua Di Giò Parfum on wet rock & mist'
  }
];

const subpagesDir = 'e:/animtion/public/images/subpages';

async function processUserUploads() {
  for (const item of uploads) {
    console.log(`Processing user upload for ${item.slug}...`);

    // 1. Copy raw file
    const rawDest = path.join(subpagesDir, `${item.slug}_campaign.jpg`);
    fs.copyFileSync(item.src, rawDest);

    // 2. Generate preview (367 x 481)
    const previewDest = path.join(subpagesDir, `${item.slug}_preview.webp`);
    await sharp(item.src)
      .resize(367, 481, {
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: 92 })
      .toFile(previewDest);
    console.log(`Generated ${previewDest}`);

    // 3. Generate gallery 1 (1600 x 1000)
    // Create an ultra-luxury editorial composite:
    // Blurred, dark moody atmospheric background with dark vignette, plus centered high-res portrait photo with drop shadow and crisp border
    const gallery1Dest = path.join(subpagesDir, `${item.slug}_gallery_1.webp`);
    
    // Background: resize and blur original heavily, darken it
    const bg = await sharp(item.src)
      .resize(1600, 1000, { fit: 'cover' })
      .blur(45)
      .modulate({ brightness: 0.35, saturation: 0.8 })
      .toBuffer();

    // Foreground bottle photo: resize to height 920 with subtle rounded corners
    const fg = await sharp(item.src)
      .resize({ height: 920, fit: 'inside' })
      .toBuffer();

    const fgMeta = await sharp(fg).metadata();
    const leftPos = Math.round((1600 - fgMeta.width) / 2);
    const topPos = Math.round((1000 - fgMeta.height) / 2);

    // Vignette overlay
    const vignetteSvg = `
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="vig" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0" />
          <stop offset="50%" stop-color="#000000" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0.85" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#vig)" />
      <!-- Subtle luxury border frame around photo -->
      <rect x="${leftPos - 2}" y="${topPos - 2}" width="${fgMeta.width + 4}" height="${fgMeta.height + 4}" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5" />
    </svg>
    `;

    await sharp(bg)
      .composite([
        {
          input: fg,
          left: leftPos,
          top: topPos
        },
        {
          input: Buffer.from(vignetteSvg),
          left: 0,
          top: 0
        }
      ])
      .webp({ quality: 92 })
      .toFile(gallery1Dest);

    console.log(`Generated ${gallery1Dest}`);
  }
}

processUserUploads().catch(console.error);
