import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const SHOPS = ['Shop 1', 'Shop 2', 'Shop 3'];
const START = [['Milk, 500 ml', [24, 36, 18]], ['Banana chips', [12, 20, 10]], ['Bath soap', [10, 8, 15]]];

/** Change what the shops order and watch the total to prepare. */
const TotalsDemo = () => {
    const [rows, setRows] = useState(START);
    const change = (r, s, by) => setRows((now) => now.map(([name, list], i) => (i === r ? [name, list.map((n, j) => (j === s ? Math.min(999, Math.max(0, n + by)) : n))] : [name, list])));
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    return (
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:gap-10">
            <div className="grid gap-4 md:grid-cols-3">
                {SHOPS.map((shop, s) => (
                    <div key={shop} className="rounded-2xl border border-ex-line bg-ex-bg p-5">
                        <h3 className="text-xl font-bold">{shop}</h3>
                        <ul className="mt-3">
                            {rows.map(([name, list], r) => (
                                <li key={name} className="flex items-center justify-between gap-2 border-t border-ex-line py-3 md:block">
                                    <span>{name}</span>
                                    <span className="flex items-center gap-1 md:mt-2 md:justify-between">
                                        <button type="button" onClick={() => change(r, s, -1)} aria-label={`${shop}: one less ${name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2"><Minus className="h-4 w-4" /></button>
                                        <b className="w-10 text-center text-lg tabular-nums">{list[s]}</b>
                                        <button type="button" onClick={() => change(r, s, 1)} aria-label={`${shop}: one more ${name}`} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2"><Plus className="h-4 w-4" /></button>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="ms-dark rounded-2xl border border-ex-line p-6" aria-live="polite">
                <h3 className="text-xl font-bold">Total to prepare</h3>
                <dl className="mt-3">
                    {rows.map(([name, list]) => (
                        <div key={name} className="border-t border-ex-line py-3.5">
                            <div className="flex items-baseline justify-between gap-4"><dt className="text-lg">{name}</dt><dd className="ex-display text-4xl font-bold tabular-nums text-ex-accent-text">{sum(list)}</dd></div>
                            <p className="text-ex-muted">{list.map((n, i) => `${SHOPS[i]}: ${n}`).join(' · ')}</p>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
};

export default TotalsDemo;
