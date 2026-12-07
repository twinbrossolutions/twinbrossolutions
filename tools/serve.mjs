import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    const name = decodeURIComponent(url.pathname);
    const file = path.resolve(root,'.' + name + (name.endsWith('/') ? 'index.html' : ''));
    if(!file.startsWith(root)) { res.writeHead(403); res.end('Forbidden'); return; }
    const body = await readFile(file);
    res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','X-Content-Type-Options':'nosniff'});
    res.end(body);
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(4180,'0.0.0.0',()=>console.log('TwinBros website: http://localhost:4180'));
