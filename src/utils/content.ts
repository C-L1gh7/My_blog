import type { CollectionEntry } from 'astro:content';

export const noteStatusLabels = {
  todo: 'TODO',
  'in-progress': 'IN PROGRESS',
  done: 'COMPLETED',
  archived: 'ARCHIVED',
} as const;

// Older entries use single-digit months and sometimes have leading whitespace.
export function normalizeDate(date: string) {
    return date.trim().replace(/-(\d)(?=-|$)/g, '-0$1');
}

type DatedEntry = { data: { date: string } };

export function newestFirst(a: DatedEntry, b: DatedEntry) {
    return Date.parse(b.data.date) - Date.parse(a.data.date);
}

export function toPostSummary(post: CollectionEntry<'posts'>) {
    return { ...post.data, id: post.id, slug: post.id };
}
