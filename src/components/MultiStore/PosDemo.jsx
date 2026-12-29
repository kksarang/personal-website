import React, { useRef, useState } from 'react';
import { Check, Globe, Minus, Monitor, Plus, Printer, Search, Square, Tablet as TabletIcon, X } from 'lucide-react';
import { sectors } from '../../data/multistoreActivities';
import { counters } from '../../data/multistorePos';
import { inr } from '../../data/multistorePricing';
import { printBill } from './billing/books';

const stamp = () => Date.now();
const METHODS = ['Cash', 'UPI', 'Card'];
const EMPTY = { bills: {}, done: [] };
const SCREENS = [['Tablet', TabletIcon], ['Web', Globe], ['Windows', Monitor]];
const KINDS = sectors.map((s) => ({ name: s.name, list: s.list.map((b) => counters.find((c) => c.id === b.id)).filter(Boolean) })).filter((k) => k.list.length);
const pick = (on) => (on ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2 text-ex-ink');

/** The top of the window: a browser on the web, a title bar on Windows. */
const Frame = ({ windows, name }) => (
    <div className="flex h-10 items-center gap-3 px-3.5" style={{ background: '#dfe3ee', color: '#0c1430' }} aria-hidden="true">
        {windows ? <><Monitor className="h-4 w-4" /><span className="truncate">{name} POS</span><span className="ml-auto flex gap-4"><Minus className="h-4 w-4" /><Square className="h-3.5 w-3.5 self-center" /><X className="h-4 w-4" /></span></> : <><span className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: '#8d97b5' }} />)}</span><span className="mx-auto w-full max-w-md truncate rounded-full px-4 py-1 text-center text-sm" style={{ background: '#fff' }}>pos.yourbusiness.com</span></>}
    </div>
);

/** A working sample counter: bill, hold, discount, pay, and see the day add up. Nothing is saved. */
const PosDemo = ({ start = 'salon' }) => {
    const [shop, setShop] = useState(() => counters.find((c) => c.id === start) || counters[0]);
    const [screen, setScreen] = useState('Tablet');
    const windows = screen === 'Windows';
    const tablet = screen === 'Tablet';
    const kind = KINDS.find((k) => k.list.includes(shop));
    const [place, setPlace] = useState(shop.bill[0]);
    const [{ bills, done }, setDay] = useState(EMPTY);
    const [group, setGroup] = useState('All');
    const [query, setQuery] = useState('');
    const [off, setOff] = useState(0);
    const [receipt, setReceipt] = useState(null);
    const search = useRef(null);

    const cart = bills[place] || {};
    const lines = shop.items.filter((i) => cart[i.code]).map((i) => ({ ...i, qty: cart[i.code], amount: i.price * cart[i.code] }));
    const sum = lines.reduce((n, l) => n + l.amount, 0);
    const discount = Math.round((sum * off) / 100);
    const total = sum - discount;
    const words = query.trim().toLowerCase();
    const shown = shop.items.filter((i) => (words ? i.name.toLowerCase().includes(words) || i.code === words : group === 'All' || i.group === group));
    const taken = done.reduce((n, d) => n + d.total, 0);

    const open = (c) => { setShop(c); setPlace(c.bill[0]); setDay(EMPTY); setGroup('All'); setQuery(''); setOff(0); setReceipt(null); };
    const goTo = (name) => { setPlace(name); setOff(0); setReceipt(null); };
    const change = (code, by) => {
        setReceipt(null);
        setDay((d) => ({ ...d, bills: { ...d.bills, [place]: { ...d.bills[place], [code]: Math.max(0, (d.bills[place]?.[code] || 0) + by) } } }));
    };
    const enter = (e) => {
        e.preventDefault();
        if (!words || !shown.length) return;
        change((shown.find((i) => i.code === words) || shown[0]).code, 1);
        setQuery('');
    };
    const pay = (method) => {
        const bill = { no: done.length + 1, place, lines, discount, total, method, at: stamp() };
        setDay((d) => ({ bills: { ...d.bills, [place]: {} }, done: [...d.done, bill] }));
        setReceipt(bill);
        setOff(0);
    };

    return (
        <div>
            <div role="group" aria-label="Kind of business" className="-mx-5 flex gap-x-6 overflow-x-auto border-b border-ex-line px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                {KINDS.map((k) => <button key={k.name} type="button" aria-pressed={k === kind} onClick={() => open(k.list[0])} className={`-mb-px min-h-12 shrink-0 border-b-[3px] text-lg font-semibold ${k === kind ? 'border-ex-accent' : 'border-transparent text-ex-muted hover:text-ex-ink'}`}>{k.name}</button>)}
            </div>
            <div role="group" aria-label="Kind of counter" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                {kind.list.map((c) => <button key={c.id} type="button" aria-pressed={c === shop} onClick={() => open(c)} className={`min-h-12 shrink-0 rounded-lg px-4 font-semibold ${pick(c === shop)}`}>{c.name}</button>)}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-lg" aria-label={`What the POS does for this business: ${shop.name}`}>{shop.points.map((p) => <li key={p} className="flex gap-2.5"><Check className="mt-1 h-5 w-5 shrink-0 text-ex-accent-text" aria-hidden="true" />{p}</li>)}</ul>

            <div className={`mt-5 ms-light overflow-hidden shadow-[0_24px_50px_-22px_rgba(20,32,43,0.55)] ${tablet ? 'rounded-2xl border-[6px] sm:rounded-[1.6rem] sm:border-[10px]' : 'rounded-xl border-2'}`} style={{ background: '#fff', borderColor: '#0b1015' }}>
                {tablet ? null : <Frame windows={windows} name={shop.name} />}
                <div className="ms-dark flex items-center gap-3 px-3 py-2 sm:px-5">
                    <p className="font-bold">{shop.name}<span className="font-normal text-ex-muted max-sm:hidden">, counter 1</span></p>
                    <div role="group" aria-label="Screen" className="ml-auto flex gap-1">
                        {SCREENS.map(([name, icon]) => <button key={name} type="button" aria-pressed={screen === name} onClick={() => setScreen(name)} className={`flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold ${pick(screen === name)}`}>{React.createElement(icon, { className: 'h-4 w-4 shrink-0 max-sm:hidden', 'aria-hidden': true })}{name}</button>)}
                    </div>
                </div>

                <div className="grid lg:grid-cols-[1fr_24rem]">
                    <div className="min-w-0 p-3 sm:p-5">
                        <div role="group" aria-label="Open bills" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                            {shop.bill.map((name) => {
                                const count = Object.values(bills[name] || {}).reduce((a, b) => a + b, 0);
                                return <button key={name} type="button" aria-pressed={name === place} onClick={() => goTo(name)} className={`min-h-11 shrink-0 rounded-lg border-2 px-3.5 font-semibold ${name === place ? 'border-ex-accent' : 'border-ex-line text-ex-muted'}`}>{name}{count ? <span className="ml-2 text-ex-accent-text">{count}</span> : null}</button>;
                            })}
                        </div>
                        <form onSubmit={enter} className="relative mt-3">
                            <label htmlFor="pos-search" className="sr-only">Search or type a code</label>
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-muted" aria-hidden="true" />
                            <input ref={search} id="pos-search" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" placeholder={windows ? 'Code or name, then Enter' : 'Search'} className="h-12 w-full rounded-lg border border-ex-line bg-ex-surface pl-11 pr-3 text-ex-ink focus:border-ex-accent focus:outline-none focus:ring-2 focus:ring-ex-accent" />
                        </form>
                        <div role="group" aria-label="Groups" className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
                            {['All', ...new Set(shop.items.map((i) => i.group))].map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => { setGroup(g); setQuery(''); }} className={`min-h-11 shrink-0 rounded-lg px-3.5 font-medium ${pick(g === group && !words)}`}>{g}</button>)}
                        </div>
                        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                            {shown.map((i) => <li key={i.code}><button type="button" onClick={() => change(i.code, 1)} className={`flex h-24 w-full flex-col justify-between rounded-xl border-2 p-3 text-left ${cart[i.code] ? 'border-ex-accent' : 'border-transparent bg-ex-surface hover:border-ex-line'}`}><span className="flex w-full justify-between gap-2 font-semibold leading-tight">{i.name}{cart[i.code] ? <span className="text-ex-accent-text">×{cart[i.code]}</span> : null}</span><span className="flex w-full justify-between tabular-nums text-ex-muted">{inr(i.price)}{windows ? <span>{i.code}</span> : null}</span></button></li>)}
                        </ul>
                        {!shown.length ? <p className="py-8 text-ex-muted">Nothing matches “{query}”.</p> : null}
                    </div>

                    <div className="flex flex-col border-ex-line bg-ex-surface p-4 max-lg:border-t sm:p-5 lg:min-h-[34rem] lg:border-l">
                        {receipt ? (
                            <div role="status" className="flex flex-1 flex-col">
                                <p className="text-xl font-bold text-ex-accent-text">Paid by {receipt.method}</p>
                                <div className="mt-4 rounded-lg p-4" style={{ background: '#fff', color: '#14202b' }}>
                                    <p className="font-bold">{shop.name}, bill {receipt.no}</p><p>{receipt.place}</p>
                                    <ul className="mt-3 border-t border-dashed pt-2" style={{ borderColor: '#9aa6b1' }}>{receipt.lines.map((l) => <li key={l.code} className="flex justify-between gap-3 py-0.5"><span>{l.qty} × {l.name}</span><span className="tabular-nums">{inr(l.amount)}</span></li>)}{receipt.discount ? <li className="flex justify-between py-0.5"><span>Discount</span><span className="tabular-nums">−{inr(receipt.discount)}</span></li> : null}</ul>
                                    <p className="mt-2 flex justify-between border-t border-dashed pt-2 text-xl font-bold" style={{ borderColor: '#9aa6b1' }}>Total <span className="tabular-nums">{inr(receipt.total)}</span></p>
                                </div>
                                <button type="button" onClick={() => printBill({ no: `Bill ${receipt.no}`, at: receipt.at, customer: { name: receipt.place }, lines: receipt.lines, off: receipt.discount, rate: 0, method: receipt.method, paid: receipt.total }, shop.name)} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-ex-surface-2 font-semibold"><Printer className="h-5 w-5" aria-hidden="true" />Print or PDF</button>
                                <button type="button" onClick={() => { setReceipt(null); if (windows) search.current?.focus(); }} className="ex-btn ex-btn--primary mt-4 w-full">Next bill</button>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center justify-between"><h3 className="text-xl font-bold">{place}</h3>{lines.length ? <button type="button" onClick={() => setDay((d) => ({ ...d, bills: { ...d.bills, [place]: {} } }))} className="flex min-h-11 items-center gap-1.5 text-ex-muted hover:text-ex-ink"><X className="h-4 w-4" aria-hidden="true" />Clear</button> : null}</div>
                                {lines.length ? (
                                    <ul className="mt-1 flex-1">{lines.map((l) => (
                                        <li key={l.code} className="flex items-center gap-2 border-b border-ex-line py-1.5">
                                            <span className="min-w-0 flex-1 leading-tight">{l.name}</span>
                                            <button type="button" onClick={() => change(l.code, -1)} aria-label={`One less ${l.name}`} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button>
                                            <b className="w-6 text-center tabular-nums">{l.qty}</b>
                                            <button type="button" onClick={() => change(l.code, 1)} aria-label={`One more ${l.name}`} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Plus className="h-4 w-4" /></button>
                                            <span className="w-16 text-right tabular-nums">{inr(l.amount)}</span>
                                        </li>
                                    ))}</ul>
                                ) : <p className="flex-1 py-6 text-ex-muted">Tap an item to start a bill. You can keep a bill open here and start another one above.</p>}
                                <div className="mt-4 flex items-center gap-2"><span className="mr-auto">Discount</span>{[0, 5, 10].map((n) => <button key={n} type="button" aria-pressed={n === off} onClick={() => setOff(n)} className={`min-h-11 rounded-lg px-3.5 font-semibold ${pick(n === off)}`}>{n}%</button>)}</div>
                                <p className="mt-4 flex items-baseline justify-between text-lg" aria-live="polite">To pay <span className="ex-display text-4xl font-bold tabular-nums">{inr(total)}</span></p>
                                <div className="mt-3 grid grid-cols-3 gap-2">{METHODS.map((m) => <button key={m} type="button" disabled={!lines.length} onClick={() => pay(m)} className="min-h-12 rounded-lg bg-ex-accent font-bold text-ex-on-accent disabled:cursor-not-allowed disabled:opacity-40">{m}</button>)}</div>
                            </>
                        )}
                    </div>
                </div>

                <dl className="ms-dark grid grid-cols-2 gap-x-6 gap-y-3 px-4 py-4 sm:grid-cols-5 sm:px-6" aria-label="What the manager sees">
                    {[['Manager sees', `${done.length} ${done.length === 1 ? 'bill' : 'bills'}`], ['Sales', inr(taken)], ...METHODS.map((m) => [m, inr(done.filter((d) => d.method === m).reduce((n, d) => n + d.total, 0))])].map(([k, v]) => <div key={k}><dt className="text-ex-muted">{k}</dt><dd className="text-xl font-bold tabular-nums">{v}</dd></div>)}
                </dl>
            </div>
            <p className="mt-4 text-ex-muted">Sample items and prices. Nothing you enter is saved.</p>
        </div>
    );
};

export default PosDemo;
