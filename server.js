// Local test server for the trip map. Serves index.html wrapped in a full HTML page,
// on all network interfaces so a phone on the same Wi-Fi can open it.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const PORT = Number(process.env.PORT) || 5500;
const HEAD = '<!doctype html><html lang="ms"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  '<style>[hidden]{display:none!important}</style></head><body>';

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url !== '/' && url !== '/index.html') { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, body) => {
    if (err) { res.writeHead(500); return res.end('index.html missing'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    // index.html is a full page now (for GitHub Pages); only wrap an older fragment
    res.end(/^\s*<!doctype/i.test(body) ? body : HEAD + body + '</body></html>');
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log(`PC:    http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces()))
    for (const a of list) if (a.family === 'IPv4' && !a.internal) console.log(`Phone: http://${a.address}:${PORT}`);
});
