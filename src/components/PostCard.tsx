import { IconArrowRight } from './Icons';
import '../styles/post-card.css';

export interface PostProps {
    id: string | number;
    date: string;
    tag?: string;
    title: string;
    excerpt?: string;
    image?: string;
    slug: string;
}

export default function PostCard({ post }: { post: PostProps }) {
    return (
        <a href={`${import.meta.env.BASE_URL}posts/${post.slug}/`} className="post-link block">
            <article className={`flex flex-col gap-4 border border-black/10 bg-white sm:flex-row sm:gap-6 ${post.image ? 'sm:p-5' : 'p-5'}`}>
                {post.image && (
                    <div className="post-cover relative h-36 shrink-0 overflow-hidden border-b border-black/10 bg-gray-200 sm:h-32 sm:w-48 sm:border">
                        <img src={post.image} alt="" className="size-full object-cover" />
                    </div>
                )}
                <div className={`flex min-w-0 grow flex-col wrap-anywhere ${post.image ? 'px-4 pb-5 sm:p-0' : ''}`}>
                    <div className="mb-2 flex items-center gap-3 font-mono text-[10px] font-bold">
                        <time>{post.date}</time>
                        <span className="size-1 rounded-full bg-gray-300" />
                        <span className="uppercase tracking-wider text-red-600">{post.tag || 'GENERAL'}</span>
                    </div>
                    <h3 className="mb-2 text-lg font-bold leading-tight sm:mb-3 sm:text-xl">{post.title}</h3>
                    {post.excerpt && (
                        <p className="mb-3 text-sm leading-relaxed text-gray-600 sm:mb-4">{post.excerpt}</p>
                    )}
                    <div className="post-action mt-auto flex items-center text-xs font-bold uppercase tracking-wider">
                        Read Article <IconArrowRight className="ml-1 size-3" />
                    </div>
                </div>
            </article>
        </a>
    );
}
