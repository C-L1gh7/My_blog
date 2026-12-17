import { useEffect, useId, useRef, useState } from 'react';
import { BookOpen, FileText, Folder, NotebookPen } from 'lucide-react';
import type { SearchIndex } from '../pages/search.json';
import { IconSearch } from './Icons';
import '../styles/site-search.css';

const searchOptics = { shadowOffset: 0.65, shadowSoftness: 1.4, shadow: 0.9 };

async function loadSearch() {
    const [{ GlassSearch }, response] = await Promise.all([
        import('./liquid-glass/glass-search'),
        fetch(`${import.meta.env.BASE_URL}search.json`),
    ]);
    if (!response.ok) throw new Error(`Search index HTTP ${response.status}`);
    const index: SearchIndex = await response.json();
    const layers = [
        { value: 'posts', label: '文章', icon: <FileText color="#c71f2d" />, items: index.posts },
        { value: 'projects', label: '项目', icon: <Folder color="#d65f27" />, items: index.projects },
        { value: 'notes', label: '随手记', icon: <NotebookPen color="#bd881b" />, items: index.notes },
        { value: 'studies', label: '课程笔记', icon: <BookOpen color="#31796e" />, items: index.studies },
    ];
    return { GlassSearch, layers: layers.filter(layer => layer.items.length > 0) };
}

export default function SiteSearch({ closeMenu }: { closeMenu: () => void }) {
    const host = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const panelId = useId();
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState<Awaited<ReturnType<typeof loadSearch>>>();
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!open || search || failed) return;
        let cancelled = false;
        loadSearch().then(
            result => { if (!cancelled) setSearch(result); },
            () => { if (!cancelled) setFailed(true); },
        );
        return () => { cancelled = true; };
    }, [open, search, failed]);

    useEffect(() => {
        if (open && search) host.current?.querySelector('input')?.focus({ preventScroll: true });
    }, [open, search]);

    useEffect(() => {
        if (!open) return;
        function closeOutside(event: Event) {
            if (host.current && !event.composedPath().includes(host.current)) setOpen(false);
        }
        document.addEventListener('pointerdown', closeOutside, true);
        document.addEventListener('focusin', closeOutside, true);
        return () => {
            document.removeEventListener('pointerdown', closeOutside, true);
            document.removeEventListener('focusin', closeOutside, true);
        };
    }, [open]);

    return (
        <div ref={host} role="search" className="site-search" data-open={open || undefined}
            onKeyDown={event => {
                if (event.key !== 'Escape' || event.defaultPrevented || event.nativeEvent.isComposing) return;
                setOpen(false);
                trigger.current?.focus({ preventScroll: true });
            }}>
            <button
                ref={trigger}
                type="button"
                aria-label={open ? '关闭搜索' : '站内搜索'}
                aria-controls={panelId}
                aria-expanded={open}
                className="search-trigger grid size-12 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#c71f2d]"
                onClick={() => {
                    closeMenu();
                    setFailed(false);
                    setOpen(!open);
                }}
            >
                <IconSearch className="size-5" />
            </button>
            <div id={panelId} hidden={!open} className="search-panel">
                {open && (search ? (
                    <search.GlassSearch
                        label="站内搜索" placeholder="站内搜索" layers={search.layers}
                        layersAfter={580} tempo="quick" optics={searchOptics}
                        empty="没有找到相关内容" className="w-full!"
                        onAction={item => {
                            setOpen(false);
                            window.location.assign(item.value);
                        }}
                    />
                ) : (
                    <div className="flex h-12 items-center pl-12 text-sm" role="status">
                        {failed ? <button type="button" onClick={() => setFailed(false)}>加载失败，点击重试</button> : '加载搜索中…'}
                    </div>
                ))}
            </div>
        </div>
    );
}
