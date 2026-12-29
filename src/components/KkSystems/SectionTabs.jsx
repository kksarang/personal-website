import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

/** Sticky bar of in-page links that marks the section being read. items: [{ id, label }] */
const SectionTabs = ({ items, base, label, className = 'mt-12' }) => {
    const bar = useRef(null);
    const [current, setCurrent] = useState(null);

    useEffect(() => {
        const seen = new IntersectionObserver((entries) => entries.forEach((e) => setCurrent((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now))), { rootMargin: '-30% 0px -65% 0px' });
        items.forEach(({ id }) => { const el = document.getElementById(id); if (el) seen.observe(el); });
        return () => seen.disconnect();
    }, [items]);

    useEffect(() => {
        const link = bar.current?.querySelector('[aria-current]');
        bar.current?.scrollTo({ left: link ? link.offsetLeft - 24 : 0, behavior: 'smooth' });
    }, [current]);

    return (
        <div className={`sticky top-[4.5rem] z-30 mx-[calc(50%-50vw)] border-b border-ex-line bg-ex-bg ${className}`}>
        <nav ref={bar} aria-label={label} className="relative mx-auto flex max-w-[82rem] gap-x-7 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8">
            {items.map((item) => (
                <Link key={item.id} to={`${base}#${item.id}`} aria-current={current === item.id ? 'true' : undefined} className="flex min-h-14 shrink-0 items-center border-b-2 border-transparent font-semibold text-ex-muted hover:text-ex-ink aria-[current]:border-ex-accent aria-[current]:text-ex-ink">{item.label}</Link>
            ))}
        </nav>
        </div>
    );
};

export default SectionTabs;
