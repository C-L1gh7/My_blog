import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { GlassCard } from './liquid-glass/glass-card';
import wordmark from '../assets/wordmark.svg?url';
import SiteSearch from './SiteSearch';
import '../styles/navbar.css';

const navLinks = [
    { label: 'HOME',     path: '',         color: '#C71F2D' },
    { label: 'POSTS',    path: 'posts',    color: '#D45814' },
    { label: 'PROJECTS', path: 'projects', color: '#B8860B' },
    { label: 'NOTES',    path: 'notes',    color: '#5C8A2F' },
    { label: 'STUDIES',  path: 'studies',  color: '#2E7D6F' },
];

export default function Navbar({ pathname }: { pathname: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);
    const baseUrl = import.meta.env.BASE_URL;
    const [section, detail] = pathname.slice(baseUrl.length).split('/');

    useEffect(() => {
        if (!isOpen) return;
        const desktop = window.matchMedia('(min-width: 48rem)');
        const closeMenu = () => setIsOpen(false);
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeMenu();
                toggle.current?.focus({ preventScroll: true });
            }
        };
        const content = document.getElementById('page-content')!;
        const previousOverflow = document.body.style.overflow;
        content.inert = true;
        document.body.style.overflow = 'hidden';
        desktop.addEventListener('change', closeMenu);
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('pagehide', closeMenu);
        return () => {
            content.inert = false;
            document.body.style.overflow = previousOverflow;
            desktop.removeEventListener('change', closeMenu);
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('pagehide', closeMenu);
        };
    }, [isOpen]);

    const links = navLinks.map(({ label, path, color }, i) => (
        <a key={label} href={path ? `${baseUrl}${path}/` : baseUrl}
            aria-current={section === path ? (detail ? 'location' : 'page') : undefined}
            style={{ '--ink': color, '--order': i } as CSSProperties}
            onClick={() => setIsOpen(false)}>
            {label}
        </a>
    ));

    return (
        <>
            <nav aria-label="主导航" data-glass-skip="" className="fixed inset-x-0 top-0 z-[100] isolate rounded-b-[20px] shadow-[0_2px_12px_#16150f12]">
                <GlassCard aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -top-5 bottom-0 -z-10 overflow-hidden rounded-[20px]" />
                <div className="nav-bar relative mx-auto grid h-16 max-w-[85rem] grid-cols-[1fr_auto] items-center px-3 md:grid-cols-[1fr_auto_1fr] md:gap-x-10 md:px-6 xl:px-10">
                    <a href={baseUrl} className="nav-brand group ml-2 flex h-11 items-center gap-2 justify-self-start">
                        <img src={`${baseUrl}logo.svg`} alt="" width={32} height={32}
                            className="size-7 sm:size-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-12" />
                        <img src={wordmark} alt="C_L1gh7" width={110} height={29} className="h-auto w-24 sm:w-[110px]" />
                    </a>
                    <div className="nav-links hidden md:flex items-center gap-6 lg:gap-8 font-bold text-xs font-mono">
                        {links}
                    </div>
                    <div className="flex h-12 items-center justify-end lg:relative">
                        <SiteSearch closeMenu={() => setIsOpen(false)} />
                        <button type="button" ref={toggle} className="menu-toggle md:hidden flex flex-col justify-center items-center size-10 gap-[5px]"
                            onClick={() => setIsOpen(open => !open)}
                            aria-label={isOpen ? '关闭菜单' : '打开菜单'}
                            aria-controls="mobile-menu" aria-expanded={isOpen}>
                            <span /><span /><span />
                        </button>
                    </div>
                </div>
            </nav>
            <nav id="mobile-menu" aria-label="栏目" inert={!isOpen} data-glass-skip=""
                className="fixed inset-0 z-[99] flex flex-col items-center overflow-y-auto bg-[#f0f0ed] py-20 md:hidden">
                <div className="my-auto flex shrink-0 flex-col items-center gap-6 font-mono text-2xl font-black tracking-widest text-black">
                    {links}
                </div>
                <div aria-hidden="true" className="menu-disc absolute bottom-12 flex size-10 items-center justify-center rounded-full border-2 border-black/20">
                    <span className="absolute h-0.5 w-full bg-black/20" />
                    <span className="absolute h-0.5 w-full rotate-90 bg-black/20" />
                </div>
            </nav>
        </>
    );
}
