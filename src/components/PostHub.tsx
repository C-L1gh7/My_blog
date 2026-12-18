import React, { useMemo, useState, useRef, useLayoutEffect } from 'react';
import { normalizeDate } from '../utils/content';
import type { PostProps } from './PostCard';
import { IconArrowRight, IconSort, IconShuffle } from './Icons';
import { GlassTabs } from './liquid-glass/glass-tabs';

interface PostHubProps {
    initialPosts: PostProps[];
}

function yearRange(posts: PostProps[]) {
    const years = posts.map(post => post.date.trim().slice(0, 4)).sort();
    if (years.length === 0) return '';
    const first = years[0];
    const last = years[years.length - 1];
    return first === last ? first : `${first} – ${last}`;
}

function ArchiveEntry({ post }: { post: PostProps }) {
    const date = normalizeDate(post.date);
    return (
        <li>
            <a className="post-link archive-entry" href={`${import.meta.env.BASE_URL}posts/${post.slug}/`}>
                <div className="archive-meta">
                    <time dateTime={date}>{date}</time>
                    <span>{post.tag || 'GENERAL'}</span>
                </div>
                <div className="archive-copy">
                    <h2>{post.title}</h2>
                    {post.excerpt && <p>{post.excerpt}</p>}
                </div>
                {post.image ? (
                    <div className="post-cover relative archive-cover">
                        <img src={post.image} alt="" width="146" height="88" loading="lazy" />
                    </div>
                ) : (
                    <IconArrowRight className="archive-arrow" />
                )}
            </a>
        </li>
    );
}

const PostHub: React.FC<PostHubProps> = ({ initialPosts }) => {
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
    const [randomPosts, setRandomPosts] = useState<PostProps[] | null>(null);

    const categories = useMemo(() => {
        const tags = new Set(initialPosts.map(post => post.tag || 'GENERAL'));
        return [{ value: '', label: 'ALL' }, ...Array.from(tags, tag => ({ value: tag, label: tag }))];
    }, [initialPosts]);
    const filteredPosts = useMemo(() => {
        if (randomPosts) return randomPosts;

        // The archive already supplies posts in newest-first order.
        const posts = initialPosts.filter(post => !selectedTag || (post.tag || 'GENERAL') === selectedTag);
        return sortOrder === 'newest' ? posts : posts.reverse();
    }, [initialPosts, selectedTag, sortOrder, randomPosts]);

    const years = yearRange(filteredPosts);
    const results = useRef<HTMLUListElement>(null);
    const previousPosts = useRef(filteredPosts);
    useLayoutEffect(() => {
        if (previousPosts.current === filteredPosts) return;
        previousPosts.current = filteredPosts;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const animation = results.current?.animate(
            [{ opacity: .5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
            { duration: 220, easing: 'ease-out' },
        );
        return () => animation?.cancel();
    }, [filteredPosts]);

    const handleRandomPick = () => {
        const shuffled = [...initialPosts].sort(() => 0.5 - Math.random());
        setRandomPosts(shuffled.slice(0, 3));
        setSelectedTag(null);
    };

    const selectCategory = (tag: string) => {
        setSelectedTag(tag || null);
        setRandomPosts(null);
        if (!tag) setSortOrder('newest');
    };

    return (
        <>
            <header className="archive-header">
                <h1>Archive</h1>
                <p className="archive-summary" role="status" aria-atomic="true">
                    <span>
                        {randomPosts ? '随机推荐 ' : ''}
                        {selectedTag && <span className="sr-only">{selectedTag}，</span>}
                        {filteredPosts.length} 篇文章
                    </span>
                    {years && <span className="archive-years"> {years}</span>}
                </p>
            </header>

            <div className="archive-toolbar">
                <div onClickCapture={event => {
                    // The radio group only reports changes. Keep the archive's repeat-click shortcuts.
                    if (!(event.target instanceof Element) || !event.target.closest('[role="radio"][aria-checked="true"]')) return;
                    event.stopPropagation();
                    if (selectedTag) setSelectedTag(null);
                    else setSortOrder('newest');
                }}>
                    <GlassTabs
                        aria-label="按文章分类筛选"
                        options={categories}
                        value={randomPosts ? null : (selectedTag ?? '')}
                        onValueChange={selectCategory}
                        className="archive-tabs"
                    />
                </div>

                <div className="archive-actions">
                    <button
                        type="button"
                        onClick={() => {
                            setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest');
                            setRandomPosts(null);
                        }}
                        aria-label={sortOrder === 'newest' ? 'Newest，切换为最早发布优先' : 'Oldest，切换为最新发布优先'}
                    >
                        <IconSort className="size-4" />
                        {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
                    </button>
                    <button type="button" onClick={handleRandomPick} aria-label="Surprise Me，随机推荐文章">
                        <IconShuffle className="size-4" />
                        Surprise Me
                    </button>
                </div>
            </div>

            <ul ref={results} className="archive-list" aria-label="文章列表">
                {filteredPosts.map(post => <ArchiveEntry key={post.slug} post={post} />)}
                {!filteredPosts.length && <li className="py-12 text-sm text-neutral-600">暂无文章</li>}
            </ul>
        </>
    );
};

export default PostHub;
