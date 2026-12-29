import React, { useState } from 'react';
import { inr, planFor } from '../../data/multistorePricing';

const FIELDS = [
    ['branches', 'Branches', 1, 25, ''],
    ['orders', 'Orders or requests from each, in a day', 1, 40, ''],
    ['before', 'Minutes for each one today, by phone or paper', 1, 20, ' min'],
    ['after', 'Minutes for each one with an app', 1, 10, ' min'],
    ['pay', 'What an hour of work costs you', 50, 400, ''],
];

/** Simple multiplication of the visitor's own numbers. No promised result. */
const TimeSaved = () => {
    const [v, setV] = useState({ branches: 3, orders: 5, before: 6, after: 1, pay: 100 });
    const hours = (minutes) => Math.round((v.branches * v.orders * minutes * 30) / 60);
    const now = hours(v.before);
    const then = hours(v.after);
    const saved = now - then;
    const plan = planFor(v.branches);
    return (
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-2xl border border-ex-line bg-ex-bg p-5 sm:p-8">
                {FIELDS.map(([key, label, min, max, unit]) => (
                    <div key={key} className="border-b border-ex-line py-4 first:pt-0 last:border-0 last:pb-0">
                        <label htmlFor={`ts-${key}`} className="flex items-baseline justify-between gap-4 text-lg">{label}<b className="shrink-0 tabular-nums">{key === 'pay' ? inr(v[key]) : `${v[key]}${unit}`}</b></label>
                        <input id={`ts-${key}`} type="range" min={min} max={max} step={key === 'pay' ? 10 : 1} value={v[key]} onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })} className="mt-1 h-11 w-full" style={{ accentColor: 'var(--ex-accent)' }} />
                    </div>
                ))}
            </div>
            <div className="ms-dark flex flex-col rounded-2xl border border-ex-line p-6 sm:p-10" aria-live="polite">
                <p className="text-lg text-ex-muted">{saved >= 0 ? 'Time you get back each month' : 'Extra time each month'}</p>
                <p className="ex-display text-6xl font-bold sm:text-7xl">{Math.abs(saved).toLocaleString('en-IN')} hours</p>
                <dl className="mt-8 space-y-4">{[['Today', now], ['With an app', then]].map(([name, n], i) => (
                    <div key={name}><dt className="flex justify-between text-lg">{name}<b className="tabular-nums">{n.toLocaleString('en-IN')} hours</b></dt><dd className="mt-1.5 h-3 rounded bg-ex-surface-2" aria-hidden="true"><span className="block h-3 rounded transition-[width] motion-reduce:transition-none" style={{ width: `${(n / Math.max(now, then, 1)) * 100}%`, background: i ? 'var(--ex-accent)' : '#8e9ca8' }} /></dd></div>
                ))}</dl>
                <dl className="mt-auto pt-8 text-lg">
                    <div className="flex justify-between gap-4 border-t border-ex-line py-3"><dt>Worth, at your hourly cost</dt><dd className="font-bold tabular-nums">{inr(Math.max(0, saved) * v.pay)}</dd></div>
                    <div className="flex justify-between gap-4 border-t border-ex-line py-3"><dt>{plan.name} plan</dt><dd className="font-bold tabular-nums">{inr(plan.month)} a month</dd></div>
                </dl>
                <p className="mt-3 text-ex-muted">This only multiplies your own numbers over 30 days. Real savings depend on how you work.</p>
            </div>
        </div>
    );
};

export default TimeSaved;
