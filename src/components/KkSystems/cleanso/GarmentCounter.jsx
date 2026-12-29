import React, { useState } from 'react';
import { Minus, Plus, Printer } from 'lucide-react';
import { garments, rupees } from '../../../data/cleanso';

const SERVICES = [['Wash and iron', 24], ['Dry clean', 48], ['Iron only', 12]];
const PAY = [['Paid in full', 1], ['Half now', 0.5], ['Pay at delivery', 0]];
const dueIn = (hours) => new Date(Date.now() + hours * 36e5).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
const pick = (on) => (on ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2 text-ex-ink');
const START = { 'Wash and iron|Shirt': 2, 'Dry clean|Saree': 1 };

/** A working laundry counter: garments, services, express, a hotel rate, part payment and a tag for each piece. */
const GarmentCounter = () => {
    const [service, setService] = useState(0);
    const [cart, setCart] = useState(START);
    const [express, setExpress] = useState(false);
    const [hotel, setHotel] = useState(false);
    const [done, setDone] = useState(null);

    const priceOf = (name, at) => Math.round(garments.find((g) => g[0] === name)[at + 1] * (express ? 1.5 : 1) * (hotel ? 0.8 : 1));
    const lines = Object.entries(cart).filter(([, qty]) => qty).map(([key, qty]) => {
        const [work, name] = key.split('|');
        const at = SERVICES.findIndex(([s]) => s === work);
        const price = priceOf(name, at);
        return { key, work, name, at, qty, price, amount: price * qty };
    });
    const total = lines.reduce((n, l) => n + l.amount, 0);
    const pieces = lines.flatMap((l) => Array.from({ length: l.qty }, () => l));
    const due = lines.length ? dueIn(Math.max(...lines.map((l) => SERVICES[l.at][1])) / (express ? 2 : 1)) : '';
    const change = (key, by) => { setDone(null); setCart((c) => ({ ...c, [key]: Math.min(20, Math.max(0, (c[key] || 0) + by)) })); };
    const set = (fn) => (value) => { setDone(null); fn(value); };

    return (
        <div className="ms-light overflow-hidden rounded-[1.5rem] border-[6px] sm:border-[10px]" style={{ background: '#fff', borderColor: '#0b1a18' }}>
            <div className="ms-dark flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6"><h3 className="text-xl font-bold">Kakkanad store, counter 1</h3>
                <div className="flex gap-2">{[['Express', express, set(setExpress)], ['Hotel rate', hotel, set(setHotel)]].map(([name, on, fn]) => <button key={name} type="button" aria-pressed={on} onClick={() => fn(!on)} className={`min-h-11 rounded-lg px-4 font-semibold ${on ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{name}</button>)}</div>
            </div>
            <div className="grid lg:grid-cols-[1fr_23rem]">
                <div className="min-w-0 p-3 sm:p-6">
                    <div role="group" aria-label="Service" className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">{SERVICES.map(([name], i) => <button key={name} type="button" aria-pressed={i === service} onClick={() => setService(i)} className={`min-h-12 shrink-0 rounded-lg px-4 font-semibold ${pick(i === service)}`}>{name}</button>)}</div>
                    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                        {garments.filter((g) => g[service + 1]).map(([name]) => {
                            const key = `${SERVICES[service][0]}|${name}`;
                            return <li key={name}><button type="button" onClick={() => change(key, 1)} className={`flex h-24 w-full flex-col justify-between rounded-xl border-2 p-3 text-left ${cart[key] ? 'border-ex-accent' : 'border-transparent bg-ex-surface hover:border-ex-line'}`}><span className="flex w-full justify-between gap-2 font-semibold">{name}{cart[key] ? <span className="text-ex-accent-text">×{cart[key]}</span> : null}</span><span className="tabular-nums text-ex-muted">{rupees(priceOf(name, service))}</span></button></li>;
                        })}
                    </ul>
                </div>
                <div className="flex flex-col bg-ex-surface p-4 sm:p-6 lg:min-h-[30rem]">
                    <div className="flex items-baseline justify-between gap-3"><h4 className="text-xl font-bold">Order CL-2052</h4><span className="text-ex-muted">{due ? `Ready ${due}` : ''}</span></div>
                    <ul className="mt-2">{lines.map((l) => (
                        <li key={l.key} className="flex items-center gap-2 border-b border-ex-line py-1.5"><span className="min-w-0 flex-1 leading-tight"><b className="block font-semibold">{l.name}</b><span className="text-ex-muted">{l.work}</span></span>
                            <button type="button" onClick={() => change(l.key, -1)} aria-label={`One less ${l.name}, ${l.work}`} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button><b className="w-5 text-center tabular-nums">{l.qty}</b><button type="button" onClick={() => change(l.key, 1)} aria-label={`One more ${l.name}, ${l.work}`} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Plus className="h-4 w-4" /></button>
                            <span className="w-16 text-right tabular-nums">{rupees(l.amount)}</span></li>
                    ))}</ul>
                    {!lines.length ? <p className="py-6 text-ex-muted">Tap a garment to start the bill.</p> : null}
                    <div className="mt-auto pt-6">
                        <p className="flex items-baseline justify-between text-lg" aria-live="polite">{pieces.length} {pieces.length === 1 ? 'piece' : 'pieces'} <span className="ex-display text-4xl font-bold tabular-nums">{rupees(total)}</span></p>
                        {done === null
                            ? <div className="mt-3 grid gap-2">{PAY.map(([name, part], i) => <button key={name} type="button" disabled={!lines.length} onClick={() => setDone(part)} className={`min-h-12 rounded-lg font-bold disabled:cursor-not-allowed disabled:opacity-40 ${i ? 'bg-ex-surface-2' : 'bg-ex-accent text-ex-on-accent'}`}>{name}</button>)}</div>
                            : <div role="status" className="mt-3 rounded-xl p-4" style={{ background: '#fff' }}><p className="text-lg font-bold text-ex-accent-text">Order saved, {pieces.length} {pieces.length === 1 ? 'tag' : 'tags'} ready</p><p className="mt-1">Paid {rupees(Math.round(total * done))}. {total - Math.round(total * done) ? `${rupees(total - Math.round(total * done))} due at delivery.` : 'Nothing due.'}</p><button type="button" onClick={() => { setCart({}); setDone(null); }} className="mt-3 min-h-11 rounded-lg bg-ex-surface-2 px-4 font-semibold">Next order</button></div>}
                    </div>
                </div>
            </div>
            <div className="border-t border-ex-line p-4 sm:p-6">
                <h4 className="flex items-center gap-2 text-lg font-bold"><Printer className="h-5 w-5" aria-hidden="true" />One tag for each piece</h4>
                <ul tabIndex={0} aria-label="Garment tags" className="mt-3 flex gap-3 overflow-x-auto pb-2">{pieces.map((l, i) => <li key={`${l.key}${i}`} className="w-44 shrink-0 rounded-lg border-2 border-dashed border-ex-line p-3"><p className="flex justify-between font-bold tabular-nums"><span>CL-2052</span><span>{i + 1}/{pieces.length}</span></p><p className="mt-2 font-semibold">{l.name}</p><p className="text-ex-muted">{l.work}</p><p className="mt-2 text-ex-muted">{due}</p></li>)}{!pieces.length ? <li className="text-ex-muted">Tags appear as you add garments.</li> : null}</ul>
            </div>
        </div>
    );
};

export default GarmentCounter;
