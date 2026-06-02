const http = require('http');
http.get('http://localhost:3000/bonbon.jpeg', res => {
  console.log('STATUS', res.statusCode);
  console.log('TYPE', res.headers['content-type']);
  res.resume();
}).on('error', e => console.error('ERR', e.message));
