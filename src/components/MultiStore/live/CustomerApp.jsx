import React, { useState } from 'react';
import { ArrowLeft, Check, Home, MapPin, ReceiptText, RotateCcw, Search, Star, TicketPercent, User } from 'lucide-react';
import Bill from '../billing/Bill';
import { inr } from '../../../data/multistorePricing';
import { Big, Items, Pick, Quiet, Ride, Tabs, Thumb } from './pieces';
import { actions, asBill, listText, SHOPS, useLive } from './store';

const STEPS = [['new', 'Order sent'], ['preparing', 'Being prepared'], ['ready', 'Packed'], ['onway', 'On the way'], ['done', 'Delivered']];
const PLACES = [['Home', 'Flat 4B, Lake View'], ['Office', 'Tower 2, Infopark']];
const PAST = [['Sunday', [[0, 2], [9, 2]]], ['Last Thursday', [[1, 1], [6, 1]]]];
const OFFER = 10; // percent

/** One order from sending it to rating it. */
const Track = ({ order, shop, close }) => {
    const [bill, setBill] = useState(false);
    const at = STEPS.findIndex(([id]) => id === order.status);
    const over = ['done', 'declined'].includes(order.status);
    if (bill && order.status === 'done') return <div className="bg-ex-surface p-3"><Quiet className="mb-3" onClick={() => setBill(false)}>Back</Quiet><Bill bill={asBill(order)} shop={shop.name} /></div>;
    return (
        <div className="flex min-h-full flex-col p-4">
            <p className="text-ex-muted">Order {order.id}, {inr(order.total)}, {order.pay}</p>
            <h4 className="mt-1 text-[1.65rem] font-bold leading-tight" aria-live="polite">{order.status === 'declined' ? 'The shop could not take this order' : STEPS[at][1]}</h4>
            {order.status === 'onway' ? (
                <div className="mt-3"><Ride order={order} />
                    <div className="mt-3 flex items-center gap-3 rounded-xl bg-ex-surface p-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-ex-ink font-bold text-ex-bg" aria-hidden="true">R</span><p className="flex-1 leading-tight"><b className="block">Rahul has your order</b><span className="text-ex-muted">{order.pay === 'Cash' ? `Keep ${inr(order.total)} ready` : 'Already paid'}</span></p></div>
                    <p className="mt-3 text-ex-muted">Give this code to the rider: <b className="ex-display text-xl text-ex-ink">{order.code}</b></p></div>
            ) : null}
            {order.status !== 'declined' ? <ol className="mt-4">{STEPS.map(([id, name], i) => <li key={id} className={`flex items-center gap-3 py-1.5 ${i <= at ? 'font-semibold' : 'text-ex-faint'}`}><span className={`grid h-6 w-6 place-items-center rounded-full ${i <= at ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{i <= at ? <Check className="h-4 w-4" aria-hidden="true" /> : null}</span>{name}</li>)}</ol> : null}
            <ul className="mt-3 border-t border-ex-line pt-3 text-ex-muted">{order.lines.map((l) => <li key={l.name} className="flex justify-between"><span>{l.qty} × {l.name}</span><span className="tabular-nums">{inr(l.qty * l.price)}</span></li>)}</ul>
            {order.status === 'done' ? <div role="group" aria-label="Rate this order" className="mt-3 flex items-center border-t border-ex-line pt-3"><span className="mr-auto font-semibold">{order.stars ? 'Thank you' : 'How was it?'}</span>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" disabled={Boolean(order.stars)} onClick={() => actions.rate(order.id, n)} aria-label={`${n} of 5`} className="grid h-11 w-9 place-items-center text-ex-accent"><Star className="h-6 w-6" fill={n <= (order.stars || 0) ? 'currentColor' : 'none'} /></button>)}</div> : null}
            {over ? <div className="mt-auto grid gap-2 pt-4">{order.status === 'done' ? <Quiet onClick={() => setBill(true)}>View bill</Quiet> : null}<Big onClick={close}>Order again</Big></div> : null}
        </div>
    );
};

/** The customer's phone: shop, basket, live order, past orders and account. */
const CustomerApp = ({ start = 'home' }) => {
    const live = useLive();
    const shop = SHOPS.find((s) => s.id === live.shop);
    const [tab, setTab] = useState(start);
    const [cart, setCart] = useState({});
    const [basket, setBasket] = useState(false);
    const [pay, setPay] = useState('UPI');
    const [place, setPlace] = useState(0);
    const [offer, setOffer] = useState(false);
    const [group, setGroup] = useState('All');
    const [query, setQuery] = useState('');
    const mine = live.orders.filter((o) => o.kind === 'app');
    // A finished order is not shown again when the app is opened later.
    const [closed, setClosed] = useState(() => mine.filter((o) => ['done', 'declined'].includes(o.status)).pop()?.id || 0);
    const order = mine.length && mine[mine.length - 1].id !== closed ? mine[mine.length - 1] : null;
    const lines = shop.items.filter((i) => cart[i.name] && !live.soldOut.includes(i.name)).map((i) => ({ name: i.name, price: i.price, qty: cart[i.name] }));
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const full = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const off = offer ? Math.round((full * OFFER) / 100) : 0;
    const change = (name, by) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + by) }));
    const repeat = (list) => { setCart(Object.fromEntries(list.map(([name, qty]) => [name, qty]))); setBasket(true); setTab('home'); };
    const words = query.trim().toLowerCase();
    const shown = shop.items.filter((i) => (words ? i.name.toLowerCase().includes(words) : group === 'All' || i.group === group));
    const past = [...mine.filter((o) => o.status === 'done').reverse().map((o) => ['Today', o.lines.map((l) => [l.name, l.qty]), o.total]), ...PAST.map(([when, picks]) => [when, picks.map(([i, qty]) => [shop.items[i].name, qty]), picks.reduce((n, [i, qty]) => n + shop.items[i].price * qty, 0)])];
    const tracking = tab === 'home' && order;

    const shopView = (
        <div className="px-4 pb-4">
            <label className="relative mt-4 block"><span className="sr-only">Search the shop</span><Search className="absolute left-3.5 top-3 h-5 w-5 text-ex-muted" aria-hidden="true" /><input value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" placeholder="Search" className="h-11 w-full rounded-xl bg-ex-surface pl-11 pr-3 focus:outline-none focus:ring-2 focus:ring-ex-accent" /></label>
            <button type="button" aria-pressed={offer} onClick={() => setOffer(!offer)} className="ms-dark mt-3 flex w-full items-center gap-3 rounded-2xl p-3.5 text-left"><TicketPercent className="h-8 w-8 shrink-0 text-ex-accent-text" aria-hidden="true" /><span className="flex-1 leading-tight"><b className="block text-lg">{OFFER}% off this week</b><span className="text-sm text-ex-muted">{offer ? 'Added to your order' : 'Tap to use it'}</span></span>{offer ? <Check className="h-5 w-5 text-ex-accent-text" aria-hidden="true" /> : null}</button>
            <div role="group" aria-label="Groups" className="-mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none]">{['All', ...new Set(shop.items.map((i) => i.group))].map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => { setGroup(g); setQuery(''); }} className={`min-h-11 shrink-0 rounded-full px-4 font-semibold ${g === group && !words ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2'}`}>{g}</button>)}</div>
            {live.open ? <div className="mt-1"><Items items={shown} cart={cart} change={change} soldOut={live.soldOut} /></div> : <p className="mt-4 rounded-lg bg-ex-surface p-4">The shop is not taking app orders now.</p>}
        </div>
    );
    const basketView = (
        <div className="p-4">
            <button type="button" onClick={() => setBasket(false)} className="flex min-h-11 items-center gap-2 font-semibold"><ArrowLeft className="h-5 w-5" aria-hidden="true" />Add more</button>
            <h4 className="mt-1 text-2xl font-bold">Your order</h4>
            <Items items={shop.items.filter((i) => cart[i.name])} cart={cart} change={change} soldOut={live.soldOut} />
            <h5 className="mt-4 font-bold">Deliver to</h5>
            <div role="group" aria-label="Address" className="mt-2 grid gap-2">{PLACES.map(([name, text], i) => <button key={name} type="button" aria-pressed={i === place} onClick={() => setPlace(i)} className={`flex min-h-14 items-center gap-3 rounded-xl border-2 px-3 text-left ${i === place ? 'border-ex-accent' : 'border-ex-line'}`}><MapPin className="h-5 w-5 shrink-0 text-ex-accent-text" aria-hidden="true" /><span className="leading-tight"><b className="block">{name}</b><span className="text-ex-muted">{text}</span></span></button>)}</div>
            <h5 className="mt-4 font-bold">Pay by</h5>
            <div role="group" aria-label="Payment" className="mt-2 flex gap-2">{['UPI', 'Cash'].map((m) => <Pick key={m} on={pay === m} onClick={() => setPay(m)}>{m}</Pick>)}</div>
            <dl className="mt-4 border-t border-ex-line pt-3">{[['Items', inr(full)], ...(off ? [[`${OFFER}% offer`, `−${inr(off)}`]] : []), ['To pay', inr(full - off)]].map(([k, v]) => <div key={k} className={`flex justify-between py-0.5 ${k === 'To pay' ? 'text-lg font-bold' : 'text-ex-muted'}`}><dt>{k}</dt><dd className="tabular-nums">{v}</dd></div>)}</dl>
        </div>
    );
    const ordersView = (
        <div className="p-4">
            {order ? <button type="button" onClick={() => setTab('home')} className="mb-4 w-full rounded-2xl border-2 border-ex-accent p-3.5 text-left"><b className="block">Order {order.id}</b><span className="text-ex-accent-text">{STEPS.find(([id]) => id === order.status)?.[1] || 'Not accepted'}</span></button> : null}
            <h4 className="text-xl font-bold">Order again</h4>
            <ul>{past.map(([when, list, total], n) => <li key={`${when}${n}`} className="border-b border-ex-line py-4"><div className="flex gap-3"><Thumb group={shop.items.find((i) => i.name === list[0][0])?.group} /><p className="min-w-0 flex-1 leading-snug"><b className="flex justify-between"><span>{when}</span><span className="tabular-nums">{inr(total)}</span></b><span className="text-ex-muted">{listText(list.map(([name, qty]) => ({ name, qty })))}</span></p></div><Quiet className="mt-3 flex w-full items-center justify-center gap-2" onClick={() => repeat(list)}><RotateCcw className="h-4 w-4" aria-hidden="true" />Repeat this order</Quiet></li>)}</ul>
        </div>
    );
    const accountView = (
        <div className="p-4"><div className="flex items-center gap-3"><span className="grid h-14 w-14 place-items-center rounded-full bg-ex-ink text-xl font-bold text-ex-bg" aria-hidden="true">A</span><p className="leading-tight"><b className="block text-xl">Anu Thomas</b><span className="text-ex-muted">Sample customer</span></p></div>
            <dl className="mt-5">{[['Orders so far', PAST.length + mine.filter((o) => o.status === 'done').length], ...PLACES, ['Usual payment', pay], ['Order updates', 'App and WhatsApp'], ['Language', 'English']].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-ex-line py-3.5"><dt className="text-ex-muted">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>)}</dl></div>
    );

    return (
        <div className="flex h-full flex-col">
            <div className="ms-dark shrink-0 px-4 py-3"><p className="flex items-center gap-1.5 text-sm text-ex-muted"><MapPin className="h-4 w-4" aria-hidden="true" />{PLACES[place].join(', ')}</p><h4 className="text-xl font-bold">{shop.name}</h4></div>
            <div className="min-h-0 flex-1 overflow-y-auto">
                {tracking ? <Track key={order.id} order={order} shop={shop} close={() => { setClosed(order.id); setCart({}); setBasket(false); setOffer(false); }} /> : tab === 'home' ? (basket && count ? basketView : shopView) : tab === 'orders' ? ordersView : accountView}
            </div>
            {tab === 'home' && !order && count ? <div className="shrink-0 border-t border-ex-line p-3">{basket
                ? <Big className="w-full" disabled={!live.open} onClick={() => { actions.order('app', lines, pay, off); setCart({}); setBasket(false); setOffer(false); }}>Order, {inr(full - off)}</Big>
                : <Big className="flex w-full items-center justify-between" disabled={!live.open} onClick={() => setBasket(true)}><span>{count} {count === 1 ? 'item' : 'items'}, {inr(full - off)}</span><span>View basket</span></Big>}</div> : null}
            <Tabs label="Customer app screens" at={tab} go={setTab} tabs={[['home', 'Shop', Home, order ? 1 : 0], ['orders', 'Orders', ReceiptText], ['account', 'Account', User]]} />
        </div>
    );
};

export default CustomerApp;
