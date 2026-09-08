import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const escritos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/escritos' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Reflexiones'),
    description: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const momentos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/momentos' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { escritos, momentos };
