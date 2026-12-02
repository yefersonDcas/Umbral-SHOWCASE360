import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('./dist/', import.meta.url));
const basePath = '/English.5/';
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.woff2':'font/woff2', '.json':'application/json' };
const server = http.createServer(async (req,res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (pathname === '/__umbral/status') {
      res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
      return res.end(JSON.stringify({app:'umbral-local-demo'}));
    }
    if (pathname === '/__umbral/stop') {
      if (req.method !== 'POST' || req.headers['x-umbral-local'] !== '1' || req.headers.origin) { res.writeHead(403); return res.end(); }
      res.writeHead(200); res.end('Stopped');
      setImmediate(() => { server.close(() => process.exit(0)); server.closeIdleConnections(); });
      return;
    }
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); return res.end(); }
    if (pathname === '/' || pathname === '/English.5') { res.writeHead(302,{'Location':basePath}); return res.end(); }
    if (pathname.startsWith(basePath)) pathname = '/' + pathname.slice(basePath.length);
    const file = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
    if (!file.startsWith(path.resolve(root) + path.sep)) { res.writeHead(403); return res.end(); }
    if (!(await stat(file)).isFile()) throw new Error('not found');
    res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-cache'});
    res.end(await readFile(file));
  } catch { res.writeHead(404); res.end('Not found'); }
});
server.on('error', error => { console.error(error.code === 'EADDRINUSE' ? 'El puerto 4173 ya esta en uso.' : error.message); process.exitCode = 1; });
server.listen(4173,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:4173${basePath}`));
