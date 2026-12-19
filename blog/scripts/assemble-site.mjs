// Puts together exactly what andrija.ca serves, in _site/ at the repo root:
// every file in the repo that git doesn't ignore (minus dotfiles and the blog's source), plus the Astro build on top:
// the home page (/), the blog (/blog/) and their assets (/_astro/).
// .github/workflows/pages.yml runs this on every push to master; `npm run site` runs it to preview locally.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.join(root, '_site');
const blogDist = path.join(root, 'blog', 'dist');
if (!fs.existsSync(path.join(blogDist, 'index.html'))) {
  console.error('Build the blog first: cd blog && npm run build');
  process.exit(1);
}

fs.rmSync(out, { recursive: true, force: true });
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root }).toString().split('\0').filter(Boolean);
let copied = 0;
for (const file of files) {
  const parts = file.split('/');
  if (parts[0] === 'blog') continue; // the blog's source; its build is copied in below
  // GitHub Pages' old Jekyll build never published these, so neither do we.
  if (parts.some((p) => p.startsWith('.') || p.startsWith('_') || p === 'node_modules')) continue;
  const src = path.join(root, file);
  if (!fs.existsSync(src)) continue; // deleted but not committed yet
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  copied++;
}
fs.cpSync(blogDist, out, { recursive: true });
console.log(`_site/ ready: ${copied} site files plus the home page and the blog.`);
