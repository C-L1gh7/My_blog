import { execFileSync } from 'node:child_process';
import type { CollectionEntry, CollectionKey } from 'astro:content';

const commitDates = new Map<string, string | undefined>();

function git(...args: string[]) {
    try {
        return execFileSync('git', args, {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            windowsHide: true,
            timeout: 30000,
        }).trim();
    } catch {
        // A source archive or a static build environment may have no Git history.
        return undefined;
    }
}

// Pages may check out a single commit. Fetch trees for that exact revision once,
// without downloading old images or checking out a different working tree.
function preparePagesHistory() {
    const revision = process.env.CF_PAGES_COMMIT_SHA;
    if (process.env.CF_PAGES !== '1' || !revision || !/^[a-f0-9]{40}$/i.test(revision)) return;
    if (git('rev-parse', '--is-shallow-repository') !== 'true') return;

    const source = git('remote', 'get-url', 'origin') ? 'origin' : 'https://github.com/C-L1gh7/My_blog.git';
    const result = git('fetch', '--unshallow', '--no-tags', '--filter=blob:none', source, revision);
    if (result === undefined) {
        console.warn('Could not load Git history on Pages. Using available dates for each entry.');
    }
}

preparePagesHistory();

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
