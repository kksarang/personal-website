import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn } from '../../components/KkSystems/kit';
import { M, trades } from '../../data/multistore';

const Slip = ({ title, rows }) => (
    <div className="rounded-2xl border border-ex-line bg-ex-bg p-5 sm:p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <dl className="mt-3">{rows.map(([name, n]) => <div key={name} className="flex justify-between gap-4 border-t border-ex-line py-3 text-lg"><dt>{name}</dt><dd className="font-bold tabular-nums">{n}</dd></div>)}</dl>
    </div>
);

export default function Businesses() {
    const { hash } = useLocation();
    const navigate = useNavigate();
    const picked = trades.find((t) => t.id === hash.slice(1)) || trades[0];
    return (
        <>
            <PageTop title="Your trade, your words, the same two apps" text="If shops or branches order from one main place, MultiStore fits. Pick a trade to see how a day looks." />
            <Section>
                <div id={picked.id} className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
                    <div role="group" aria-label="Trades" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:gap-1">
                        {trades.map((t) => <button key={t.id} type="button" aria-pressed={t === picked} onClick={() => navigate(`#${t.id}`, { replace: true, preventScrollReset: true })} className={`min-h-12 shrink-0 rounded-lg px-4 py-2.5 text-left text-lg font-semibold ${t === picked ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface hover:bg-ex-surface-2 lg:bg-transparent'}`}>{t.name}</button>)}
                    </div>
                    <div aria-live="polite">
                        <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05]">{picked.name}</h2>
                        <p className="mt-4 max-w-2xl text-xl leading-relaxed">{picked.gain}</p>
                        <p className="mt-2 text-lg text-ex-muted">Usual order time: {picked.when[0].toLowerCase() + picked.when.slice(1)}.</p>
                        <div className="mt-8 grid gap-4 rounded-2xl bg-ex-surface p-4 sm:p-6 md:grid-cols-2">
                            <Slip title="Shop 1 orders" rows={picked.order.map(([n, a]) => [n, a])} />
                            <Slip title="Shop 2 orders" rows={picked.order.map(([n, , b]) => [n, b])} />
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
