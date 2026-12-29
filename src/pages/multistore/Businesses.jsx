import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn } from '../../components/KkSystems/kit';
import { M, trades } from '../../data/multistore';
import { activities, businessTypes, sectors } from '../../data/multistoreActivities';

const Slip = ({ title, rows }) => (
    <div className="rounded-2xl border border-ex-line bg-ex-bg p-5 sm:p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <dl className="mt-3">{rows.map(([name, n]) => <div key={name} className="flex justify-between gap-4 border-t border-ex-line py-3 text-lg"><dt>{name}</dt><dd className="font-bold tabular-nums">{n}</dd></div>)}</dl>
    </div>
);

export default function Businesses() {
    const { hash } = useLocation();
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const word = query.trim().toLowerCase();
    const found = sectors.map((s) => ({ ...s, list: s.list.filter((b) => b.id !== 'other' && `${b.name} ${s.name}`.toLowerCase().includes(word)) })).filter((s) => s.list.length);
    const picked = trades.find((t) => t.id === hash.slice(1)) || trades[0];
    return (
        <>
            <PageTop title="Your business, your words, the same platform" text="Shops, kitchens, salons, garages, clinics, schools, hotels, factories and sites. Start from the nearest one and change it." />
            <Section tint>
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Find your business</h2>
                <p className="mt-4 max-w-2xl text-lg text-ex-muted">{businessTypes.length - 1} kinds to start from. Yours is not here? If people do the work and someone manages it, we can plan it.</p>
                <div className="relative mt-8 max-w-xl">
                    <label htmlFor="business-search" className="sr-only">Search businesses</label>
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-muted" aria-hidden="true" />
                    <input id="business-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Salon, factory, hotel" className="h-14 w-full rounded-xl border border-ex-line bg-ex-bg pl-12 pr-4 text-lg text-ex-ink focus:border-ex-accent focus:outline-none focus:ring-2 focus:ring-ex-accent" />
                </div>
                {found.map((s) => (
                    <section key={s.name} className="mt-12">
                        <h3 className="text-3xl font-bold">{s.name}</h3>
                        <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {s.list.map((b) => (
                                <li key={b.id} className="flex flex-col rounded-2xl bg-ex-bg p-6">
                                    <h4 className="text-xl font-bold">{b.name}</h4>
                                    <dl className="mt-4 space-y-3 text-lg"><div><dt className="text-ex-muted">{b.team}</dt><dd className="font-semibold">{b.says[0]}</dd></div><div><dt className="text-ex-muted">{b.manager}</dt><dd className="font-semibold">{b.says[1]}</dd></div></dl>
                                    <p className="mt-4 flex-1 border-t border-ex-line pt-4 text-ex-muted">{b.picks.slice(5).map((id) => activities.find((a) => a.id === id).name).join(', ')}</p>
                                    <Link to={`${M}/activities?for=${b.id}#plan`} className="ex-link mt-5 self-start">Plan for this business</Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
                {!found.length ? <p className="mt-10 text-xl">Not in the list yet. <Link className="ex-link" to={`${M}/activities?for=other#plan`}>Plan it from the activities</Link></p> : null}
            </Section>
            <Section>
                <h2 className="mb-10 max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">When branches order from one main place</h2>
                <div id={picked.id} className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
                    <div role="group" aria-label="Trades" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:gap-1">
                        {trades.map((t) => <button key={t.id} type="button" aria-pressed={t === picked} onClick={() => navigate(`#${t.id}`, { replace: true, preventScrollReset: true })} className={`min-h-12 shrink-0 rounded-lg px-4 py-2.5 text-left text-lg font-semibold ${t === picked ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface hover:bg-ex-surface-2 lg:bg-transparent'}`}>{t.name}</button>)}
                    </div>
                    <div aria-live="polite">
                        <h3 className="text-3xl font-bold leading-tight">{picked.name}</h3>
                        <p className="mt-4 max-w-2xl text-xl leading-relaxed">{picked.gain}</p>
                        <p className="mt-2 text-lg text-ex-muted">Usual order time: {picked.when[0].toLowerCase() + picked.when.slice(1)}.</p>
                        <div className="mt-8 grid gap-4 rounded-2xl bg-ex-surface p-4 sm:p-6 md:grid-cols-2">
                            <Slip title="Branch 1 orders" rows={picked.order.map(([n, a]) => [n, a])} />
                            <Slip title="Branch 2 orders" rows={picked.order.map(([n, , b]) => [n, b])} />
                            <div className="ms-dark rounded-2xl p-5 sm:p-6 md:col-span-2">
                                <h3 className="text-xl font-bold">{picked.main}: total to prepare</h3>
                                <dl className="mt-4 grid gap-5 sm:grid-cols-3">{picked.order.map(([n, a, b]) => <div key={n}><dd className="ex-display text-5xl font-bold tabular-nums text-ex-accent-text">{a + b}</dd><dt className="mt-1 text-lg">{n}</dt></div>)}</dl>
                            </div>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3"><Btn to={`${M}/order?trade=${picked.id}`} arrow>Order for this business</Btn><Btn to={`${M}/demo`} variant="ghost">Try the demo</Btn></div>
                    </div>
                </div>
            </Section>
            <Section tint>
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">All trades at a glance</h2>
                <table className="mt-10 block w-full border-t-2 border-ex-ink text-left text-lg md:table">
                    <thead className="hidden md:table-header-group"><tr className="border-b border-ex-line text-ex-muted">{['Business', 'Who prepares', 'When shops order', 'What you gain'].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-medium">{h}</th>)}</tr></thead>
                    <tbody className="block md:table-row-group">{trades.map((t) => <tr key={t.id} className="block border-b border-ex-line py-4 align-top md:table-row md:py-0"><th scope="row" className="block font-bold md:table-cell md:w-1/5 md:py-4 md:pr-6">{t.name}</th><td className="block md:table-cell md:py-4 md:pr-6">{t.main}</td><td className="block text-ex-muted md:table-cell md:w-1/5 md:py-4 md:pr-6">{t.when}</td><td className="block text-ex-muted md:table-cell md:py-4">{t.gain}</td></tr>)}</tbody>
                </table>
            </Section>
        </>
    );
}
