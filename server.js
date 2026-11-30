// Минимальный статический сервер для превью (Kimi Work управляет жизненным циклом)
const http = require('http');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const argPort = (() => {
  const i = args.findIndex(a => a === '--port' || a === '-p');
  if (i !== -1 && args[i + 1]) return parseInt(args[i + 1], 10);
  const eq = args.find(a => a.startsWith('--port='));
  if (eq) return parseInt(eq.split('=')[1], 10);
  return NaN;
})();
const argHostI = args.findIndex(a => a === '--host');
const HOST = argHostI !== -1 && args[argHostI + 1] ? args[argHostI + 1] : '127.0.0.1';
const PORT = Number.isFinite(argPort) ? argPort : parseInt(process.env.PORT || '7100', 10);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const root = __dirname;
http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(root, path.normalize(urlPath));
  if (!filePath.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, HOST, () => {
  console.log(`Rich Line site: http://${HOST}:${PORT}/`);
});
