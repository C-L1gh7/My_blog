import React, { useMemo, useState, useRef, useLayoutEffect } from 'react';
import PostList from './PostList';
import type { PostProps } from './PostCard';
import { IconFilter, IconSort, IconShuffle } from './Icons';

interface PostHubProps {
    initialPosts: PostProps[];
}

const tagButton = 'border border-black px-2 py-2 sm:px-3 text-[11px] font-bold uppercase tracking-wider transition-colors active:scale-95';
const actionButton = 'flex flex-1 items-center justify-center gap-2 px-4 py-2.5 sm:py-2 border border-black hover:bg-black hover:text-white active:scale-95 transition-colors font-mono text-xs font-bold uppercase md:flex-none';

const PostHub: React.FC<PostHubProps> = ({ initialPosts }) => {
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
    const [randomPosts, setRandomPosts] = useState<PostProps[] | null>(null);

    const allTags = useMemo(() => Array.from(new Set(initialPosts.map(post => post.tag || 'GENERAL'))), [initialPosts]);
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

    const clearFilters = () => {
        setSelectedTag(null);
        setRandomPosts(null);
        setSortOrder('newest');
    };

    return (
        <div className="space-y-6 sm:space-y-8">
            <div className="flex flex-col gap-3 border-2 border-black bg-white p-3 shadow-[4px_4px_0px_#ccc] sm:p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3" role="group" aria-label="按文章分类筛选">
                    <span className="hidden shrink-0 items-center gap-1 font-mono text-xs font-bold text-gray-500 sm:flex">
                        <IconFilter className="size-3" /> FILTERS
                    </span>
                    <div className="flex flex-1 flex-wrap gap-1.5 sm:gap-2">
                        <button
                            onClick={clearFilters}
                            aria-pressed={!selectedTag && !randomPosts}
                            className={`${tagButton} text-gray-500 hover:bg-gray-100 hover:text-black aria-pressed:bg-black aria-pressed:text-white`}
                        >
                            ALL
                        </button>
                        {allTags.map(tag => (
                            <button
                                key={tag}
                                aria-pressed={selectedTag === tag}
                                onClick={() => {
                                    setSelectedTag(tag === selectedTag ? null : tag);
                                    setRandomPosts(null);
                                }}
                                className={`${tagButton} hover:bg-gray-100 aria-pressed:border-red-600 aria-pressed:bg-red-600 aria-pressed:text-white`}
                            >
                                {tag}
                            </button>
                        ))}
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
