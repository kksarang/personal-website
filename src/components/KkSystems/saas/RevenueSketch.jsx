import React, { useState } from 'react';

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const FIELDS = [['customers', 'Paying customers', 10, 500, 10, String], ['price', 'Price each month', 500, 10000, 500, inr], ['churn', 'Customers who leave each month', 0, 15, 1, (v) => `${v}%`]];

/** Simple arithmetic on the visitor's own numbers; no forecast is implied. */
const RevenueSketch = () => {
    const [v, setV] = useState({ customers: 100, price: 1500, churn: 5 });
    const lost = Math.round((v.customers * v.churn) / 100);
    return (
        <div className="grid gap-10 rounded-2xl bg-ex-surface p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
            <div>
                <h3 className="text-2xl font-bold sm:text-3xl">Try your own numbers</h3>
                {FIELDS.map(([key, label, min, max, step, format]) => (
                    <div key={key} className="mt-6">
                        <label htmlFor={`saas-${key}`} className="flex justify-between gap-4 font-semibold"><span>{label}</span><span className="tabular-nums">{format(v[key])}</span></label>
                        <input id={`saas-${key}`} type="range" min={min} max={max} step={step} value={v[key]} onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })} className="mt-1 h-11 w-full" style={{ accentColor: 'var(--ex-accent)' }} />
                    </div>
                ))}
            </div>
            <div className="self-center" aria-live="polite">
                <p className="text-lg text-ex-muted">Subscription income</p>
                <p className="ex-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none">{inr(v.customers * v.price)}</p>
                <p className="mt-1 text-lg text-ex-muted">a month, before costs and tax</p>
                <p className="mt-6 text-lg leading-relaxed">{lost ? <>About <b>{lost} {lost === 1 ? 'customer leaves' : 'customers leave'}</b> each month, so you need {lost} new {lost === 1 ? 'one' : 'ones'} just to stay level. This is why support and easy setup matter as much as new features.</> : 'Nobody leaves at 0%. Real products always lose some customers, so plan for it.'}</p>
            </div>
        </div>
    );
};

export default RevenueSketch;
