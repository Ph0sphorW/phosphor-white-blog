import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './site';

const posts = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(categories),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
