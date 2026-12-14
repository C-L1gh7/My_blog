import type { CollectionEntry } from 'astro:content';

type DatedEntry = { data: { date: string } };

export function newestFirst(a: DatedEntry, b: DatedEntry) {
    return Date.parse(b.data.date) - Date.parse(a.data.date);
}

export function toPostSummary(post: CollectionEntry<'posts'>) {
    return { ...post.data, id: post.id, slug: post.slug };
}
