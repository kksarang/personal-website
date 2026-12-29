import React, { useState } from 'react';
import { Bike, Check, ChevronRight, CircleAlert, IndianRupee, ListChecks, MapPin, MessageCircle, Phone as PhoneIcon, Star, Store } from 'lucide-react';
import { inr } from '../../../data/multistorePricing';
import { Big, Quiet, Ride, Tabs } from './pieces';
import { actions, ago, FEE, personOf, SHOPS, useLive, useNow } from './store';

const WEEK = [['Wed', 11], ['Thu', 9], ['Fri', 14], ['Sat', 17], ['Sun', 16], ['Mon', 10]];
const GOAL = 10;
const PROBLEMS = ['customer is not at home', 'address is wrong', 'will be 10 minutes late'];
const itemCount = (o) => o.lines.reduce((n, l) => n + l.qty, 0);
const Money = ({ order }) => (order.pay === 'Cash' ? <span className="font-semibold text-ex-accent-text">Collect {inr(order.total)}</span> : <span className="text-ex-muted">Already paid</span>);

/** The ride in progress: map, customer, notes, money and proof of delivery. */
const Riding = ({ order }) => {
    const who = personOf(order.id);
    const [said, setSaid] = useState('');
    const [help, setHelp] = useState(false);
    return (
        <div className="p-4">
            <p className="flex items-baseline justify-between"><b className="ex-display text-2xl">Order {order.id}</b><Money order={order} /></p>
            <div className="mt-3"><Ride order={order} /></div>
            <div className="mt-3 rounded-xl bg-ex-surface p-3.5">
                <div className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-ex-accent-text" aria-hidden="true" /><p className="min-w-0 flex-1"><b className="block">{who.name}</b>{who.address}<span className="block text-ex-muted">{who.tip}</span></p></div>
                <div className="mt-3 grid grid-cols-2 gap-2">{[['Call', PhoneIcon], ['Message', MessageCircle]].map(([name, icon]) => <button key={name} type="button" onClick={() => setSaid(`${name === 'Call' ? 'Calls' : 'Messages'} ${who.name} from the rider’s phone.`)} className="flex min-h-11 items-center justify-center gap-2 rounded-lg font-semibold" style={{ background: '#fff' }}>{React.createElement(icon, { className: 'h-4 w-4', 'aria-hidden': true })}{name}</button>)}</div>
            </div>
            <ul className="mt-3 border-b border-ex-line pb-2">{order.lines.map((l) => <li key={l.name} className="flex items-center gap-2 py-1"><Check className="h-4 w-4 text-ex-accent-text" aria-hidden="true" />{l.qty} × {l.name}</li>)}</ul>
            <p className="flex items-center justify-between py-3">Customer’s code: <b className="ex-display text-2xl tracking-wider">{order.code}</b></p>
            <Big className="w-full" onClick={() => actions.deliver(order.id)}>Delivered</Big>
            <button type="button" aria-expanded={help} onClick={() => setHelp(!help)} className="mt-1 flex min-h-11 w-full items-center justify-center gap-2 font-semibold text-ex-muted"><CircleAlert className="h-4 w-4" aria-hidden="true" />Report a problem</button>
            {help ? <div className="grid gap-2">{PROBLEMS.map((p) => <Quiet key={p} onClick={() => { actions.problem(order.id, p); setHelp(false); setSaid('The manager can see it now.'); }}>{p[0].toUpperCase() + p.slice(1)}</Quiet>)}</div> : null}
            <p role="status" className="text-center text-ex-muted">{said}</p>
        </div>
    );
};

const Jobs = ({ live, now, online, trips }) => {
    const shop = SHOPS.find((s) => s.id === live.shop);
    const ready = live.orders.filter((o) => o.status === 'ready');
    const packing = live.orders.filter((o) => o.status === 'preparing' && o.kind !== 'counter');
    return (
        <div className="p-4">
            <div className="ms-dark rounded-2xl p-4">
                <div className="grid grid-cols-3 gap-2">{[['Earned', inr(trips.length * FEE)], ['Trips', trips.length], ['Distance', `${trips.reduce((n, o) => n + personOf(o.id).km, 0).toFixed(1)} km`]].map(([k, v]) => <div key={k}><p className="text-sm text-ex-muted">{k}</p><p className="whitespace-nowrap text-xl font-bold tabular-nums">{v}</p></div>)}</div>
                <p className="mt-3 flex justify-between text-sm"><span>Today’s goal</span><span>{trips.length} of {GOAL} trips</span></p>
                <span className="mt-1.5 block h-2 rounded bg-ex-surface-2" aria-hidden="true"><span className="block h-2 rounded bg-ex-accent transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${Math.min(100, (trips.length / GOAL) * 100)}%` }} /></span>
            </div>
            <div aria-live="polite">
                <h4 className="mt-5 text-xl font-bold">{!online ? 'You are offline' : ready.length ? 'Ready to pick up' : 'No pickups now'}</h4>
                {!online ? <p className="mt-1 text-ex-muted">Go online to see pickups.</p> : null}
                {online ? <ul className="mt-3 space-y-3">{ready.map((o) => { const who = personOf(o.id); return (
                    <li key={o.id} className="rounded-2xl border-2 border-ex-accent p-3.5">
                        <p className="flex justify-between"><b>Order {o.id}</b><span className="text-ex-muted">{ago(now, o.times.ready)}</span></p>
                        <div className="relative mt-2 space-y-2 pl-7"><span aria-hidden="true" className="absolute bottom-3 left-[0.55rem] top-3 border-l-2 border-dotted border-ex-line" /><p><Store className="absolute left-0 h-5 w-5 text-ex-muted" aria-hidden="true" /><b className="font-semibold">{shop.name}</b></p><p><MapPin className="absolute left-0 h-5 w-5 text-ex-accent-text" aria-hidden="true" /><b className="font-semibold">{who.name}, {who.place}</b></p></div>
                        <p className="mt-2.5 flex justify-between border-t border-ex-line pt-2.5"><span>{who.km} km, {itemCount(o)} items</span><Money order={o} /></p>
                        <Big className="mt-3 w-full" onClick={() => actions.pick(o.id)}>Pick up, earn {inr(FEE)}</Big>
                    </li>
                ); })}</ul> : null}
            </div>
            {online && packing.length ? <><h4 className="mt-5 font-bold">Coming next</h4><ul>{packing.map((o) => <li key={o.id} className="flex justify-between gap-3 border-b border-ex-line py-3"><span><b className="font-semibold">Order {o.id}</b>, {personOf(o.id).place}</span><span className="text-ex-muted">Being packed</span></li>)}</ul></> : null}
        </div>
    );
};

const Earnings = ({ trips, cash }) => {
    const days = [...WEEK, ['Today', trips.length]];
    const max = Math.max(...days.map((d) => d[1]));
    return (
        <div className="p-4">
            <p className="text-ex-muted">This week</p><p className="ex-display text-5xl font-bold tabular-nums">{inr(days.reduce((n, d) => n + d[1], 0) * FEE)}</p>
            <ul className="mt-5 flex h-36 items-end gap-2">{days.map(([day, n]) => <li key={day} className="flex h-full flex-1 flex-col justify-end text-center text-xs"><span className="font-semibold">{n}</span><span className="mt-1 block rounded-t" style={{ height: `${(n / max) * 75}%`, background: day === 'Today' ? 'var(--ex-accent)' : '#b9c3cc' }} /><span className="mt-1 text-ex-muted">{day}</span></li>)}</ul>
            <p className="mt-1 text-sm text-ex-muted">Trips for each day, {inr(FEE)} a trip</p>
            <div className="ms-dark mt-5 rounded-2xl p-4"><p className="text-ex-muted">Cash to hand over</p><p className="text-3xl font-bold tabular-nums">{inr(cash)}</p><Big className="mt-3 w-full" disabled={!cash} onClick={() => actions.handOver(cash)}>{cash ? 'Hand over at the counter' : 'All handed over'}</Big></div>
        </div>
    );
};

const Trips = ({ trips, now }) => (
    <div className="p-4"><h4 className="text-xl font-bold">Finished today</h4>
        <ul className="mt-2">{[...trips].reverse().map((o) => { const who = personOf(o.id); return <li key={o.id} className="border-b border-ex-line py-3"><p className="flex justify-between"><b>{who.name}</b><b className="tabular-nums">{inr(o.total)}</b></p><p className="flex justify-between text-ex-muted"><span>{who.place}, {who.km} km</span><span>{o.pay}</span></p><p className="mt-1 flex justify-between"><span className="text-ex-muted">{ago(now, o.times.done)}</span>{o.stars ? <span className="flex items-center gap-1 font-semibold">{o.stars}<Star className="h-4 w-4 text-ex-accent" fill="currentColor" aria-hidden="true" /><span className="sr-only">stars</span></span> : null}</p></li>; })}</ul>
    </div>
);

/** The delivery partner's phone: jobs, the ride, earnings, cash and past trips. */
const PartnerApp = ({ start = 'jobs' }) => {
    const live = useLive();
    const now = useNow();
    const [tab, setTab] = useState(start);
    const [online, setOnline] = useState(true);
    const riding = live.orders.find((o) => o.status === 'onway');
    const trips = live.orders.filter((o) => o.status === 'done' && o.kind !== 'counter');
    const cash = trips.filter((o) => o.pay === 'Cash').reduce((n, o) => n + o.total, 0) - live.handed;
    return (
        <div className="flex h-full flex-col">
            <div className="ms-dark flex shrink-0 items-center gap-3 px-4 py-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-ex-accent font-bold text-ex-on-accent" aria-hidden="true">R</span><p className="flex-1 leading-tight"><b className="block text-lg">Rahul</b><span className="text-sm text-ex-muted">Delivery partner</span></p>
                <button type="button" role="switch" aria-checked={online} onClick={() => setOnline(!online)} className={`min-h-11 rounded-full px-4 font-semibold ${online ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{online ? 'Online' : 'Offline'}</button></div>
            <div className="min-h-0 flex-1 overflow-y-auto">
                {tab !== 'jobs' && riding ? <button type="button" onClick={() => setTab('jobs')} className="flex min-h-12 w-full items-center justify-between bg-ex-accent-dim px-4 font-semibold text-ex-accent-text">Order {riding.id} is on the way<ChevronRight className="h-5 w-5" aria-hidden="true" /></button> : null}
                {tab === 'jobs' ? (riding ? <Riding key={riding.id} order={riding} /> : <Jobs live={live} now={now} online={online} trips={trips} />) : tab === 'money' ? <Earnings trips={trips} cash={cash} /> : <Trips trips={trips} now={now} />}
            </div>
            <Tabs label="Delivery partner screens" at={tab} go={setTab} tabs={[['jobs', 'Jobs', Bike], ['money', 'Earnings', IndianRupee], ['trips', 'Trips', ListChecks]]} />
        </div>
    );
};

export default PartnerApp;
