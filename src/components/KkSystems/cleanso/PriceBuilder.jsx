import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { BUNDLE, parts, rupees } from '../../../data/cleanso';
import { Btn } from '../kit';

/** Choose the parts and see the yearly price, for a day and in total. */
const PriceBuilder = () => {
    const [on, setOn] = useState(['store', 'rider', 'customer']);
    const all = on.length === parts.length;
    const full = parts.filter((p) => on.includes(p.id)).reduce((n, p) => n + p.year, 0);
    const price = all ? BUNDLE : full;
    return (
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <div role="group" aria-label="Parts of Cleanso" className="grid gap-3">
                {parts.map((p) => {
                    const has = on.includes(p.id);
                    return (
                        <button key={p.id} type="button" aria-pressed={has} onClick={() => setOn(has ? on.filter((x) => x !== p.id) : [...on, p.id])} className={`flex min-h-28 items-center gap-5 rounded-[1.25rem] border-2 bg-ex-surface p-5 text-left sm:p-7 ${has ? 'border-ex-accent' : 'border-ex-line'}`}>
                            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${has ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{has ? <Check className="h-5 w-5" aria-hidden="true" /> : <Plus className="h-5 w-5" aria-hidden="true" />}</span>
                            <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><span><b className="ex-display block text-2xl">{p.name}</b><span className="text-lg text-ex-muted">{p.text}</span></span><b className="text-xl tabular-nums">{rupees(p.year)}</b></span>
                        </button>
                    );
                })}
            </div>
            <div className="ms-dark flex flex-col rounded-[1.25rem] p-6 sm:p-9" aria-live="polite">
                <p className="text-lg text-ex-muted">{all ? 'Full bundle' : on.length ? 'Your choice' : 'Choose a part to start'}</p>
                <p className="ex-display mt-2 text-6xl font-bold leading-none tabular-nums text-ex-accent-text sm:text-7xl">{rupees(price)}</p>
                <p className="mt-2 text-xl">a year, before tax</p>
                <dl className="mt-8 text-lg">{[['For a day', price ? `About ${rupees(Math.ceil(price / 365))}` : rupees(0)], ['Fee for each order', 'None'], ['Stores', 'More than one'], ...(all ? [['Saved with the bundle', rupees(full - BUNDLE)]] : [])].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-ex-line py-3"><dt className="text-ex-muted">{k}</dt><dd className="text-right font-bold">{v}</dd></div>)}</dl>
                <div className="mt-auto pt-7"><Btn to="/enitexa.ai/contact" arrow className="w-full">Ask for this plan</Btn></div>
            </div>
        </div>
    );
};

export default PriceBuilder;
