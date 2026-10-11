import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  port: { type: 'string', default: process.env.PORT || '3000' },
  hostname: { type: 'string', default: '127.0.0.1' },
} });
const port = Number(values.port);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Choose a port from 1 to 65535.');
const root = resolve(fileURLToPath(new URL('../out/', import.meta.url)));
try { await stat(resolve(root, 'index.html')); }
catch { throw new Error('Static export missing. Run npm run build before npm run start.'); }
const types = { '.html':'text/html; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.ico':'image/x-icon', '.woff':'font/woff', '.woff2':'font/woff2' };
const server = createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405, { Allow:'GET, HEAD' }); res.end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep) && file !== root) { res.writeHead(403); res.end('Forbidden'); return; }
    try {
      if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
      const data = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Content-Length':data.length });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch {
      const data = await readFile(resolve(root, '404.html'));
      res.writeHead(404, { 'Content-Type':'text/html; charset=utf-8', 'Content-Length':data.length });
      res.end(req.method === 'HEAD' ? undefined : data);
    }
  } catch { res.writeHead(400); res.end('Bad request'); }
});
server.listen(port, values.hostname, () => console.log(`Math Atlas static export: http://${values.hostname}:${port}`));
