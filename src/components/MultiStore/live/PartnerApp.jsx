import React from 'react';
import { inr } from '../../../data/multistorePricing';
import { Bar, Big, Ride } from './pieces';
import { actions, listText, useLive } from './store';

const PartnerApp = () => {
    const { orders } = useLive();
    const riding = orders.find((o) => o.status === 'onway');
    const waiting = orders.filter((o) => o.status === 'ready');
    const done = orders.filter((o) => o.status === 'done' && o.kind !== 'counter');
    const cash = done.filter((o) => o.pay === 'Cash').reduce((n, o) => n + o.total, 0);
    return (
        <div className="flex h-full flex-col">
        <Bar title="Deliveries" />
        <div className="flex flex-1 flex-col overflow-y-auto p-4">
            <dl className="grid grid-cols-2 gap-3 rounded-xl bg-ex-surface p-3.5"><div><dt className="text-ex-muted">Delivered</dt><dd className="text-2xl font-bold">{done.length}</dd></div><div><dt className="text-ex-muted">Cash to hand over</dt><dd className="text-2xl font-bold tabular-nums">{inr(cash)}</dd></div></dl>
            {riding ? (
                <div className="mt-4 flex flex-1 flex-col">
                    <h4 className="text-xl font-bold">Order {riding.id}</h4><p className="mb-3 text-ex-muted">{listText(riding.lines)}</p>
                    <Ride order={riding} />
                    <p className="mt-3">{riding.pay === 'Cash' ? <>Collect <b>{inr(riding.total)}</b> in cash</> : 'Already paid'}</p><p>Customer’s code: <b>{riding.code}</b></p>
                    <div className="mt-auto pt-4"><Big className="w-full" onClick={() => actions.deliver(riding.id)}>Delivered</Big></div>
                </div>
            ) : (
                <div className="mt-4" aria-live="polite">
                    <h4 className="text-xl font-bold">{waiting.length ? 'Ready to pick up' : 'No pickups now'}</h4>
                    {!waiting.length ? <p className="mt-1 text-ex-muted">An order shows here when the counter marks it ready.</p> : null}
                    <ul className="mt-3 space-y-3">{waiting.map((o) => <li key={o.id} className="rounded-xl border-2 border-ex-accent p-3.5"><p className="flex justify-between"><b>Order {o.id}</b><span>2.4 km</span></p><p className="mt-1 text-ex-muted">{listText(o.lines)}</p><Big className="mt-3 w-full" onClick={() => actions.pick(o.id)}>Pick up</Big></li>)}</ul>
                </div>
            )}
        </div>
        </div>
    );
};

export default PartnerApp;
