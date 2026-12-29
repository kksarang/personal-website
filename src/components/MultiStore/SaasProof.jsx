import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { M } from '../../data/multistore';
import { inr, planFor } from '../../data/multistorePricing';
import { perDay } from '../../data/multistoreSaas';
import { Btn } from '../KkSystems/kit';

const stamp = () => Date.now();
const ORDER = [['Tea', 15], ['Egg puffs', 20], ['Banana chips', 60], ['Water 1 L', 20]];
const TOTAL = ORDER.reduce((n, [, price]) => n + price, 0);
const seconds = (ms) => (ms / 1000).toFixed(1);

/** The yearly price as a cost for each day and each branch. */
const DayPrice = () => {
    const [shops, setShops] = useState(3);
    const plan = planFor(shops);
    const day = perDay(plan);
    return (
        <div className="ms-dark flex flex-col rounded-[1.25rem] p-6 sm:p-9">
            <h3 className="text-2xl font-bold">What it costs a day</h3>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3" aria-live="polite"><b className="ex-display text-7xl leading-none tabular-nums text-ex-accent-text sm:text-8xl">{inr(day)}</b><span className="text-xl">a day for {shops === 1 ? 'one branch' : `all ${shops} branches`}</span></p>
            <label htmlFor="day-shops" className="mt-9 flex justify-between text-lg">Branches<b className="tabular-nums">{shops}</b></label>
            <input id="day-shops" type="range" min="1" max="25" value={shops} onChange={(e) => setShops(Number(e.target.value))} className="mt-1 h-11 w-full" style={{ accentColor: 'var(--ex-accent)' }} />
            <dl className="mt-4 text-lg">
                {[['For each branch', `${inr(Math.ceil(plan.year / 365 / shops))} a day`], [`${plan.name} plan, yearly`, `${inr(plan.year)} a year`], ['Or monthly', `${inr(plan.month)} a month`]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-ex-line py-3"><dt className="text-ex-muted">{k}</dt><dd className="text-right font-bold tabular-nums">{v}</dd></div>)}
            </dl>
            <p className="mt-2 text-ex-muted">Before tax. Setup is included in the yearly price and paid once with monthly.</p>
            <div className="mt-auto pt-6"><Btn to={`${M}/order?plan=${plan.id}&pay=year`} arrow>Start with {plan.name}</Btn></div>
        </div>
    );
};

/** The visitor's own time from the first tap to the payment. Nothing is assumed. */
const SpeedTest = () => {
    const [picked, setPicked] = useState([]);
    const [run, setRun] = useState({ from: 0, to: 0 });
    const [now, setNow] = useState(0);
    const running = run.from > 0 && !run.to;
    useEffect(() => {
        if (!running) return undefined;
        const t = setInterval(() => setNow(stamp()), 100);
        return () => clearInterval(t);
    }, [running]);
    const add = (name) => {
        if (!run.from) { const at = stamp(); setRun({ from: at, to: 0 }); setNow(at); }
        setPicked((p) => (p.includes(name) ? p : [...p, name]));
    };
    const all = picked.length === ORDER.length;
    const time = run.from ? Math.max(0, (run.to || now) - run.from) : 0;
    return (
        <div className="ms-light flex flex-col rounded-[1.25rem] border border-ex-line p-6 sm:p-9" style={{ background: '#fff' }}>
            <h3 className="text-2xl font-bold">How fast can you make a bill?</h3>
            <p className="mt-2 text-lg text-ex-muted">Tap the four items, then take the payment. The clock starts on your first tap.</p>
            <p className="ex-display mt-6 text-7xl font-bold leading-none tabular-nums sm:text-8xl" role="timer">{seconds(time)}<span className="ml-2 text-2xl">seconds</span></p>
            <ul className="mt-8 grid grid-cols-2 gap-2">
                {ORDER.map(([name, price]) => { const on = picked.includes(name); return <li key={name}><button type="button" aria-pressed={on} disabled={run.to > 0} onClick={() => add(name)} className={`flex min-h-20 w-full flex-col justify-between rounded-xl border-2 p-3 text-left ${on ? 'border-ex-accent' : 'border-transparent bg-ex-surface hover:border-ex-line'}`}><b className="font-semibold">{name}</b><span className="tabular-nums text-ex-muted">{inr(price)}</span></button></li>; })}
            </ul>
            <div className="mt-auto pt-5">
                {run.to ? (
                    <div className="flex flex-wrap items-center justify-between gap-3"><p role="status" className="text-xl font-bold">{inr(TOTAL)} paid in {seconds(time)} seconds</p><button type="button" onClick={() => { setPicked([]); setRun({ from: 0, to: 0 }); }} className="flex min-h-12 items-center gap-2 rounded-lg bg-ex-surface-2 px-4 font-semibold"><RotateCcw className="h-4 w-4" aria-hidden="true" />Try again</button></div>
                ) : <button type="button" disabled={!all} onClick={() => setRun((r) => ({ ...r, to: stamp() }))} className="min-h-14 w-full rounded-lg bg-ex-accent text-lg font-bold text-ex-on-accent disabled:cursor-not-allowed disabled:opacity-40">{all ? `Take ${inr(TOTAL)} by UPI` : `${ORDER.length - picked.length} more to add`}</button>}
            </div>
        </div>
    );
};

/** Two claims the visitor can check: the price and the speed. */
const SaasProof = () => <div className="grid gap-4 lg:grid-cols-2"><DayPrice /><SpeedTest /></div>;

export default SaasProof;
