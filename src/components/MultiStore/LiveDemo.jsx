import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Pause, Play, RotateCcw } from 'lucide-react';
import { M } from '../../data/multistore';
import CounterApp from './live/CounterApp';
import CustomerApp from './live/CustomerApp';
import ManagerView from './live/ManagerView';
import PartnerApp from './live/PartnerApp';
import { actions, SHOPS, useLive } from './live/store';

const APPS = [
    { id: 'customer', name: 'Customer app', on: 'Phone', App: CustomerApp, waits: [] },
    { id: 'counter', name: 'POS counter', on: 'Tablet, web or Windows', App: CounterApp, waits: ['new', 'preparing'] },
    { id: 'partner', name: 'Delivery partner app', on: 'Phone', App: PartnerApp, waits: ['ready', 'onway'] },
    { id: 'manager', name: 'Manager', on: 'Phone or web', App: ManagerView, waits: [] },
];
const NEXT = { new: 'accept', preparing: 'ready', ready: 'pick', onway: 'deliver' };

/** Plays the next step by itself: order, accept, ready, pick up, deliver. */
const useAutoplay = (on, stop) => {
    const live = useLive();
    useEffect(() => {
        if (!on) return undefined;
        const order = [...live.orders].reverse().find((o) => !o.sample && NEXT[o.status]);
        const id = setTimeout(() => {
            if (order) {
                actions[NEXT[order.status]](order.id);
                if (order.status === 'onway') stop();
            } else {
                const items = SHOPS.find((s) => s.id === live.shop).items.filter((i) => !live.soldOut.includes(i.name)).slice(0, 2);
                actions.order('app', items.map((i, n) => ({ name: i.name, price: i.price, qty: 2 - n })), 'Cash');
            }
        }, order?.status === 'onway' ? 7000 : 2400);
        return () => clearTimeout(id);
    }, [on, live, stop]);
};

const LiveDemo = () => {
    const live = useLive();
    const [params] = useSearchParams();
    const only = APPS.find((a) => a.id === params.get('app'));
    const [tab, setTab] = useState('customer');
    const [auto, setAuto] = useState(false);
    const [stop] = useState(() => () => setAuto(false));
    useAutoplay(auto, stop);
    const count = (a) => live.orders.filter((o) => a.waits.includes(o.status)).length;

    return (
        <div className="ms-light rounded-2xl p-3 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-2">
                <div role="group" aria-label="Business" className="flex gap-1.5">{SHOPS.map((s) => <button key={s.id} type="button" aria-pressed={s.id === live.shop} onClick={() => { setAuto(false); actions.reset(s.id); }} className={`min-h-11 rounded-lg px-3 font-semibold sm:px-4 ${s.id === live.shop ? 'bg-ex-ink text-ex-bg' : 'hover:bg-white/50'}`}>{s.name}</button>)}</div>
                <div className="flex gap-2 sm:ml-auto">
                    <button type="button" onClick={() => setAuto(!auto)} className="flex min-h-11 items-center gap-2 rounded-lg bg-ex-accent px-4 font-bold text-ex-on-accent">{auto ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{auto ? 'Stop' : 'Play one order'}</button>
                    <button type="button" onClick={() => { setAuto(false); actions.reset(); }} className="flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold hover:bg-white/50"><RotateCcw className="h-4 w-4" aria-hidden="true" />Start over</button>
                </div>
            </div>

            {!only ? (
                <div role="group" aria-label="App" className="mt-4 grid grid-cols-2 gap-1.5 lg:hidden">{APPS.map((a) => <button key={a.id} type="button" aria-pressed={a.id === tab} onClick={() => setTab(a.id)} className={`flex min-h-12 items-center justify-center gap-2 rounded-lg px-2 font-semibold leading-tight ${a.id === tab ? 'bg-ex-ink text-ex-bg' : 'bg-white/60'}`}>{a.name}{count(a) ? <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ex-accent px-1.5 text-sm text-ex-on-accent">{count(a)}</span> : null}</button>)}</div>
            ) : null}

            <div className={`mt-5 grid gap-x-6 gap-y-8 ${only ? '' : 'lg:grid-cols-[20rem_1fr]'}`}>
                {APPS.filter((a) => !only || a === only).map((a) => {
                    const phone = a.on === 'Phone';
                    return (
                        <section key={a.id} aria-label={a.name} className={`min-w-0 ${!only && a.id !== tab ? 'max-lg:hidden' : ''} ${only && phone ? 'mx-auto w-full max-w-sm' : ''}`}>
                            <div className="flex min-h-11 items-center justify-between gap-3"><h3 className="text-lg font-bold">{a.name}<span className="ml-2 font-normal text-ex-muted">{a.on}</span></h3>{only ? null : <a href={`${M}/demo?app=${a.id}`} target="_blank" rel="noreferrer" aria-label={`Open ${a.name} in a new window`} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-white/50"><ExternalLink className="h-5 w-5" aria-hidden="true" /></a>}</div>
                            <div className={`h-[42rem] overflow-hidden border-[7px] bg-ex-bg shadow-[0_24px_50px_-22px_rgba(20,32,43,0.55)] ${phone ? 'rounded-[1.75rem]' : 'rounded-2xl'}`} style={{ borderColor: '#0b1015' }}><a.App key={live.shop} /></div>
                        </section>
                    );
                })}
            </div>
            <p className="mt-5 max-w-3xl">Open an app in a new window and put the windows side by side. They stay in step. Orders are samples and stay in this browser.</p>
        </div>
    );
};

export default LiveDemo;
