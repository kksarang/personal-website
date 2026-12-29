import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { linen, rupees } from '../../../data/cleanso';

/** A hotel linen run: count what comes back, and see what is short before the hotel does. */
const LinenCount = () => {
    const [back, setBack] = useState(() => linen.map((l) => l[2]));
    const sent = linen.reduce((n, l) => n + l[1], 0);
    const home = back.reduce((a, b) => a + b, 0);
    const change = (i, by) => setBack((b) => b.map((n, j) => (j === i ? Math.min(linen[i][1], Math.max(0, n + by)) : n)));
    return (
        <div className="ms-light overflow-hidden rounded-[1.5rem] border border-ex-line" style={{ background: '#fff' }}>
            <div className="ms-dark flex flex-wrap items-baseline justify-between gap-3 px-5 py-4 sm:px-8"><h3 className="text-xl font-bold">Hotel Bay, today’s linen</h3><p aria-live="polite" className="font-semibold text-ex-accent-text">{sent === home ? 'Everything is back' : `${sent - home} short`}</p></div>
            <ul className="px-5 sm:px-8">{linen.map(([name, out], i) => (
                <li key={name} className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-ex-line py-3.5 text-lg"><b className="min-w-36 flex-1 font-semibold">{name}<span className="block text-base font-normal text-ex-muted">{out} sent</span></b>
                    <span className="flex items-center gap-2"><button type="button" onClick={() => change(i, -1)} aria-label={`One less ${name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button><b className="w-20 text-center tabular-nums">{back[i]} back</b><button type="button" onClick={() => change(i, 1)} aria-label={`One more ${name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2"><Plus className="h-4 w-4" /></button></span>
                    <span className={`w-20 text-right ${out - back[i] ? 'font-bold text-ex-accent-text' : 'text-ex-muted'}`}>{out - back[i] ? `${out - back[i]} short` : 'Complete'}</span></li>
            ))}</ul>
            <p className="flex items-baseline justify-between gap-4 px-5 py-5 text-lg sm:px-8">Added to the monthly invoice<b className="ex-display text-3xl tabular-nums">{rupees(linen.reduce((n, l) => n + l[1] * l[3], 0))}</b></p>
        </div>
    );
};

export default LinenCount;
