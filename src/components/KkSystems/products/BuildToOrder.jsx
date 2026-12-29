import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { buildToOrder } from '../../../data/enitexaShowcase';
import { Btn, CheckList, SectionHead } from '../kit';

const SECTORS = ['All', ...new Set(buildToOrder.map((p) => p.sector))];
const TYPES = { 'Food delivery platform': 'Mobile app', 'Online store': 'Web platform', 'Learning platform': 'Web platform', 'Tour booking': 'Web platform' };
const askLink = (type, brief) => `/enitexa.ai/contact?type=${encodeURIComponent(type)}&brief=${encodeURIComponent(brief)}`;
const parts = (modules) => modules.split(', ').map((m) => m[0].toUpperCase() + m.slice(1));

const System = ({ item }) => (
    <li className="border-b border-ex-line">
        <details className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 [&::-webkit-details-marker]:hidden">
                <span>
                    <h3 className="text-xl font-bold group-hover:text-ex-accent-text">{item.name}</h3>
                    <span className="mt-0.5 block text-ex-muted max-sm:hidden">{item.text}</span>
                </span>
                <ChevronDown className="h-5 w-5 shrink-0 text-ex-muted transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="pb-6">
                <p className="mb-4 text-ex-muted sm:hidden">{item.text}</p>
                <p className="font-semibold">Usually includes</p>
                <CheckList items={parts(item.modules)} className="mt-3" />
                <Btn to={askLink(TYPES[item.name] || 'ERP or operations system', `I am interested in: ${item.name}.\n\nMy business: \nWhat I need first: `)} variant="ghost" size="sm" arrow className="mt-5">Ask for a plan</Btn>
            </div>
        </details>
    </li>
);

/** Searchable list of systems we can build. These are scopes, not finished products. */
const BuildToOrder = () => {
    const [sector, setSector] = useState('All');
    const [query, setQuery] = useState('');
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const found = buildToOrder.filter((p) => (sector === 'All' || p.sector === sector) && words.every((w) => Object.values(p).join(' ').toLowerCase().includes(w)));
    const half = Math.ceil(found.length / 2);

    return (
        <section id="more" className="scroll-mt-32 pt-24 sm:pt-32">
            <SectionHead title={`${buildToOrder.length} more systems we build to order`} text="These are not boxed products. Each is a scope we know how to build, made around your branches, prices and staff." />
            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by sector">
                    {SECTORS.map((item) => (
                        <button key={item} type="button" aria-pressed={sector === item} onClick={() => setSector(item)} className={`ex-btn ex-btn--sm shrink-0 ${sector === item ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}>{item}</button>
                    ))}
                </div>
                <div className="relative w-full lg:max-w-xs">
                    <label htmlFor="system-search" className="sr-only">Search systems</label>
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-muted" aria-hidden="true" />
                    <input id="system-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, for example clinic" className="h-12 w-full rounded-lg border border-ex-line bg-ex-surface pl-12 pr-4 text-ex-ink placeholder:text-ex-muted focus:border-ex-accent focus:outline-none focus:ring-2 focus:ring-ex-accent" />
                </div>
            </div>
            <p role="status" className="sr-only">{found.length} systems shown</p>
            {found.length ? (
                <div className="mt-6 grid items-start border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-12">
                    {[found.slice(0, half), found.slice(half)].map((list, i) => (list.length ? <ul key={i}>{list.map((p) => <System key={p.name} item={p} />)}</ul> : null))}
                </div>
            ) : <p className="mt-8 text-lg text-ex-muted">Nothing here matches that. We may still build it, so tell us about it below.</p>}
            <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl bg-ex-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
                <div>
                    <h3 className="text-2xl font-bold">Your trade is not on the list?</h3>
                    <p className="mt-1 text-lg text-ex-muted">Describe a normal working day. We will reply with what the software should do.</p>
                </div>
                <Btn to={askLink('Something else', 'A normal working day at my business: ')} arrow className="shrink-0">Tell us about it</Btn>
            </div>
        </section>
    );
};

export default BuildToOrder;
