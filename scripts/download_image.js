const https = require('https');
const fs = require('fs');
const out = 'public/bonbon.jpeg';
const url = 'https://silver-conkies-4ecc00.netlify.app/bonbon.jpeg';
https.get(url, (res) => {
  if (res.statusCode !== 200) {
    console.error('STATUS', res.statusCode);
    process.exit(1);
  }
  const file = fs.createWriteStream(out);
  res.pipe(file);
  file.on('finish', () => { file.close(); console.log('DOWNLOADED', out); });
}).on('error', (e) => { console.error('ERR', e.message); process.exit(1); });
