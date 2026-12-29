import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { inr } from '../../../data/multistorePricing';
import Bill from '../billing/Bill';
import { saveFile, toCsv } from '../billing/books';
import { Bar } from './pieces';
import { actions, ago, asBill, SHOPS, useLive, useNow } from './store';

/** Finished orders as bills. */
const Bills = ({ list, shop }) => {
    const [id, setId] = useState(null);
    const open = list.find((o) => o.id === id) || list[0];
    if (!open) return <p className="p-5 text-ex-muted">Finish an order and its bill is here.</p>;
    const table = { head: ['Bill', 'From', 'Paid by', 'Amount', 'Returned'], rows: list.map((o) => [`INV-${o.id}`, o.kind === 'app' ? 'Customer app' : 'Counter', o.pay, o.total, o.returned ? 'Yes' : 'No']), foot: ['Kept', '', '', list.filter((o) => !o.returned).reduce((n, o) => n + o.total, 0), ''] };
    return (
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-4 md:grid-cols-[1fr_1.2fr] md:p-5">
            <div>
                <ul aria-label="Bills">{list.map((o) => <li key={o.id}><button type="button" aria-pressed={o === open} onClick={() => setId(o.id)} className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-ex-line px-2 text-left ${o === open ? 'bg-ex-accent-dim' : ''}`}><span><b>INV-{o.id}</b> <span className="text-ex-muted">{o.returned ? 'Returned' : o.pay}</span></span><b className="tabular-nums">{inr(o.total)}</b></button></li>)}</ul>
                <button type="button" onClick={() => saveFile('bills.csv', toCsv(table))} className="mt-4 flex min-h-11 items-center gap-2 rounded-lg bg-ex-surface-2 px-4 font-semibold"><Download className="h-4 w-4" aria-hidden="true" />Download for Excel</button>
            </div>
            <Bill bill={asBill(open)} shop={shop.name}>{open.returned ? null : <button type="button" onClick={() => actions.giveBack(open.id)} className="min-h-11 rounded-lg bg-ex-surface-2 px-4 font-semibold">Return</button>}</Bill>
        </div>
    );
};

const ManagerView = () => {
    const [tab, setTab] = useState('Today');
    const live = useLive();
    const now = useNow();
    const shop = SHOPS.find((s) => s.id === live.shop);
    const done = live.orders.filter((o) => o.status === 'done' && !o.returned);
    const bills = live.orders.filter((o) => o.status === 'done').reverse();
    const rated = live.orders.filter((o) => o.stars);
    const sum = (list) => list.reduce((n, o) => n + o.total, 0);
    const app = sum(done.filter((o) => o.kind === 'app'));
    const counter = sum(done) - app;
    const busy = live.orders.filter((o) => !['done', 'declined'].includes(o.status)).length;
    const sold = {};
    live.orders.filter((o) => o.status !== 'declined' && !o.returned).forEach((o) => o.lines.forEach((l) => { sold[l.name] = (sold[l.name] || 0) + l.qty; }));
    const best = Object.entries(sold).sort((a, b) => b[1] - a[1])[0];

    return (
        <div className="flex h-full flex-col">
        <Bar title="Manager"><div role="group" aria-label="Manager screens" className="flex gap-1">{['Today', 'Bills'].map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={`min-h-11 rounded-lg px-4 font-semibold ${t === tab ? 'bg-ex-accent text-ex-on-accent' : ''}`}>{t}</button>)}</div></Bar>
        {tab === 'Bills' ? <Bills list={bills} shop={shop} /> : (
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-4 md:grid-cols-[1.2fr_1fr] md:p-5">
            <div>
                <p className="text-ex-muted">Sales so far</p>
                <p className="ex-display text-5xl font-bold tabular-nums">{inr(app + counter)}</p>
                <dl className="mt-3 grid grid-cols-3 gap-3 border-y border-ex-line py-3">{[['Finished', done.length], ['In progress', busy], ['Best seller', best ? best[0] : 'None yet'], ['Average bill', done.length ? inr(Math.round((app + counter) / done.length)) : 'None yet'], ['Rating', rated.length ? `${(rated.reduce((n, o) => n + o.stars, 0) / rated.length).toFixed(1)} of 5` : 'None yet'], ['Discount', inr(done.reduce((n, o) => n + (o.off || 0), 0))]].map(([k, v]) => <div key={k}><dt className="text-ex-muted">{k}</dt><dd className="text-lg font-bold leading-tight">{v}</dd></div>)}</dl>
                <ul className="mt-4 space-y-3">{[['Customer app', app], ['Counter', counter]].map(([name, n]) => <li key={name}><p className="flex justify-between"><span>{name}</span><b className="tabular-nums">{inr(n)}</b></p><span className="mt-1 block h-2 rounded bg-ex-surface-2" aria-hidden="true"><span className="block h-2 rounded bg-ex-accent transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${app + counter ? (n / (app + counter)) * 100 : 0}%` }} /></span></li>)}</ul>
                <label className="mt-5 flex min-h-11 cursor-pointer items-center justify-between gap-3 border-t border-ex-line pt-3 font-semibold">Take orders from the customer app<input type="checkbox" checked={live.open} onChange={actions.toggleOpen} className="h-6 w-6" style={{ accentColor: 'var(--ex-accent)' }} /></label>
                <p className="mt-3 text-ex-muted">Tap an item to mark it sold out in every app</p>
                <div className="mt-2 flex flex-wrap gap-1.5">{shop.items.slice(0, 6).map((i) => { const out = live.soldOut.includes(i.name); return <button key={i.name} type="button" aria-pressed={out} onClick={() => actions.toggleItem(i.name)} className={`min-h-11 rounded-lg px-3 ${out ? 'bg-ex-ink text-ex-bg line-through' : 'bg-ex-surface-2'}`}>{i.name}</button>; })}</div>
            </div>
            <div className="min-w-0">
                <h4 className="text-xl font-bold">Happening now</h4>
                {!live.log.length ? <p className="mt-2 text-ex-muted">Every action in every app is listed here.</p> : null}
                <ol className="mt-2">{live.log.slice(0, 9).map((l) => <li key={`${l.at}${l.text}`} className="flex justify-between gap-3 border-b border-ex-line py-2"><span><b>{l.who}</b> {l.text}</span><span className="shrink-0 text-ex-muted">{ago(now, l.at)}</span></li>)}</ol>
            </div>
        </div>
        )}
        </div>
    );
};

export default ManagerView;
