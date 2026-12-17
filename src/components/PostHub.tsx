import React, { useMemo, useState, useRef, useLayoutEffect } from 'react';
import PostList from './PostList';
import type { PostProps } from './PostCard';
import { IconFilter, IconSort, IconShuffle } from './Icons';
import { GlassTabs } from './liquid-glass/glass-tabs';

interface PostHubProps {
    initialPosts: PostProps[];
}

const actionButton = 'flex flex-1 items-center justify-center gap-2 px-4 py-2.5 sm:py-2 border border-black hover:bg-black hover:text-white active:scale-95 transition-colors font-mono text-xs font-bold uppercase md:flex-none';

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

    const results = useRef<HTMLDivElement>(null);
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
        <div className="space-y-6 sm:space-y-8">
            <div className="flex flex-col gap-3 border-2 border-black bg-white p-3 shadow-[4px_4px_0px_#ccc] sm:p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden shrink-0 items-center gap-1 font-mono text-xs font-bold text-gray-500 sm:flex">
                        <IconFilter className="size-3" /> FILTERS
                    </span>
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
                            className="max-sm:[&_[role=radio]]:px-2! max-sm:[&_[role=radio]]:text-xs!"
                        />
                    </div>
                </div>

                <div className="flex shrink-0 gap-2 sm:gap-3">
                    <button
                        onClick={() => {
                            setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest');
                            setRandomPosts(null);
                        }}
                        className={actionButton}
                    >
                        <IconSort className="size-4" />
                        {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
                    </button>
                    <button onClick={handleRandomPick} className={actionButton}>
                        <IconShuffle className="size-4" />
                        <span className="hidden sm:inline">Surprise Me</span>
                        <span className="sm:hidden">Random</span>
                    </button>
                </div>
            </div>

            {/* Results Header */}
            <div className="flex items-end justify-between border-b-2 border-black pb-4">
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
                    {randomPosts ? 'Random Picks' : (selectedTag ? `${selectedTag} Posts` : 'All Posts')}
                </h2>
                <span aria-live="polite" className="font-mono text-xs font-bold bg-yellow-400 px-2 py-1 border border-black transform -rotate-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] shrink-0 ml-3">
                    COUNT: {filteredPosts.length}
                </span>
            </div>

            <div ref={results}>
                <PostList posts={filteredPosts} />
            </div>
        </div>
    );
};

export default PostHub;
