import React, { useState } from 'react';
import { ArrowLeft, ChartColumn, FilePlus2, ReceiptText, Search, Wallet } from 'lucide-react';
import { counters } from '../../../data/multistorePos';
import Bill from './Bill';
import { day, money, sampleBills, sampleExpenses, stateOf, work } from './books';
import NewBill from './NewBill';
import Reports from './Reports';

const SHOP = counters.find((c) => c.id === 'restaurant');
const TABS = [['bills', 'Bills', ReceiptText], ['new', 'New bill', FilePlus2], ['spend', 'Expenses', Wallet], ['reports', 'Reports', ChartColumn]];
const FILTERS = ['All', 'Paid', 'Due', 'Returned'];

const Bills = ({ bills, at, setAt, update }) => {
    const [filter, setFilter] = useState('All');
    const [query, setQuery] = useState('');
    const words = query.trim().toLowerCase();
    const list = [...bills].reverse().filter((b) => (filter === 'All' || stateOf(b) === filter) && (!words || `${b.no} ${b.customer.name}`.toLowerCase().includes(words)));
    const open = bills.find((b) => b.no === at);
    const due = open ? work(open).due : 0;
    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
            <div className={`min-w-0 ${open ? 'max-lg:hidden' : ''}`}>
                <label className="relative block"><span className="sr-only">Find a bill</span><Search className="absolute left-3.5 top-3.5 h-5 w-5 text-ex-muted" aria-hidden="true" /><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Bill number or customer" className="ex-field !mt-0" style={{ paddingLeft: '2.75rem' }} /></label>
                <div role="group" aria-label="Show" className="mt-3 flex gap-1.5 overflow-x-auto">{FILTERS.map((f) => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className={`min-h-11 rounded-lg px-3.5 font-semibold ${f === filter ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2'}`}>{f}</button>)}</div>
                <ul className="mt-3 max-h-[30rem] overflow-y-auto" aria-label="Bills">{list.map((b) => { const s = stateOf(b); return <li key={b.no}><button type="button" aria-pressed={b.no === at} onClick={() => setAt(b.no)} className={`grid w-full grid-cols-[1fr_auto] gap-x-3 border-b border-ex-line px-3 py-2.5 text-left ${b.no === at ? 'bg-ex-accent-dim' : 'hover:bg-ex-surface'}`}><b>{b.customer.name}</b><b className="text-right tabular-nums">{money(work(b).total)}</b><span className="text-ex-muted">{b.no}, {day(b.at)}</span><span className={`text-right ${s === 'Due' ? 'font-semibold text-ex-accent-text' : 'text-ex-muted'}`}>{s}</span></button></li>; })}</ul>
                {!list.length ? <p className="py-6 text-ex-muted">No bill matches this.</p> : null}
            </div>
            <div className={open ? '' : 'max-lg:hidden'}>
                {open ? (
                    <>
                        <button type="button" onClick={() => setAt(null)} className="mb-3 flex min-h-11 items-center gap-2 font-semibold lg:hidden"><ArrowLeft className="h-5 w-5" aria-hidden="true" />All bills</button>
                        <Bill bill={open} shop={SHOP.name}>
                            {due ? <button type="button" onClick={() => update(open.no, { paid: work(open).total })} className="min-h-11 rounded-lg bg-ex-accent px-4 font-bold text-ex-on-accent">Receive {money(due)}</button> : null}
                            {!open.returned && !due ? <button type="button" onClick={() => update(open.no, { returned: true })} className="min-h-11 rounded-lg bg-ex-surface-2 px-4 font-semibold">Return</button> : null}
                        </Bill>
                    </>
                ) : <p className="text-ex-muted">Choose a bill to see it.</p>}
            </div>
        </div>
    );
};

const Spend = ({ expenses, add }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const ready = name.trim() && Number(amount) > 0;
    return (
        <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={(e) => { e.preventDefault(); if (ready) { add(name.trim(), Number(amount)); setName(''); setAmount(''); } }} className="space-y-4">
                <label className="block font-semibold">What did you pay for?<input className="ex-field" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Gas cylinder" /></label>
                <label className="block font-semibold">Amount in rupees<input className="ex-field" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, '').slice(0, 7))} /></label>
                <button type="submit" disabled={!ready} className="min-h-12 w-full rounded-lg bg-ex-accent font-bold text-ex-on-accent disabled:cursor-not-allowed disabled:opacity-40">Add expense</button>
                <p className="text-ex-muted">Reports take expenses away from sales.</p>
            </form>
            <ul aria-label="Expenses">{[...expenses].sort((a, b) => b.at - a.at).map((e) => <li key={e.id} className="flex justify-between gap-4 border-b border-ex-line py-3"><span><b>{e.name}</b><span className="ml-2 text-ex-muted">{day(e.at)}</span></span><b className="tabular-nums">{money(e.amount)}</b></li>)}</ul>
        </div>
    );
};

/** A small working office: bills, new bill, expenses and reports share the same numbers. */
const BillingDemo = () => {
    const [now] = useState(() => Date.now());
    const [bills, setBills] = useState(() => sampleBills(SHOP.items, now));
    const [expenses, setExpenses] = useState(() => sampleExpenses(now));
    const [tab, setTab] = useState('bills');
    const [at, setAt] = useState(() => (window.innerWidth >= 1024 ? (bills.findLast((b) => stateOf(b) === 'Due') || bills[bills.length - 1]).no : null));
    const update = (no, change) => setBills((all) => all.map((b) => (b.no === no ? { ...b, ...change } : b)));
    const save = (draft) => { const no = `INV-${1001 + bills.length}`; setBills([...bills, { ...draft, no, at: Date.now(), returned: false }]); setAt(no); setTab('bills'); };

    return (
        <div>
            <div className="ms-light grid overflow-hidden rounded-2xl border-[7px] md:grid-cols-[8.5rem_1fr]" style={{ background: '#fff', borderColor: '#05080f' }}>
                <div role="group" aria-label="Billing" className="ms-dark flex gap-1 p-2 max-md:overflow-x-auto md:flex-col md:p-3">
                    {TABS.map(([id, name, icon]) => <button key={id} type="button" aria-pressed={id === tab} onClick={() => setTab(id)} className={`flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 font-semibold md:min-h-[5rem] md:flex-none md:flex-col md:gap-1 ${id === tab ? 'bg-ex-accent text-ex-on-accent' : 'text-ex-muted hover:text-ex-ink'}`}>{React.createElement(icon, { className: 'h-5 w-5 max-sm:hidden', 'aria-hidden': true })}{name}</button>)}
                </div>
                <div className="min-w-0 p-4 sm:p-6 lg:min-h-[40rem] lg:p-8">
                    {tab === 'bills' ? <Bills bills={bills} at={at} setAt={setAt} update={update} /> : null}
                    {tab === 'new' ? <NewBill items={SHOP.items} onSave={save} /> : null}
                    {tab === 'spend' ? <Spend expenses={expenses} add={(name, amount) => setExpenses((all) => [...all, { id: all.length, at: Date.now(), name, amount }])} /> : null}
                    {tab === 'reports' ? <Reports bills={bills} expenses={expenses} now={now} /> : null}
                </div>
            </div>
            <p className="mt-4 text-ex-muted">Sample bills and names. What you enter stays on this page and is gone when you close it.</p>
        </div>
    );
};

export default BillingDemo;
