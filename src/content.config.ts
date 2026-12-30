import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const base = z.object({
  lang: z.enum(['es', 'en']),
  key: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  order: z.number().default(100),
  related: z.string().optional(),
  draft: z.boolean().default(false),
})
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: base
    .extend({ date: z.coerce.date().optional() })
    .refine((p) => p.draft || !!p.date, 'Published articles require a date'),
})
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: base.extend({ cover: z.string().startsWith('/'), status: z.string() }),
})
export const collections = { blog, projects }
