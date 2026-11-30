// Máy chủ tĩnh nhỏ để xem thử xem-thu/*.html trên máy: node xem-thu/serve.mjs
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
createServer(async (q, r) => { try { const f = await readFile(new URL('.' + decodeURIComponent(q.url.split('?')[0]), import.meta.url)); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(f) } catch { r.writeHead(404); r.end() } }).listen(3002);
