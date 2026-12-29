import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { day, money, PERIODS, report, saveFile, TABLES, toCsv } from './books';

const Bars = ({ data }) => {
    const [at, setAt] = useState(null);
    const top = Math.max(...data.map((d) => d.sales), 1);
    const shown = data[at] || data[data.length - 1];
    return (
        <figure>
            <figcaption className="flex justify-between gap-4"><span className="text-ex-muted">Sales each day</span><b aria-live="polite">{day(shown.at)}: {money(shown.sales)}</b></figcaption>
            <div className="mt-3 flex h-40 items-stretch gap-[2px] border-b border-ex-line" onMouseLeave={() => setAt(null)}>
                {data.map((d, i) => <button key={d.at} type="button" onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => setAt(i)} aria-label={`${day(d.at)}, ${money(d.sales)}, ${d.bills} bills`} className="flex min-w-0 flex-1 items-end justify-center"><span className="block w-full max-w-10 rounded-t" style={{ height: `${Math.max(d.sales ? 3 : 0, (d.sales / top) * 100)}%`, background: d === shown ? 'var(--ex-accent)' : '#a9b4d0' }} /></button>)}
            </div>
            <p className="mt-1 flex justify-between text-ex-muted" aria-hidden="true"><span>{day(data[0].at)}</span><span>Today</span></p>
        </figure>
    );
};

const Reports = ({ bills, expenses, now }) => {
    const [days, setDays] = useState('7');
    const [kind, setKind] = useState('Sales');
    const r = report(bills, expenses, Number(days), now);
    const table = TABLES[kind](r);
    const cell = (v, i) => (typeof v !== 'number' ? v : (i === 1 && kind !== 'GST') ? v.toLocaleString('en-IN') : money(v));
    const button = (on) => `min-h-11 whitespace-nowrap rounded-lg px-4 font-semibold ${on ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2'}`;
    return (
        <div>
            <div role="group" aria-label="Period" className="flex gap-1.5">{PERIODS.map(([id, name]) => <button key={id} type="button" aria-pressed={id === days} onClick={() => setDays(id)} className={button(id === days)}>{name}</button>)}</div>
            <div className="mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-[1fr_1.3fr]">
                <div>
                    <p className="text-ex-muted">Sales</p><p className="ex-display text-5xl font-bold tabular-nums">{money(r.sales)}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6">{[['Received', r.collected], ['Still to come', r.due], ['Expenses', r.spend], ['After expenses', r.left], ['GST inside', r.tax], ['Returned', r.returns]].map(([k, v]) => <div key={k} className="border-t border-ex-line py-2"><dt className="text-ex-muted">{k}</dt><dd className="text-xl font-bold tabular-nums">{v < 0 ? `−${money(-v)}` : money(v)}</dd></div>)}</dl>
                </div>
                {r.byDay.length > 1 ? <Bars key={days} data={r.byDay} /> : <div><p className="text-ex-muted">Received today by</p><ul className="mt-3 space-y-4">{r.methods.map((m) => <li key={m.name}><p className="flex justify-between"><span>{m.name}</span><b className="tabular-nums">{money(m.amount)}</b></p><span aria-hidden="true" className="mt-1 block h-2.5 rounded bg-ex-surface-2"><span className="block h-2.5 rounded bg-ex-accent" style={{ width: `${r.collected ? (m.amount / r.collected) * 100 : 0}%` }} /></span></li>)}</ul></div>}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-ex-line pt-5">
                <div role="group" aria-label="Report" className="flex max-w-full gap-1.5 overflow-x-auto">{Object.keys(TABLES).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={button(k === kind)}>{k}</button>)}</div>
                <button type="button" onClick={() => saveFile(`${kind.toLowerCase()}-report.csv`, toCsv(table))} className="flex min-h-11 items-center gap-2 rounded-lg bg-ex-accent px-4 font-bold text-ex-on-accent sm:ml-auto"><Download className="h-4 w-4" aria-hidden="true" />Download for Excel</button>
            </div>
            <div className="mt-4 max-h-80 overflow-auto" tabIndex={0} role="region" aria-label={`${kind} report`}>
                <table className="!table w-full text-left">
                    <thead className="sticky top-0 bg-ex-bg"><tr className="border-b-2 border-ex-ink">{table.head.map((h, i) => <th key={h} scope="col" className={`py-2 pr-3 ${i ? 'text-right' : ''}`}>{h}</th>)}</tr></thead>
                    <tbody>{table.rows.map((row) => <tr key={row[0]} className="border-b border-ex-line">{row.map((v, i) => <td key={table.head[i]} className={`py-2 pr-3 ${i ? 'text-right tabular-nums' : ''}`}>{cell(v, i)}</td>)}</tr>)}</tbody>
                    <tfoot><tr className="font-bold">{table.foot.map((v, i) => <td key={table.head[i]} className={`py-2.5 pr-3 ${i ? 'text-right tabular-nums' : ''}`}>{cell(v, i)}</td>)}</tr></tfoot>
                </table>
                {kind === 'Dues' ? <p className="py-2 text-ex-muted">Dues include every open bill, whatever the period.</p> : null}
            </div>
        </div>
    );
};

export default Reports;
