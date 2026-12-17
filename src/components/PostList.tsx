import PostCard, { type PostProps } from './PostCard';

export default function PostList({ posts }: { posts: PostProps[] }) {
    return (
        <div className="grid gap-4">
            {posts.map(post => <PostCard key={post.slug} post={post} />)}
            {!posts.length && (
                <p className="border-2 border-dashed border-gray-300 bg-white/50 py-20 text-center font-mono text-sm text-gray-500">
                    No posts found.
                </p>
            )}
        </div>
    );
}
