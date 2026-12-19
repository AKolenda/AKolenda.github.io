// Serves _site/ (made by assemble-site.mjs) at http://localhost:4322 so you can check the whole site as it will go live.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../_site/', import.meta.url));
const port = Number(process.env.PORT || 4322);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain',
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url || '/', 'http://x').pathname);
    let file = path.join(root, url);
    if (!file.startsWith(root)) return res.writeHead(403).end();
    try {
      if (fs.statSync(file).isDirectory()) {
        if (!url.endsWith('/')) return res.writeHead(301, { Location: `${url}/` }).end();
        file = path.join(file, 'index.html');
      }
      const body = fs.readFileSync(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('404');
    }
  })
  .listen(port, () => console.log(`The whole site, as it will go live: http://localhost:${port}/`));
