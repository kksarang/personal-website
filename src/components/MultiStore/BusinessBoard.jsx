import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { boards } from '../../data/multistoreBoards';

const DAYS = 7;
const show = (unit, n) => (unit === '%' ? `${n}%` : `${unit}${n.toLocaleString('en-IN')}`);
const day = (i) => (i === DAYS - 1 ? 'Today' : new Date(Date.now() - (DAYS - 1 - i) * 864e5).toLocaleDateString('en-IN', { weekday: 'short' }));
const card = 'rounded-xl bg-ex-bg p-4 sm:p-5';

/** Seven bars, today in the accent colour. Point at a bar, or tab to it, to read that day. */
const Trend = ({ board }) => {
    const [at, setAt] = useState(DAYS - 1);
    const max = Math.max(...board.trend);
    return (
        <div className={`${card} flex flex-col sm:col-span-2 lg:col-span-6 lg:row-span-2`}>
            <p className="text-ex-muted">{board.trendName}, {day(at) === 'Today' ? 'today' : day(at)}</p>
            <p className="ex-display text-[2.75rem] font-bold leading-tight sm:text-6xl">{show(board.unit, board.trend[at])}</p>
            <div className="mt-5 flex min-h-[9rem] flex-1 gap-0.5 border-b border-ex-line" onMouseLeave={() => setAt(DAYS - 1)}>
                {board.trend.map((n, i) => (
                    <button key={i} type="button" onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => setAt(i)} aria-label={`${day(i)}: ${show(board.unit, n)}`} className="flex h-full flex-1 items-end justify-center rounded-t">
                        <span className="w-6 rounded-t transition-[height] duration-500 motion-reduce:transition-none sm:w-10" style={{ height: `${(n / max) * 100}%`, background: i === at ? 'var(--ex-accent)' : '#b9c3cc' }} />
                    </button>
                ))}
            </div>
            <div className="mt-2 flex gap-0.5 text-center text-sm text-ex-muted" aria-hidden="true">{board.trend.map((_, i) => <span key={i} className={`flex-1 ${i === at ? 'font-bold text-ex-ink' : ''}`}>{day(i)}</span>)}</div>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-ex-line pt-4">{board.side.map(([k, v]) => <div key={k}><dt className="text-ex-muted">{k}</dt><dd className="text-2xl font-bold">{v}</dd></div>)}</dl>
        </div>
    );
};

const Goal = ({ goal: [name, now, target] }) => {
    const share = now / target;
    return (
        <div className={`${card} flex items-center gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between`}>
            <svg viewBox="0 0 80 80" className="h-20 w-20 shrink-0 lg:h-24 lg:w-24" role="img" aria-label={`${Math.round(share * 100)} percent`}>
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--ex-accent-dim)" strokeWidth="9" />
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--ex-accent)" strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${share * 100} 100`} transform="rotate(-90 40 40)" className="transition-[stroke-dasharray] duration-500 motion-reduce:transition-none" />
                <text x="40" y="46" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--ex-ink)">{Math.round(share * 100)}%</text>
            </svg>
            <div><p className="font-bold leading-snug">{name}</p><p className="text-ex-muted">{now.toLocaleString('en-IN')} of {target.toLocaleString('en-IN')}</p></div>
        </div>
    );
};

const Bars = ({ title, rows, max, low = false, className }) => (
    <div className={`${card} ${className}`}>
        <h3 className="text-lg font-bold">{title}</h3>
        <ul className="mt-3 space-y-3">{rows.map(([name, n, full]) => (
            <li key={name}>
                <p className="flex justify-between gap-3"><span>{name}</span><span className="font-bold tabular-nums">{low ? `${n} left` : n}</span></p>
                <span className="mt-1 block h-2 rounded bg-ex-surface-2" aria-hidden="true"><span className="block h-2 rounded bg-ex-accent transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(n / (full || max)) * 100}%` }} /></span>
            </li>
        ))}</ul>
    </div>
);

/** A sample manager screen that changes with the kind of business. */
const BusinessBoard = () => {
    const [board, setBoard] = useState(boards[0]);
    const [answered, setAnswered] = useState(false);
    const [who, text, reply] = board.ask;
    const feed = answered ? [['You', reply], ...board.feed] : board.feed;

    return (
        <div className="ms-light rounded-2xl p-3 sm:p-6 lg:p-8">
            <div role="group" aria-label="Kind of business" className="-mx-3 flex gap-1.5 overflow-x-auto px-3 pb-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-6">
                {boards.map((b) => <button key={b.id} type="button" aria-pressed={b === board} onClick={() => { setBoard(b); setAnswered(false); }} className={`min-h-11 shrink-0 rounded-lg px-4 font-semibold ${b === board ? 'bg-ex-ink text-ex-bg' : 'hover:bg-white/50'}`}>{b.name}</button>)}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
                <Trend key={board.id} board={board} />
                <div className={`${card} flex flex-col lg:col-span-3`}>
                    <p className="text-ex-muted">{who} asks</p>
                    <p className="mt-1 text-lg font-bold leading-snug">{text}</p>
                    <div className="mt-auto pt-4">
                        {answered
                            ? <p role="status" className="flex min-h-11 items-center gap-2 font-semibold text-ex-accent-text"><Check className="h-5 w-5 shrink-0" aria-hidden="true" />Approved<button type="button" onClick={() => setAnswered(false)} className="ml-auto min-h-11 px-2 font-normal text-ex-muted underline">Undo</button></p>
                            : <button type="button" onClick={() => setAnswered(true)} className="min-h-11 w-full rounded-lg bg-ex-accent px-5 font-bold text-ex-on-accent">Approve</button>}
                    </div>
                </div>
                <Goal goal={board.goal} />
                <Bars title={board.topName} rows={board.top} max={Math.max(...board.top.map(([, n]) => n))} className="lg:col-span-3" />
                <div className="grid gap-3 lg:col-span-3">
                    <Bars title={board.lowName} rows={board.low} low className="" />
                </div>
                <div className={`${card} sm:col-span-2 lg:col-span-12`}>
                    <h3 className="text-lg font-bold">From the team</h3>
                    <ul className={`mt-2 grid gap-x-8 ${feed.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>{feed.map(([name, line]) => <li key={name + line} className="border-t border-ex-line py-2.5"><span className="text-ex-muted">{name}: </span><span className={name === 'You' ? 'font-bold text-ex-accent-text' : 'font-medium'}>{line}</span></li>)}</ul>
                </div>
            </div>
            <p className="mt-4">Sample numbers. We set these widgets up for your business.</p>
        </div>
    );
};

export default BusinessBoard;
