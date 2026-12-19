// npm run new -- "How the jobs board works"
// Makes blog/posts/how-the-jobs-board-works/index.mdx as a draft and prints where to see it.
import fs from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Give the post a title:  npm run new -- "How the jobs board works"');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60)
  .replace(/-+$/, '');
const dir = new URL(`../posts/${slug}/`, import.meta.url);
if (fs.existsSync(dir)) {
  console.error(`posts/${slug} already exists.`);
  process.exit(1);
}
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
  new URL('index.mdx', dir),
  `---
title: ${JSON.stringify(title)}
description: One or two sentences. Shown on Google, in link previews and in the RSS feed.
date: ${today}
# hero: ./hero.png
# heroAlt: What the hero picture shows
cover: aurora
draft: true
---

Start writing here. Put pictures in this folder and add one on its own line with \`![what it shows](./picture.png)\`.

Every block (Stage, Row, Figure, Compare, Video, Browser, Note, Sources, Quote) is in the Visual kit post with the lines that make it:
http://localhost:4321/blog/visual-kit/

When the post is ready, delete the draft line and push.
`,
);
console.log(`Made blog/posts/${slug}/index.mdx (a draft).`);
console.log(`Run npm run dev, then open http://localhost:4321/blog/${slug}/`);
