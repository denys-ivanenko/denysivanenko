import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    // Short line under the title on the card.
    summary: z.string(),
    studio: z.string(),
    role: z.string(),
    platforms: z.array(z.string()),
    genre: z.string(),
    engine: z.array(z.string()).default([]),
    audience: z.enum(['Casual', 'Midcore', 'Midcore-hardcore', 'Hardcore', 'n/a']),
    status: z.enum([
      'Live',
      'Shipped',
      'Soft-launched',
      'Public playtest',
      'Prototype',
      'In development',
      'Paused',
      'Discontinued',
      'Sunset',
    ]),
    kind: z.enum(['studio', 'personal']).default('studio'),
    // Sort order, most recent first. Never rendered - the site prints no dates.
    order: z.number(),
    featured: z.boolean().default(false),

    /* ---- Images -------------------------------------------------------
       Drop files into `public/images/` and reference them from here as
       `/images/<file>`. Nothing else needs changing: the card, the modal and
       the gallery all pick them up automatically.

         cover  16:9  recommended 1600x900  - card thumbnail + modal header
         shots  16:9  recommended 1600x900  - gallery inside the modal

       Leave them out and the project renders a generated cover built from its
       own title and accent. That is a designed empty state, not a broken image,
       so the page is shippable before a single screenshot exists.
       See public/images/README.md.
    -------------------------------------------------------------------- */
    cover: z.string().optional(),
    shots: z.array(z.string()).default([]),

    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          note: z.string().optional(),
        })
      )
      .default([]),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
          kind: z.enum(['store', 'site', 'video', 'post']).default('site'),
        })
      )
      .default([]),
    linkNote: z.string().optional(),
  }),
});

export const collections = { projects };
