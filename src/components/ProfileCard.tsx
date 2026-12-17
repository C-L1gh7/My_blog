import type { CSSProperties } from 'react';
import '../styles/profile.css';
import SocialLinks from './SocialLinks';

export interface TimelineItem {
    type: 'post' | 'project' | 'note';
    title: string;
    date: string;
    href: string;
}

interface ProfileCardProps {
    timeline?: TimelineItem[];
}

const TYPE_CONFIG: Record<TimelineItem['type'], { label: string; color: string; bg: string }> = {
    post:    { label: 'POST', color: '#21467A', bg: 'rgba(33,70,122,0.08)' },
    project: { label: 'PROJ', color: '#C71F2D', bg: 'rgba(199,31,45,0.08)' },
    note:    { label: 'NOTE', color: '#D45814', bg: 'rgba(212,88,20,0.08)' },
};

function TimelineRow({ item }: { item: TimelineItem }) {
    const cfg = TYPE_CONFIG[item.type];
    return (
        <a href={item.href} className="timeline-row flex items-center"
            style={{ '--node': cfg.color, '--highlight': cfg.bg } as CSSProperties}>
            <div className="min-w-0 flex-1 rounded-xs px-2 py-1">
                <div className="mb-0.5 flex items-center gap-2 font-mono text-[10px]">
                    <span className="font-black tracking-widest" style={{ color: cfg.color }}>{cfg.label}</span>
                    <time className="text-gray-500 tabular-nums">{item.date}</time>
                </div>
                <p className="line-clamp-2 text-xs font-bold leading-snug">{item.title}</p>
            </div>
        </a>
    );
}

const ProfileCard = ({ timeline = [] }: ProfileCardProps) => {
    return (
        <div className="bg-white border-2 border-black p-6 shadow-[6px_6px_0px_#ccc] profile-card">
            {/* Avatar */}
            <div className="w-20 h-20 bg-[#1a1a1a] rounded-full mb-6 overflow-hidden border-2 border-black relative group">
                <img
                    src="https://img.cl1gh7.top/PicGo/%E5%A4%B4%E5%83%8F.jpg"
                    alt="C_L1gh7 的头像"
                    className="w-full h-full object-cover motion-safe:transition-[filter] duration-500 group-hover:brightness-110"
                />
            </div>

            <h2 className="font-mono text-xl font-black uppercase tracking-tight mb-2">C_L1gh7</h2>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                光电信息科学与工程本科在读。
                <br />
                平庸的学生错奇数个负号，优秀的学生错偶数个负号。
            </p>

            <div className="mb-8">
                <SocialLinks />
            </div>

            {/* Vertical Timeline */}
            {timeline.length > 0 && (
                <div className="border-t border-dashed border-gray-300 pt-5">
                    <span className="font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 block">
                        / Recent Activity
                    </span>
                    <ul className="timeline relative space-y-3">
                        {timeline.map(item => (
                            <li key={item.href}>
                                <TimelineRow item={item} />
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default ProfileCard;
