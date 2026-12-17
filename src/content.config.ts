import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Match the previous collection loader's treatment of underscore-prefixed drafts.
const pattern = ['**/*.{md,mdx}', '!**/_*/**/*.{md,mdx}', '!**/_*.{md,mdx}'];

const dates = {
  date: z.string(),
  updated: z.string().date().optional(),
};

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern }),
  schema: z.object({
    title: z.string(),
    ...dates,
    tag: z.string().optional().default('GENERAL'),
    excerpt: z.string().optional(),
    image: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern }),
  schema: z.object({
    title: z.string(),
    ...dates,
    status: z.enum(['todo', 'in-progress', 'done', 'archived']).optional().default('todo'),
    file: z.string().optional(),
  }),
});

const studies = defineCollection({
  loader: glob({ base: './src/content/studies', pattern }),
  schema: z.object({
    title: z.string(),
    course: z.string(),
    ...dates,
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ...dates,
    image: z.string().optional(),
    technologies: z.array(z.string()),
    codeUrl: z.string().optional(),
    docsUrl: z.string().optional(),
    videoUrl: z.string().optional(),
  }),
});

export const collections = { posts, notes, studies, projects };
