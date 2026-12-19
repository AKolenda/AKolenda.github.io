// What a post's front matter can hold. Posts live in /blog/posts/<slug>/index.mdx (images sit next to it).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    base: './posts',
    pattern: ['**/*.{md,mdx}', '!**/_*'],
    // posts/my-post/index.mdx -> "my-post"
    generateId: ({ entry }) => entry.replace(/(^|\/)index\.mdx?$/, '').replace(/\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One or two sentences. Used for Google, link previews and the RSS feed.
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      // Big picture at the top of the post and on its card in the list. A path next to the post, e.g. ./hero.png
      hero: image().optional(),
      heroAlt: z.string().optional(),
      // No hero picture? The card gets a drawn cover in one of these moods.
      cover: z.enum(['aurora', 'dusk', 'storm', 'graphite', 'mist']).default('aurora'),
      // Drafts show up in `npm run dev` only. They are never built for andrija.ca.
      draft: z.boolean().default(false),
      // Posts that belong together: same series name on each, numbered with part. Adds "Part 1 of 3" links.
      series: z.string().optional(),
      part: z.number().int().positive().optional(),
    }),
});

export const collections = { posts };
