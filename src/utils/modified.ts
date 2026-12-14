import { execFileSync } from 'node:child_process';
import type { CollectionEntry, CollectionKey } from 'astro:content';

const commitDates = new Map<string, string | undefined>();

function git(...args: string[]) {
    try {
        return execFileSync('git', args, {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            windowsHide: true,
        }).trim();
    } catch {
        // A source archive or a static build environment may have no Git history.
        return undefined;
    }
}

export function lastCommitDate(path: string): string | undefined {
    if (commitDates.has(path)) return commitDates.get(path);

    // Literal paths also cover article names containing brackets and spaces.
    const log = git('--literal-pathspecs', 'log', '-1', '--format=%cs %P', '--', path);
    const [date, parent] = log?.split(' ') ?? [];
    // Git treats a shallow boundary as a root, making every file look newly added.
    const reliable = parent || (date && git('rev-parse', '--is-shallow-repository') === 'false');
    const result = reliable ? date : undefined;
    commitDates.set(path, result);
    return result;
}

type Entry = CollectionEntry<CollectionKey>;

export function modifiedDate(entry: Entry) {
    if (entry.data.updated) return entry.data.updated;

    // Early notes use single-digit months and some imported dates have whitespace.
    const published = entry.data.date.trim().replace(/-(\d)(?=-|$)/g, '-0$1');
    const path = entry.filePath ?? `src/content/${entry.collection}/${entry.id}`;
    const committed = lastCommitDate(path);
    return committed && committed >= published ? committed : published;
}

export function latestModification(entries: Entry[]) {
    return entries.map(modifiedDate).sort().at(-1);
}
