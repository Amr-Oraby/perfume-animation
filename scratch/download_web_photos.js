const https = require('https');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Handpicked high-resolution luxury black perfume and fragrance bottle photography from Unsplash & Pexels
const photoCatalog = [
  // Dior Sauvage Elixir
  {
    key: 'sauvage_campaign',
    url: 'https://images.pexels.com/photos/12562775/pexels-photo-12562775.jpeg?auto=compress&cs=tinysrgb&w=2000'
  },
  {
    key: 'sauvage_detail',
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?fm=jpg&q=85&w=2000'
  },
  {
    key: 'sauvage_macro',
    url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?fm=jpg&q=85&w=2000'
  },

  // Bleu de Chanel
  {
    key: 'chanel_campaign',
    url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?fm=jpg&q=85&w=2000'
  },
  {
    key: 'chanel_detail',
    url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?fm=jpg&q=85&w=2000'
  },
  {
    key: 'chanel_macro',
    url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?fm=jpg&q=85&w=2000'
  },

  // Tom Ford Noir Extreme
  {
    key: 'noir_campaign',
    url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?fm=jpg&q=85&w=2000'
  },
  {
    key: 'noir_detail',
    url: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?fm=jpg&q=85&w=2000'
  },
  {
    key: 'noir_macro',
    url: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?fm=jpg&q=85&w=2000'
  },

  // Creed Absolu Aventus Noir
  {
    key: 'creed_campaign',
    url: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?fm=jpg&q=85&w=2000'
  },
  {
    key: 'creed_detail',
    url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?fm=jpg&q=85&w=2000'
  },
  {
    key: 'creed_macro',
    url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?fm=jpg&q=85&w=2000'
  },

  // Additional atmospheric shots for Ombre Leather, YSL Y, Acqua Di Gio
  {
    key: 'dark_leather_macro',
    url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?fm=jpg&q=85&w=2000'
  },
  {
    key: 'dark_water_slate',
    url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?fm=jpg&q=85&w=2000'
  },
  {
    key: 'dark_silk_smoke',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?fm=jpg&q=85&w=2000'
  }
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
  const dir = 'e:/animtion/scratch/web_photos';
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  for (const item of photoCatalog) {
    const dest = path.join(dir, `${item.key}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) {
      console.log('Already downloaded:', item.key);
      continue;
    }
    try {
      console.log('Downloading', item.key, '...');
      await download(item.url, dest);
      const meta = await sharp(dest).metadata();
      console.log(`✓ ${item.key}: ${meta.width}x${meta.height}`);
    } catch (e) {
      console.error(`✗ ${item.key}:`, e.message);
    }
  }
}
run();

