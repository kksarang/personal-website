import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Choice, PageTop, Section } from '../../components/MultiStore/parts';
import { Btn } from '../../components/KkSystems/kit';
import { featureGains } from '../../data/multistoreSaas';
import { featureCount, features, featureStatus, M } from '../../data/multistore';

const APPS = ['All', 'Team', 'Manager'];
const tone = { core: 'text-ex-ink', module: 'text-ex-accent-text', order: 'text-ex-muted', later: 'text-ex-faint' };

export default function Features() {
    const [query, setQuery] = useState('');
    const [app, setApp] = useState('All');
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = features.map((g) => ({ ...g, items: g.items.filter(([name, text, where, status]) => (app === 'All' || where === app || where === 'Both') && words.every((w) => `${name} ${text} ${featureStatus[status]}`.toLowerCase().includes(w))) })).filter((g) => g.items.length);
    const count = shown.reduce((n, g) => n + g.items.length, 0);

    return (
        <>
            <PageTop title="Every feature, in plain words" text="What is included, what is optional and what is not there yet. Ask us if something you need is missing.">
                <Btn to={`${M}/demo`} arrow>Try them in the demo</Btn>
            </PageTop>
            <Section>
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="relative w-full max-w-xl">
                        <label htmlFor="feature-search" className="sr-only">Search features</label>
                        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-muted" aria-hidden="true" />
                        <input id="feature-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${featureCount} features`} className="h-14 w-full rounded-xl border border-ex-line bg-ex-surface pl-12 pr-4 text-lg text-ex-ink focus:border-ex-accent focus:outline-none focus:ring-2 focus:ring-ex-accent" />
                    </div>
                    <div role="group" aria-label="Filter by app" className="flex gap-1">{APPS.map((a) => <Choice key={a} on={a === app} onClick={() => setApp(a)}>{a === 'All' ? 'Both apps' : `${a} app`}</Choice>)}</div>
                </div>
                <p role="status" className="sr-only">{count} features shown</p>
                {shown.map((g) => (
                    <section key={g.group} className="grid gap-x-12 gap-y-5 pt-16 lg:grid-cols-[16rem_1fr]">
                        <div className="lg:sticky lg:top-28 lg:self-start"><h2 className="text-3xl leading-tight">{g.group}</h2><p className="mt-2 text-lg font-semibold leading-snug text-ex-accent-text">{featureGains[g.group]}</p></div>
                        <ul className="border-t-2 border-ex-ink">
                            {g.items.map(([name, text, where, status]) => (
                                <li key={name} className="grid gap-x-6 gap-y-1 border-b border-ex-line py-4 sm:grid-cols-[1fr_5.5rem_9rem] sm:items-baseline">
                                    <div><h3 className="text-xl font-bold">{name}</h3><p className="mt-0.5 text-ex-muted">{text}</p></div>
                                    <p className="text-ex-muted max-sm:hidden">{where}</p>
                                    <p className={`font-semibold ${tone[status]}`}>{featureStatus[status]}</p>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
                {!count ? <p className="pt-12 text-xl text-ex-muted">Nothing matches that. <a className="ex-link" href={`https://wa.me/919995254290?text=${encodeURIComponent(`Can MultiStore do this: ${query}?`)}`} target="_blank" rel="noreferrer">Ask us on WhatsApp</a></p> : null}
                <p className="mt-12 max-w-3xl text-lg text-ex-muted"><b className="text-ex-ink">Included, on request</b> means it is ready and costs nothing extra. We switch it on during setup. <b className="text-ex-ink">Built to order</b> means we plan and price it with you.</p>
            </Section>
        </>
    );
}
