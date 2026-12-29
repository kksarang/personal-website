import React, { useState } from 'react';
import { inr } from '../../../data/multistorePricing';
import { Big, Items, Pick, Quiet } from './pieces';
import { actions, ago, listText, SHOPS, useLive, useNow } from './store';

const LABEL = { new: 'New', preparing: 'Preparing', ready: 'Waiting for rider', onway: 'On the way' };

const CounterApp = () => {
    const live = useLive();
    const now = useNow();
    const shop = SHOPS.find((s) => s.id === live.shop);
    const [cart, setCart] = useState({});
    const [deliver, setDeliver] = useState(false);
    const open = live.orders.filter((o) => LABEL[o.status]).sort((a, b) => Object.keys(LABEL).indexOf(a.status) - Object.keys(LABEL).indexOf(b.status) || a.id - b.id);
    const lines = shop.items.filter((i) => cart[i.name] && !live.soldOut.includes(i.name)).map((i) => ({ name: i.name, price: i.price, qty: cart[i.name] }));
    const total = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const change = (name, by) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + by) }));
    const sell = (pay) => { actions.order(deliver ? 'delivery' : 'counter', lines, pay); setCart({}); };

    return (
        <div className="grid h-full md:grid-cols-[1fr_1.15fr] max-md:overflow-y-auto">
            <section className="border-ex-line bg-ex-surface p-4 max-md:border-b md:overflow-y-auto md:border-r">
                <h4 className="text-xl font-bold">Orders</h4>
                {!open.length ? <p className="py-6 text-ex-muted">Waiting for orders. Send one from the customer app.</p> : null}
                <ul className="mt-3 space-y-3" aria-live="polite">
                    {open.map((o) => (
                        <li key={o.id} className={`rounded-xl border-2 bg-ex-bg p-3.5 ${o.status === 'new' ? 'border-ex-accent' : 'border-transparent'}`}>
                            <p className="flex justify-between gap-3"><b>{o.id}, {o.kind === 'app' ? 'customer app' : 'counter'}</b><span className="text-ex-muted">{ago(now, o.times[o.status])}</span></p>
                            <p className="mt-1">{listText(o.lines)}</p>
                            <p className="mt-1 flex justify-between"><span className="font-semibold text-ex-accent-text">{LABEL[o.status]}</span><b>{inr(o.total)}</b></p>
                            {o.status === 'new' ? <div className="mt-3 flex gap-2"><Big className="flex-1" onClick={() => actions.accept(o.id)}>Accept</Big><Quiet onClick={() => actions.decline(o.id)}>Decline</Quiet></div> : null}
                            {o.status === 'preparing' ? <Big className="mt-3 w-full" onClick={() => actions.ready(o.id)}>Ready</Big> : null}
                        </li>
                    ))}
                </ul>
            </section>
            <section className="flex min-h-0 flex-col">
                <div className="flex-1 px-4 pt-4 md:overflow-y-auto"><h4 className="text-xl font-bold">New bill</h4><Items items={shop.items} cart={cart} change={change} soldOut={live.soldOut} columns="xl:grid-cols-2" /></div>
                <div className="border-t border-ex-line p-4">
                    <div className="flex items-center gap-2"><div role="group" aria-label="How the customer gets it" className="flex flex-1 gap-2"><Pick on={!deliver} onClick={() => setDeliver(false)}>Take away</Pick><Pick on={deliver} onClick={() => setDeliver(true)}>Deliver</Pick></div><b className="ex-display w-24 text-right text-2xl tabular-nums">{inr(total)}</b></div>
                    <div className="mt-2 grid grid-cols-3 gap-2">{['Cash', 'UPI', 'Card'].map((m) => <Big key={m} disabled={!lines.length} onClick={() => sell(m)}>{m}</Big>)}</div>
                </div>
            </section>
        </div>
    );
};

export default CounterApp;
