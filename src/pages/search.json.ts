import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import type { GlassSearchItem } from '../components/liquid-glass/glass-search';
import { newestFirst, normalizeDate, noteStatusLabels, toPostSummary } from '../utils/content';

export type SearchIndex = Record<CollectionKey, GlassSearchItem[]>;

// Index the visible project and note text, excluding Markdown syntax and link targets.
function cardText(entry: CollectionEntry<'projects' | 'notes'>) {
    return (entry.rendered?.html ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

export async function GET() {
    const base = import.meta.env.BASE_URL;
    const [posts, projects, notes, studies] = await Promise.all([
        getCollection('posts'), getCollection('projects'), getCollection('notes'), getCollection('studies'),
    ]);

    const index: SearchIndex = {
        posts: posts.sort(newestFirst).map(toPostSummary).map(post => ({
            value: `${base}posts/${post.slug}/`,
            label: post.title,
            description: `${post.date} · ${post.tag}`,
            keywords: [post.date, post.tag, post.excerpt ?? ''],
        })),
        projects: projects.sort(newestFirst).map(project => ({
            value: `${base}projects/#project-${project.id}`,
            label: project.data.title,
            description: [project.data.date, ...project.data.technologies].join(' · '),
            keywords: [project.data.date, ...project.data.technologies, project.data.description ?? '', cardText(project)],
        })),
        notes: notes.sort(newestFirst).map(note => ({
            value: `${base}notes/#note-${note.id}`,
            label: note.data.title,
            description: `${normalizeDate(note.data.date)} · ${noteStatusLabels[note.data.status]}`,
            keywords: [normalizeDate(note.data.date), noteStatusLabels[note.data.status], cardText(note)],
        })),
        studies: studies.sort(newestFirst).map(study => ({
            value: `${base}studies/${study.id}/`,
            label: study.data.title,
            description: `${normalizeDate(study.data.date)} · ${study.data.course}`,
            keywords: [study.data.date, study.data.course],
        })),
    };
    return Response.json(index);
}
