import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const workSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  year: z.string(),
  role: z.string(),
  outcome: z.string(),
  order: z.number(),
  slug: z.string(),
  thumbnail: z.string().optional(),
  images: z.array(z.string()).optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
      })
    )
    .optional(),
  credits: z
    .array(
      z.object({
        role: z.string(),
        name: z.string(),
      })
    )
    .optional(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work/en' }),
  schema: workSchema,
});

const workPt = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work/pt' }),
  schema: workSchema,
});

export const collections = { work, 'work-pt': workPt };
