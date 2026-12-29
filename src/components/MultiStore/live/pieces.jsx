import React from 'react';
import { CakeSlice, CupSoda, Egg, House, Milk, Minus, Plus, Sandwich, Shirt, Soup, Sparkles, UtensilsCrossed, WashingMachine, Wheat } from 'lucide-react';
import { inr } from '../../../data/multistorePricing';
import { TRIP, useNow } from './store';

export const Big = ({ children, className = '', ...rest }) => <button type="button" className={`min-h-12 rounded-lg bg-ex-accent px-4 font-bold text-ex-on-accent disabled:cursor-not-allowed disabled:opacity-40 ${className}`} {...rest}>{children}</button>;
export const Quiet = ({ children, className = '', ...rest }) => <button type="button" className={`min-h-11 rounded-lg bg-ex-surface-2 px-4 font-semibold ${className}`} {...rest}>{children}</button>;
export const Pick = ({ on, children, ...rest }) => <button type="button" aria-pressed={on} className={`min-h-11 flex-1 rounded-lg px-3 font-semibold ${on ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2'}`} {...rest}>{children}</button>;

/** The blue bar at the top of every app. */
export const Bar = ({ title, children }) => <div className="ms-dark flex min-h-[3.75rem] shrink-0 items-center justify-between gap-3 px-4"><h4 className="text-xl font-bold">{title}</h4>{children}</div>;

const ICONS = { Rice: UtensilsCrossed, Breads: Sandwich, Curries: Soup, Drinks: CupSoda, Staples: Wheat, Dairy: Milk, Snacks: CakeSlice, Home: House, 'Wash and iron': WashingMachine, 'Iron only': Shirt, 'Dry clean': Sparkles };
/** A small picture for an item, by its group. */
export const Thumb = ({ group, className = 'h-14 w-14' }) => <span className={`grid shrink-0 place-items-center rounded-xl bg-ex-accent-dim text-ex-accent-text ${className}`} aria-hidden="true">{React.createElement(ICONS[group] || Egg, { className: 'h-6 w-6' })}</span>;

/** The buttons at the bottom of a phone app. tabs: [id, label, icon] */
export const Tabs = ({ tabs, at, go, label }) => (
    <div role="group" aria-label={label} className="grid shrink-0 border-t border-ex-line" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)`, background: '#fff' }}>
        {tabs.map(([id, name, icon, count]) => <button key={id} type="button" aria-pressed={id === at} onClick={() => go(id)} className={`relative flex min-h-[3.75rem] flex-col items-center justify-center gap-0.5 text-sm font-semibold ${id === at ? 'text-ex-accent-text' : 'text-ex-muted'}`}>{React.createElement(icon, { className: 'h-5 w-5', 'aria-hidden': true })}{name}{count ? <span className="absolute right-1/4 top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ex-accent px-1 text-xs text-ex-on-accent">{count}</span> : null}</button>)}
    </div>
);

export const Items = ({ items, cart, change, soldOut, columns = '' }) => (
    <ul className={`grid gap-x-5 ${columns}`}>
        {items.map((i) => {
            const out = soldOut.includes(i.name);
            const qty = cart[i.name] || 0;
            return (
                <li key={i.name} className="flex min-h-[4.75rem] items-center gap-3 border-b border-ex-line py-2.5">
                    <Thumb group={i.group} />
                    <span className={`min-w-0 flex-1 leading-tight ${out ? 'text-ex-faint' : ''}`}><b className="block font-semibold">{i.name}</b><span className="text-ex-muted">{out ? 'Sold out' : inr(i.price)}</span></span>
                    {qty ? <><button type="button" onClick={() => change(i.name, -1)} aria-label={`One less ${i.name}`} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button><b className="w-5 text-center tabular-nums">{qty}</b></> : null}
                    <button type="button" disabled={out} onClick={() => change(i.name, 1)} aria-label={`Add ${i.name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-accent-dim text-ex-accent-text disabled:opacity-40"><Plus className="h-5 w-5" /></button>
                </li>
            );
        })}
    </ul>
);

/** The same items as large tiles, as on the POS page. The whole tile adds one. */
export const Tiles = ({ items, cart, change, soldOut }) => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(8.25rem,1fr))] gap-2 pb-4">
        {items.map((i) => {
            const out = soldOut.includes(i.name);
            const qty = out ? 0 : cart[i.name] || 0;
            return (
                <li key={i.name} className={`relative flex h-24 flex-col justify-between rounded-xl border-2 p-3 ${qty ? 'border-ex-accent' : 'border-transparent bg-ex-surface'} ${out ? 'text-ex-muted' : 'hover:border-ex-accent'}`}>
                    <span className="flex justify-between gap-2 font-semibold leading-tight">{i.name}{qty ? <b className="text-ex-accent-text">×{qty}</b> : null}</span>
                    <span className="tabular-nums text-ex-muted">{out ? 'Sold out' : inr(i.price)}</span>
                    <button type="button" disabled={out} onClick={() => change(i.name, 1)} aria-label={`Add ${i.name}`} className="absolute inset-0 rounded-xl disabled:cursor-not-allowed" />
                    {qty ? <button type="button" onClick={() => change(i.name, -1)} aria-label={`One less ${i.name}`} className="absolute bottom-1 right-1 grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button> : null}
                </li>
            );
        })}
    </ul>
);

/** A drawn street map with the rider moving from the shop to the customer. */
export const Ride = ({ order }) => {
    const now = useNow(200);
    const part = order.status === 'done' ? 1 : order.times.onway ? Math.min(1, (now - order.times.onway) / TRIP) : 0;
    const path = [[30, 112], [30, 70], [130, 70], [130, 32], [250, 32]];
    const size = path.slice(1).map(([x, y], i) => Math.abs(x - path[i][0]) + Math.abs(y - path[i][1]));
    let left = part * size.reduce((a, b) => a + b, 0);
    let at = path[path.length - 1];
    for (let i = 0; i < size.length; i += 1) {
        if (left <= size[i]) { const k = left / size[i]; at = [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]; break; }
        left -= size[i];
    }
    const minutes = Math.max(1, Math.ceil((1 - part) * 9));
    return (
        <figure>
            <svg viewBox="0 0 280 140" className="block w-full rounded-xl" role="img" aria-label="Map of the ride" style={{ background: '#e9eef2' }}>
                <g stroke="#ffffff" strokeWidth="11"><path d="M30 0v140M130 0v140M215 0v140M0 70h280M0 32h280M0 112h280" fill="none" /></g>
                <path d="M30 112V70h100V32h120" fill="none" stroke="#d63a02" strokeWidth="4" strokeLinejoin="round" />
                <rect x="21" y="103" width="18" height="18" rx="4" fill="#14202b" /><circle cx="250" cy="32" r="9" fill="#14202b" />
                <circle cx={at[0]} cy={at[1]} r="10" fill="#d63a02" stroke="#fff" strokeWidth="3" />
            </svg>
            <figcaption className="mt-2 font-semibold">{part >= 1 ? 'At the door' : `${minutes} min away`}</figcaption>
        </figure>
    );
};
