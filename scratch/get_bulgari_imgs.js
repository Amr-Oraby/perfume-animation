const https = require('https');

https.get('https://www.bulgari.com/en-int/41484.html', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const regex = /https:\/\/[^"']+\.(?:png|jpg|webp)/gi;
    const matches = d.match(regex) || [];
    console.log('Matches:', matches.filter(u => u.includes('bulgari')).slice(0, 10));
  });
});

