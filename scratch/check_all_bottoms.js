const sharp = require('sharp');
const path = require('path');

const brainDir = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772';

const bottles = [
  { slug: 'ombre-leather', file: 'luxury_black_perfume_packshot_1793909504336.jpg' },
  { slug: 'y-le-parfum', file: 'ysl_y_le_parfum_packshot_v3_1793909607777.jpg' },
  { slug: 'acqua-di-gio-profumo', file: 'acqua_di_gio_profumo_packshot_1793909568821.jpg' },
  { slug: 'sauvage-elixir', file: 'dior_sauvage_elixir_packshot_1793909576166.jpg' },
  { slug: 'bleu-de-chanel', file: 'bleu_de_chanel_parfum_packshot_1793909592153.jpg' },
  { slug: 'creed-aventus', file: 'creed_aventus_packshot_v3_1793909644931.jpg' }
];

async function checkAll() {
  for (const b of bottles) {
    const inputPath = path.join(brainDir, b.file);
    const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
    const w = info.width, h = info.height;
    
    let bottomY = 0;
    for (let y = h - 1; y >= 0; y--) {
      let darkCount = 0;
      for (let x = Math.floor(w * 0.15); x < Math.floor(w * 0.85); x++) {
        const idx = (y * w + x) * 3;
        const bri = (data[idx] + data[idx+1] + data[idx+2]) / 3;
        if (bri < 80) darkCount++;
      }
      if (darkCount > 40) {
        bottomY = y;
        break;
      }
    }
    console.log(`${b.slug.padEnd(25)}: bottomY = ${bottomY} / ${h}`);
  }
}
checkAll();

