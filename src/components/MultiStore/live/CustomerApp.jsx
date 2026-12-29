import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';
import Bill from '../billing/Bill';
import { inr } from '../../../data/multistorePricing';
import { Bar, Big, Items, Pick, Ride } from './pieces';
import { actions, asBill, SHOPS, useLive } from './store';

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
    const [showBill, setShowBill] = useState(false);
    const lines = shop.items.filter((i) => cart[i.name] && !live.soldOut.includes(i.name)).map((i) => ({ name: i.name, price: i.price, qty: cart[i.name] }));
    const total = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const change = (name, by) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + by) }));

    if (order) {
        const at = STEPS.findIndex(([id]) => id === order.status);
        return (
            <div className="flex h-full flex-col">
            <Bar title={shop.name}>{order.status === 'done' ? <button type="button" onClick={() => setShowBill(!showBill)} className="min-h-11 font-semibold underline underline-offset-4">{showBill ? 'Back' : 'View bill'}</button> : null}</Bar>
            {showBill && order.status === 'done' ? <div className="flex-1 overflow-y-auto bg-ex-surface p-3"><Bill bill={asBill(order)} shop={shop.name} /></div> : (
            <div className="flex flex-1 flex-col overflow-y-auto p-4">
                <p className="text-ex-muted">Order {order.id}, {inr(order.total)}, {order.pay}</p>
                <h4 className="mt-1 text-2xl font-bold leading-tight" aria-live="polite">{order.status === 'declined' ? 'The shop could not take this order' : STEPS[at][1]}</h4>
                {order.status === 'onway' ? <div className="mt-4"><Ride order={order} /><p className="mt-2 text-ex-muted">Give this code to the rider: <b className="text-ex-ink">{order.code}</b></p></div> : null}
                {order.status !== 'declined' ? (
                    <ol className="mt-5">{STEPS.map(([id, name], i) => <li key={id} className={`flex items-center gap-3 py-2 ${i <= at ? 'font-semibold' : 'text-ex-faint'}`}><span className={`grid h-6 w-6 place-items-center rounded-full ${i <= at ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{i <= at ? <Check className="h-4 w-4" aria-hidden="true" /> : null}</span>{name}</li>)}</ol>
                ) : null}
                {order.status === 'done' ? <div role="group" aria-label="Rate this order" className="mt-3 flex items-center border-t border-ex-line pt-3"><span className="mr-auto font-semibold">{order.stars ? 'Thank you' : 'How was it?'}</span>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" disabled={Boolean(order.stars)} onClick={() => actions.rate(order.id, n)} aria-label={`${n} of 5`} className="grid h-11 w-10 place-items-center text-ex-accent"><Star className="h-6 w-6" fill={n <= (order.stars || 0) ? 'currentColor' : 'none'} /></button>)}</div> : null}
                <ul className="mt-4 border-t border-ex-line pt-3 text-ex-muted">{order.lines.map((l) => <li key={l.name}>{l.qty} × {l.name}</li>)}</ul>
                {['done', 'declined'].includes(order.status) ? <div className="mt-auto pt-4"><Big className="w-full" onClick={() => { setClosed(order.id); setCart({}); setShowBill(false); }}>Order again</Big></div> : null}
            </div>
            )}
            </div>
        );
    }
    return (
        <div className="flex h-full flex-col">
            <Bar title={shop.name} />
            <div className="flex-1 overflow-y-auto px-4 pt-1">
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
