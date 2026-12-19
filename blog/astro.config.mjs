// The home page (the résumé, src/pages/index.astro) and the blog at andrija.ca/blog/. Posts live in ./posts, one folder per post.
// `npm run dev` serves both at http://localhost:4321/ and the rest of the site (/automation/, /assets/, /demo/...) from the repo root,
// so links, fonts and the live demos work exactly like they do on andrija.ca.
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import codeTheme, { codeThemeDark } from './src/lib/code-theme.mjs';

const siteRoot = fileURLToPath(new URL('..', import.meta.url));
const blogDir = fileURLToPath(new URL('.', import.meta.url));

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain', '.xml': 'application/xml',
};

// Dev only: answer requests outside /blog/ from the repo root, the same files GitHub Pages serves.
function serveSiteRoot() {
  return {
    name: 'serve-site-root',
    apply: 'serve',
    // Runs after Astro has added its middleware, then jumps ahead of it. Anything that isn't a file in the repo falls through to Astro.
    configureServer: (server) => () => {
      server.middlewares.stack.unshift({ route: '', handle: (req, res, next) => {
        const url = decodeURIComponent((req.url || '/').split('?')[0]);
        if (url === '/blog' || url.startsWith('/blog/') || url.startsWith('/@') || url.startsWith('/node_modules/')) return next();
        let file = path.join(siteRoot, url);
        if (!file.startsWith(siteRoot) || file.startsWith(blogDir) || /[\\/]\./.test(path.relative(siteRoot, file))) return next();
        try {
          if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
          fs.accessSync(file);
        } catch {
          return next();
        }
        res.setHeader('Content-Type', types[path.extname(file).toLowerCase()] || 'application/octet-stream');
        fs.createReadStream(file).pipe(res);
      } });
    },
  };
}

export default defineConfig({
  site: 'https://andrija.ca',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: { themes: { light: codeTheme, dark: codeThemeDark }, defaultColor: 'light', wrap: false },
  },
  vite: {
    plugins: [serveSiteRoot()],
    // the home page optimizes pictures that live in the repo root (/projects, /assets, /res)
    server: { fs: { allow: [siteRoot] } },
  },
});
