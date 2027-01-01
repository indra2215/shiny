const http = require('http');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  let f = path.resolve(publicDir, '.' + p);
  if (!f.startsWith(publicDir + path.sep) && f !== publicDir) {
    res.writeHead(403);
    return res.end();
  }
  if (!path.extname(f)) f = path.join(publicDir, 'index.html');
  fs.readFile(f, (e, b) => {
    if (e) {
      res.writeHead(404);
      return res.end('Not found');
    }
    res.setHeader('Content-Type', mime[path.extname(f).toLowerCase()] || 'application/octet-stream');
    res.end(b);
  });
}).listen(process.env.PORT || 3000, () => {
  console.log('A Little Surprise: http://localhost:' + (process.env.PORT || 3000));
});
