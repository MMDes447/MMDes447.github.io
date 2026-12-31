import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { draftFiles } from './lib/drafts.mjs';

// Drafts load in `npm run dev` only. In a production build they are never read,
// so neither their text nor their images can reach the published site.
const hiddenDrafts = import.meta.env.PROD ? draftFiles().map((name) => `!${name}`) : [];

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: ['**/*.md', ...hiddenDrafts] }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // Required on purpose, so a note is never published by accident.
    draft: z.boolean(),
  }),
});

const publications = defineCollection({
  loader: file('src/data/publications.yaml', {
    // Keep the order of the file.
    parser: (text) => (parse(text) as object[]).map((paper, order) => ({ ...paper, order })) as never,
  }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    details: z.string().optional(),
    year: z.number().int(),
    doi: z.string().regex(/^10\.\d{4,}\/\S+$/, 'Write only the DOI, for example 10.3390/en18195313').optional(),
    url: z.url().optional(),
    bibtex: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { notes, publications };
