const https = require('https');

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function search() {
  const html = await fetchJson('https://unsplash.com/napi/search/photos?query=black+perfume+bottle+luxury&per_page=15');
  try {
    const json = JSON.parse(html);
    console.log('Results count:', json.results ? json.results.length : 0);
    if (json.results) {
      json.results.slice(0, 10).forEach((r, i) => {
        console.log(i, r.id, r.alt_description, r.urls.raw);
      });
    }
  } catch (e) {
    console.error('Parse error:', e.message);
  }
}
search();

