import { IconBilibili, IconGithub, IconMail } from './Icons';
import { GlassButton } from './liquid-glass/glass-button';

const links = [
    { label: 'GitHub', href: 'https://github.com/C-L1gh7', Icon: IconGithub },
    { label: '哔哩哔哩', href: 'https://space.bilibili.com/286704463', Icon: IconBilibili },
    { label: '发送邮件', href: 'mailto:HuanyuYuan@mail.ecust.edu.cn', Icon: IconMail },
];

const socialOptics = { restInner: 0.2 };

export default function SocialLinks() {
    return (
        <div className="flex gap-3">
            {links.map(({ label, href, Icon }) => {
                const external = href.startsWith('https:');
                return (
                    <GlassButton key={href} asChild material="tinted" optics={socialOptics}
                        className="w-10 px-0! border border-black/10 bg-[#f2f2ef] text-neutral-900 transition-colors hover:text-[#c71f2d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c71f2d]">
                        <a href={href} aria-label={label} target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}>
                            <Icon />
                        </a>
                    </GlassButton>
                );
            })}
        </div>
    );
}
