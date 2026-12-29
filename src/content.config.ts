import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      status: z.enum(['live', 'wip', 'archived']),
      technologies: z.array(z.string()),
      image: image().optional(),
      demoUrl: z.string().optional(),
      githubUrl: z.string().optional(),
      apiDocUrl: z.string().optional(),
      order: z.number().optional(),
      /** Mis en avant sur l'accueil. */
      featured: z.boolean().default(false),
    }),
});

export const collections = { blog, projects };
