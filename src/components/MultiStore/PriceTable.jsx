import React, { useState } from 'react';
import { M } from '../../data/multistore';
import { billings, cms, inr, planFor, plans, quote, SETUP_MONTHLY } from '../../data/multistorePricing';
import { Btn } from '../KkSystems/kit';
import { Choice } from './parts';

const orderLink = (planId, billing, withCms) => `${M}/order?plan=${planId}&pay=${billing}${withCms ? '&cms=1' : ''}`;

/** Three plans with a monthly, yearly and one-time switch. `calculator` adds the shop slider. */
const PriceTable = ({ calculator = false }) => {
    const [billing, setBilling] = useState('year');
    const [shops, setShops] = useState(4);
    const [withCms, setWithCms] = useState(false);
    const way = billings.find((b) => b.id === billing);
    const fit = planFor(shops);
    const sum = fit ? quote({ planId: fit.id, billing, withCms }) : null;

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <div role="group" aria-label="How you pay" className="grid grid-cols-3 gap-1 rounded-xl border border-ex-line bg-ex-bg p-1 sm:inline-grid">
                    {billings.map((b) => <Choice key={b.id} on={b.id === billing} onClick={() => setBilling(b.id)}>{b.label}</Choice>)}
                </div>
                <p className="text-lg text-ex-muted" aria-live="polite">{way.note}</p>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {plans.map((p) => {
                    const mine = calculator && fit?.id === p.id;
                    return (
                        <article key={p.id} className={`flex flex-col rounded-2xl border-2 p-6 sm:p-8 ${mine ? 'border-ex-accent bg-ex-bg' : 'border-ex-line bg-ex-bg'}`}>
                            <h3 className="text-2xl font-bold">{p.name}</h3>
                            <p className="mt-1 text-lg text-ex-muted">{p.text}</p>
                            <p className="mt-6"><span className="ex-display text-[2.75rem] font-bold leading-none tabular-nums">{inr(p[billing])}</span> <span className="text-ex-muted">{way.unit}</span></p>
                            <p className="mt-2 min-h-[3rem] text-ex-muted">
                                {billing === 'month' ? `Plus ${inr(SETUP_MONTHLY)} for setup, paid once` : null}
                                {billing === 'year' ? `Same as ${inr(Math.round(p.year / 12))} a month. Setup included` : null}
                                {billing === 'once' ? `Care after the first year: ${inr(p.care)} a year, optional` : null}
                            </p>
                            <p className="mt-4 border-t border-ex-line pt-4 text-xl font-bold">Up to {p.shops} branches</p>
                            <Btn to={orderLink(p.id, billing, withCms)} variant={mine || !calculator ? 'primary' : 'ghost'} className="mt-6 w-full">{`Order ${p.name}`}</Btn>
                        </article>
                    );
                })}
            </div>
            <p className="mt-5 text-ex-muted">Taxes are extra where they apply. More than 25 branches? <a className="ex-link" href="https://wa.me/919995254290" target="_blank" rel="noreferrer">Ask for a price</a></p>

            {calculator ? (
                <div className="ms-dark mt-12 grid gap-10 rounded-2xl p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Work out your price</h2>
                        <label htmlFor="shops" className="mt-8 flex items-baseline justify-between gap-4 text-lg font-semibold">Number of branches <span className="ex-display text-4xl text-ex-accent-text">{shops > 25 ? '25+' : shops}</span></label>
                        <input id="shops" type="range" min="1" max="26" value={shops} onChange={(e) => setShops(Number(e.target.value))} className="mt-3 h-11 w-full" style={{ accentColor: 'var(--ex-accent)' }} />
                        <label className="mt-6 flex cursor-pointer items-start gap-4 border-t border-ex-line pt-6">
                            <input type="checkbox" checked={withCms} onChange={(e) => setWithCms(e.target.checked)} className="mt-1 h-6 w-6 shrink-0" style={{ accentColor: 'var(--ex-accent)' }} />
                            <span><b className="block text-lg">Add a website and CMS</b><span className="text-ex-muted">{billing === 'once' ? `${inr(cms.once)} once` : `${inr(cms[billing])} ${way.unit}, and ${inr(cms.setup)} for design and setup`}</span></span>
                        </label>
                    </div>
                    <div aria-live="polite" className="flex flex-col">
                        {sum ? (
                            <>
                                <dl>{sum.lines.map(([label, amount]) => <div key={label} className="flex justify-between gap-6 border-b border-ex-line py-3.5 text-lg"><dt>{label}</dt><dd className="font-semibold tabular-nums">{inr(amount)}</dd></div>)}</dl>
                                <p className="mt-6 text-lg text-ex-muted">{billing === 'once' ? 'You pay once' : 'First payment'}</p>
                                <p className="ex-display text-5xl font-bold tabular-nums">{inr(sum.first)}</p>
                                <p className="mt-2 text-lg text-ex-muted">{sum.next ? `Then ${inr(sum.next)} ${sum.unit}` : 'Hosting is billed to you by the cloud provider'}</p>
                                <Btn to={orderLink(sum.plan.id, billing, withCms)} arrow className="mt-7 self-start">Continue with this</Btn>
                            </>
                        ) : (
                            <><p className="text-2xl font-bold">More than 25 branches</p><p className="mt-2 text-lg text-ex-muted">We plan this with you, because training and data grow with the number of branches.</p><a className="ex-btn ex-btn--primary mt-7 self-start" href="https://wa.me/919995254290" target="_blank" rel="noreferrer">Talk to us on WhatsApp</a></>
                        )}
                    </div>
                </div>
            ) : null}
        </div>
    );
};

export default PriceTable;
