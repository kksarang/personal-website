import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { METHODS, money, RATES, work } from './books';

const pick = (on) => `min-h-11 flex-1 rounded-lg px-3 font-semibold ${on ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2'}`;

const NewBill = ({ items, onSave }) => {
    const [cart, setCart] = useState({});
    const [who, setWho] = useState({ name: '', phone: '', gstin: '' });
    const [off, setOff] = useState('');
    const [rate, setRate] = useState(5);
    const [method, setMethod] = useState('UPI');
    const [paid, setPaid] = useState(''); // empty means the full amount
    const [error, setError] = useState('');
    const lines = items.filter((i) => cart[i.name]).map((i) => ({ name: i.name, price: i.price, qty: cart[i.name] }));
    const sub = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const draft = { lines, off: Math.min(Number(off) || 0, sub), rate, paid: 0 };
    const { total, tax } = work(draft);
    const now = paid === '' ? total : Math.min(Number(paid) || 0, total);
    const change = (name, by) => { setError(''); setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + by) })); };
    const whole = (set) => (e) => { setError(''); set(e.target.value.replace(/\D/g, '').slice(0, 7)); };

    const save = (e) => {
        e.preventDefault();
        if (!lines.length) return setError('Add at least one item.');
        if (now < total && !who.name.trim()) return setError('Enter a name, so you know who still has to pay.');
        if (who.gstin && who.gstin.length !== 15) return setError('A GSTIN has 15 characters.');
        return onSave({ ...draft, customer: { name: who.name.trim() || 'Walk-in customer', phone: who.phone.trim(), gstin: who.gstin }, method, paid: now });
    };
    const field = (key, label, extra) => <label className="block font-semibold">{label}<input className="ex-field" autoComplete="off" value={who[key]} onChange={(e) => { setError(''); setWho({ ...who, [key]: key === 'gstin' ? e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, '') : e.target.value }); }} {...extra} /></label>;

    return (
        <form onSubmit={save} className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
            <ul className="self-start" aria-label="Items">{items.map((i) => (
                <li key={i.name} className="flex min-h-[3.25rem] items-center gap-2 border-b border-ex-line">
                    <span className="min-w-0 flex-1">{i.name}<span className="ml-2 text-ex-muted">{money(i.price)}</span></span>
                    {cart[i.name] ? <><button type="button" aria-label={`One less ${i.name}`} onClick={() => change(i.name, -1)} className="grid h-11 w-9 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button><b className="w-6 text-center tabular-nums">{cart[i.name]}</b></> : null}
                    <button type="button" aria-label={`Add ${i.name}`} onClick={() => change(i.name, 1)} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-accent-dim text-ex-accent-text"><Plus className="h-5 w-5" /></button>
                </li>
            ))}</ul>
            <div className="space-y-4">
                {field('name', 'Customer', { placeholder: 'Walk-in customer', maxLength: 60 })}
                <div className="grid gap-4 sm:grid-cols-2">{field('phone', 'WhatsApp number', { inputMode: 'tel', maxLength: 15 })}{field('gstin', 'GSTIN, for a business', { maxLength: 15 })}</div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block font-semibold">Discount in rupees<input className="ex-field" inputMode="numeric" value={off} onChange={whole(setOff)} placeholder="0" /></label>
                    <div><p className="font-semibold">GST inside the price</p><div role="group" aria-label="GST rate" className="mt-2 flex gap-1.5">{RATES.map((r) => <button key={r} type="button" aria-pressed={r === rate} onClick={() => setRate(r)} className={pick(r === rate)}>{r}%</button>)}</div></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block font-semibold">Paid now<input className="ex-field" inputMode="numeric" value={paid} onChange={whole(setPaid)} placeholder={`All, ${money(total)}`} /></label>
                    <div><p className="font-semibold">Paid by</p><div role="group" aria-label="Paid by" className="mt-2 flex gap-1.5">{METHODS.map((m) => <button key={m} type="button" aria-pressed={m === method} onClick={() => setMethod(m)} className={pick(m === method)}>{m}</button>)}</div></div>
                </div>
                <div className="flex items-end justify-between border-t border-ex-line pt-4" aria-live="polite"><span className="text-ex-muted">GST {money(tax)} is inside<br />{total - now ? `${money(total - now)} to pay later` : 'Nothing left to pay'}</span><b className="ex-display text-4xl tabular-nums">{money(total)}</b></div>
                {error ? <p role="alert" className="font-semibold text-ex-accent-text">{error}</p> : null}
                <button type="submit" className="min-h-12 w-full rounded-lg bg-ex-accent font-bold text-ex-on-accent">Create the bill</button>
            </div>
        </form>
    );
};

export default NewBill;
