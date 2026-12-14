import { defineCollection, z } from 'astro:content';

const dates = {
  date: z.string(),
  updated: z.string().date().optional(),
};

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    ...dates,
    tag: z.string().optional().default('GENERAL'),
    excerpt: z.string().optional(),
    image: z.string().optional(),
  }),
});

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    ...dates,
    status: z.enum(['todo', 'in-progress', 'done', 'archived']).optional().default('todo'),
    file: z.string().optional(),
  }),
});

const studies = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    course: z.string(),
    ...dates,
    image: z.string().optional(),
  }),
});

const projects = defineCollection({
  type: 'content',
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
