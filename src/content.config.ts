import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/case-studies' }),
  schema: z.object({
    client: z.string(),
    what: z.string(),
    title: z.string(),
    summary: z.string(),
    photo: z.string(),
    site: z.url(),
    order: z.number(),
    quote: z.string(),
    quoteName: z.string(),
    quoteRole: z.string(),
  }),
});

export const collections = { caseStudies };
