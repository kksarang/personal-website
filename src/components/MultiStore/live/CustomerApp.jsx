import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { inr } from '../../../data/multistorePricing';
import { Big, Items, Pick, Ride } from './pieces';
import { actions, SHOPS, useLive } from './store';

const STEPS = [['new', 'Order sent'], ['preparing', 'Being prepared'], ['ready', 'Packed'], ['onway', 'On the way'], ['done', 'Delivered']];

const CustomerApp = () => {
    const live = useLive();
    const shop = SHOPS.find((s) => s.id === live.shop);
    const [cart, setCart] = useState({});
    const [pay, setPay] = useState('UPI');
    const mine = live.orders.filter((o) => o.kind === 'app');
    // A finished order is not shown again when the app is opened later.
    const [closed, setClosed] = useState(() => mine.filter((o) => ['done', 'declined'].includes(o.status)).pop()?.id || 0);
    const order = mine.length && mine[mine.length - 1].id !== closed ? mine[mine.length - 1] : null;
    const lines = shop.items.filter((i) => cart[i.name] && !live.soldOut.includes(i.name)).map((i) => ({ name: i.name, price: i.price, qty: cart[i.name] }));
    const total = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const change = (name, by) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + by) }));

    if (order) {
        const at = STEPS.findIndex(([id]) => id === order.status);
        return (
            <div className="flex h-full flex-col overflow-y-auto p-4">
                <p className="text-ex-muted">Order {order.id}, {inr(order.total)}, {order.pay}</p>
                <h4 className="mt-1 text-2xl font-bold leading-tight" aria-live="polite">{order.status === 'declined' ? 'The shop could not take this order' : STEPS[at][1]}</h4>
                {order.status === 'onway' ? <div className="mt-4"><Ride order={order} /><p className="mt-2 text-ex-muted">Give this code to the rider: <b className="text-ex-ink">{order.code}</b></p></div> : null}
                {order.status !== 'declined' ? (
                    <ol className="mt-5">{STEPS.map(([id, name], i) => <li key={id} className={`flex items-center gap-3 py-2 ${i <= at ? 'font-semibold' : 'text-ex-faint'}`}><span className={`grid h-6 w-6 place-items-center rounded-full ${i <= at ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{i <= at ? <Check className="h-4 w-4" aria-hidden="true" /> : null}</span>{name}</li>)}</ol>
                ) : null}
                <ul className="mt-4 border-t border-ex-line pt-3 text-ex-muted">{order.lines.map((l) => <li key={l.name}>{l.qty} × {l.name}</li>)}</ul>
                {['done', 'declined'].includes(order.status) ? <div className="mt-auto pt-4"><Big className="w-full" onClick={() => { setClosed(order.id); setCart({}); }}>Order again</Big></div> : null}
            </div>
        );
    }
    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-y-auto px-4 pt-3">
                <h4 className="text-2xl font-bold">{shop.name}</h4>
                {live.open ? <Items items={shop.items} cart={cart} change={change} soldOut={live.soldOut} /> : <p className="mt-4 rounded-lg bg-ex-surface p-4">The shop is not taking app orders now.</p>}
            </div>
            <div className="border-t border-ex-line p-4">
                <div role="group" aria-label="Payment" className="flex gap-2">{['UPI', 'Cash'].map((m) => <Pick key={m} on={pay === m} onClick={() => setPay(m)}>{m}</Pick>)}</div>
                <Big className="mt-2 w-full" disabled={!lines.length || !live.open} onClick={() => { actions.order('app', lines, pay); setCart({}); }}>{lines.length ? `Order, ${inr(total)}` : 'Add an item'}</Big>
            </div>
        </div>
    );
};

export default CustomerApp;
