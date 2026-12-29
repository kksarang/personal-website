import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { Btn, SectionHead } from '../../components/KkSystems/kit';

const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

/* flour and butter are grams used per piece */
const ITEMS = [
    { id: 'puff', name: 'Egg puffs', price: 25, shelf: 34, baked: 60, target: 120, tray: 20, flour: 45, butter: 18 },
    { id: 'vegpuff', name: 'Veg puffs', price: 20, shelf: 22, baked: 40, target: 80, tray: 20, flour: 45, butter: 18 },
    { id: 'bun', name: 'Cream bun', price: 30, shelf: 18, baked: 36, target: 60, tray: 12, flour: 60, butter: 12 },
    { id: 'bread', name: 'Milk bread', price: 50, shelf: 12, baked: 24, target: 40, tray: 8, flour: 350, butter: 25 },
    { id: 'plum', name: 'Plum cake, 500 g', price: 320, shelf: 7, baked: 10, target: 20, tray: 5, flour: 180, butter: 110 },
    { id: 'brownie', name: 'Brownie', price: 60, shelf: 4, baked: 16, target: 32, tray: 16, flour: 30, butter: 35 },
    { id: 'cookie', name: 'Butter cookies, 250 g', price: 140, shelf: 15, baked: 20, target: 30, tray: 10, flour: 120, butter: 80 },
    { id: 'roll', name: 'Chicken roll', price: 45, shelf: 9, baked: 30, target: 60, tray: 15, flour: 55, butter: 15 },
];

const STOCK = [
    { id: 'flour', name: 'Flour', qty: 32, full: 100, low: 25, unit: 'kg' },
    { id: 'butter', name: 'Butter', qty: 9, full: 30, low: 8, unit: 'kg' },
    { id: 'sugar', name: 'Sugar', qty: 27, full: 50, low: 12, unit: 'kg' },
    { id: 'eggs', name: 'Eggs', qty: 90, full: 600, low: 120, unit: 'pcs' },
    { id: 'cream', name: 'Fresh cream', qty: 11, full: 25, low: 6, unit: 'L' },
    { id: 'boxes', name: 'Cake boxes', qty: 48, full: 200, low: 40, unit: 'pcs' },
];

const STAGES = ['New', 'Baking', 'Ready', 'Collected'];
const CAKES = [
    { id: 'C-118', name: 'Black forest, 1 kg', note: '“Happy birthday Diya”', due: 'Today, 5 pm', total: 950, paid: 500, stage: 2 },
    { id: 'C-119', name: 'Red velvet, 2 kg', note: 'Eggless, white flowers', due: 'Today, 7 pm', total: 2100, paid: 1000, stage: 1 },
    { id: 'C-120', name: 'Chocolate truffle, 1 kg', note: 'Football theme', due: 'Tomorrow, 11 am', total: 1250, paid: 500, stage: 0 },
    { id: 'C-121', name: 'Pineapple, 500 g', note: 'No message', due: 'Tomorrow, 4 pm', total: 480, paid: 480, stage: 0 },
];

const HOURS = [['7 am', 1240], ['8 am', 2860], ['9 am', 2310], ['10 am', 1980], ['11 am', 1650]];
const TABS = ['Counter', 'Baking plan', 'Cake orders', 'Stock', 'Today'];
const start = () => ({
    items: ITEMS, stock: STOCK, cakes: CAKES, cart: {}, now: 0, bills: 64,
    pay: { Cash: 3180, UPI: 5240, Card: 1620 },
    sold: { puff: 86, vegpuff: 58, bun: 42, bread: 28, plum: 9, brownie: 28, cookie: 15, roll: 51 },
});

const cell = 'border-b border-ex-line';
const stepBtn = 'grid h-10 w-10 place-items-center rounded-lg border border-ex-line hover:border-ex-ink disabled:opacity-40';

const Meter = ({ value, tone = 'var(--ex-chart-2)' }) => (
    <div className="h-2 overflow-hidden rounded-full bg-ex-surface-2">
        <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${Math.min(100, value)}%`, background: tone }} />
    </div>
);

function Counter({ s, set, say }) {
    const lines = s.items.filter((i) => s.cart[i.id]);
    const total = lines.reduce((n, i) => n + i.price * s.cart[i.id], 0);
    const change = (id, by) => set((p) => {
        const item = p.items.find((i) => i.id === id);
        const qty = Math.max(0, Math.min(item.shelf, (p.cart[id] || 0) + by));
        return { ...p, cart: { ...p.cart, [id]: qty } };
    });
    const pay = (mode) => {
        set((p) => ({
            ...p,
            items: p.items.map((i) => ({ ...i, shelf: i.shelf - (p.cart[i.id] || 0) })),
            sold: Object.fromEntries(p.items.map((i) => [i.id, p.sold[i.id] + (p.cart[i.id] || 0)])),
            pay: { ...p.pay, [mode]: p.pay[mode] + total },
            now: p.now + total, bills: p.bills + 1, cart: {},
        }));
        say(`Bill ${s.bills + 1} paid by ${mode}: ${inr(total)}. The shelf count is updated.`);
    };
    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_21rem]">
            <ul className="grid grid-cols-2 gap-3 self-start sm:grid-cols-3 xl:grid-cols-4">
                {s.items.map((i) => {
                    const left = i.shelf - (s.cart[i.id] || 0);
                    return (
                        <li key={i.id}>
                            <button type="button" disabled={left < 1} onClick={() => change(i.id, 1)} className="flex h-full min-h-32 w-full flex-col rounded-xl border border-ex-line bg-ex-bg p-4 text-left transition-colors hover:border-ex-ink active:bg-ex-surface-2 disabled:opacity-50">
                                <span className="font-semibold leading-snug">{i.name}</span>
                                <span className="mt-1 text-lg font-bold">{inr(i.price)}</span>
                                <span className={`mt-auto pt-3 text-sm ${left < 6 ? 'font-semibold text-ex-accent-text' : 'text-ex-muted'}`}>{left < 1 ? 'Sold out' : `${left} left`}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
            <section aria-label="Current bill" className="flex flex-col rounded-xl bg-ex-bg p-5">
                <h3 className="text-xl font-bold">Bill {s.bills + 1}</h3>
                {lines.length ? (
                    <ul className="mt-3">
                        {lines.map((i) => (
                            <li key={i.id} className={`flex items-center justify-between gap-3 py-3 ${cell}`}>
                                <span className="min-w-0"><span className="block font-semibold">{i.name}</span><span className="text-ex-muted">{inr(i.price * s.cart[i.id])}</span></span>
                                <span className="flex shrink-0 items-center gap-2">
                                    <button type="button" className={stepBtn} onClick={() => change(i.id, -1)} aria-label={`Remove one ${i.name}`}><Minus className="h-4 w-4" /></button>
                                    <span className="w-5 text-center font-semibold tabular-nums">{s.cart[i.id]}</span>
                                    <button type="button" className={stepBtn} disabled={s.cart[i.id] >= i.shelf} onClick={() => change(i.id, 1)} aria-label={`Add one ${i.name}`}><Plus className="h-4 w-4" /></button>
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : <p className="mt-3 text-ex-muted">Tap an item to start a bill.</p>}
                <div className="mt-auto pt-6">
                    <p className="flex items-baseline justify-between text-lg"><span>Total</span><b className="ex-display text-3xl tabular-nums">{inr(total)}</b></p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                        {Object.keys(s.pay).map((m) => <button key={m} type="button" disabled={!total} onClick={() => pay(m)} className="ex-btn ex-btn--primary !px-2 disabled:opacity-40">{m}</button>)}
                    </div>
                </div>
            </section>
        </div>
    );
}

function Baking({ s, set, say }) {
    const bake = (item) => {
        const need = { flour: (item.flour * item.tray) / 1000, butter: (item.butter * item.tray) / 1000 };
        const short = s.stock.find((x) => need[x.id] > x.qty);
        if (short) { say(`Not enough ${short.name.toLowerCase()} for this tray. Receive stock first.`); return; }
        set((p) => ({
            ...p,
            items: p.items.map((i) => (i.id === item.id ? { ...i, baked: i.baked + i.tray, shelf: i.shelf + i.tray } : i)),
            stock: p.stock.map((x) => (need[x.id] ? { ...x, qty: Math.round((x.qty - need[x.id]) * 100) / 100 } : x)),
        }));
        say(`${item.tray} ${item.name.toLowerCase()} added to the shelf. Used ${need.flour} kg flour and ${need.butter} kg butter.`);
    };
    return (
        <ul className="border-t border-ex-line">
            {s.items.map((i) => {
                const done = i.baked >= i.target;
                return (
                    <li key={i.id} className={`grid items-center gap-x-6 gap-y-3 py-4 sm:grid-cols-[13rem_1fr_auto] ${cell}`}>
                        <span><span className="block font-semibold">{i.name}</span><span className="text-ex-muted">{i.baked} of {i.target} baked</span></span>
                        <Meter value={(i.baked / i.target) * 100} tone={done ? 'var(--ex-ok)' : undefined} />
                        <button type="button" disabled={done} onClick={() => bake(i)} className="ex-btn ex-btn--ghost ex-btn--sm min-w-36 disabled:opacity-60">{done ? 'Plan complete' : `Bake ${i.tray} more`}</button>
                    </li>
                );
            })}
        </ul>
    );
}

function Cakes({ s, set, say }) {
    const move = (cake) => {
        const stage = cake.stage + 1;
        const due = stage === 3 ? cake.total - cake.paid : 0;
        set((p) => ({
            ...p,
            cakes: p.cakes.map((c) => (c.id === cake.id ? { ...c, stage, paid: stage === 3 ? c.total : c.paid } : c)),
            now: p.now + due, pay: { ...p.pay, UPI: p.pay.UPI + due },
        }));
        say(`${cake.id} moved to ${STAGES[stage].toLowerCase()}.${due ? ` Balance of ${inr(due)} received by UPI.` : ''}`);
    };
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STAGES.map((name, stage) => {
                const list = s.cakes.filter((c) => c.stage === stage);
                return (
                    <section key={name} className="rounded-xl bg-ex-bg p-4">
                        <h3 className="flex justify-between text-lg font-bold">{name}<span className="font-normal text-ex-muted">{list.length}</span></h3>
                        <ul className="mt-3 space-y-3">
                            {list.map((c) => (
                                <li key={c.id} className="rounded-lg border border-ex-line bg-ex-surface p-4">
                                    <p className="font-semibold">{c.name}</p>
                                    <p className="mt-1 text-ex-muted">{c.note}</p>
                                    <p className="mt-2 text-sm text-ex-muted">{c.id}, due {c.due.charAt(0).toLowerCase() + c.due.slice(1)}</p>
                                    <p className="mt-1 text-sm font-semibold">{c.total - c.paid ? `${inr(c.total - c.paid)} to collect` : 'Fully paid'}</p>
                                    {stage < 3 ? <button type="button" onClick={() => move(c)} className="ex-btn ex-btn--ghost ex-btn--sm mt-3 w-full">Move to {STAGES[stage + 1].toLowerCase()}</button> : null}
                                </li>
                            ))}
                            {!list.length ? <li className="py-2 text-ex-muted">No orders here.</li> : null}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}

function Stock({ s, set, say }) {
    const receive = (x) => {
        set((p) => ({ ...p, stock: p.stock.map((y) => (y.id === x.id ? { ...y, qty: y.full } : y)) }));
        say(`${x.name} filled to ${x.full} ${x.unit}.`);
    };
    return (
        <ul className="border-t border-ex-line">
            {s.stock.map((x) => {
                const low = x.qty <= x.low;
                return (
                    <li key={x.id} className={`grid items-center gap-x-6 gap-y-3 py-4 sm:grid-cols-[13rem_1fr_auto] ${cell}`}>
                        <span><span className="block font-semibold">{x.name}</span><span className={low ? 'font-semibold text-ex-accent-text' : 'text-ex-muted'}>{x.qty} {x.unit}{low ? ', reorder now' : ` of ${x.full}`}</span></span>
                        <Meter value={(x.qty / x.full) * 100} tone={low ? 'var(--ex-accent)' : undefined} />
                        <button type="button" disabled={x.qty >= x.full} onClick={() => receive(x)} className="ex-btn ex-btn--ghost ex-btn--sm min-w-36 disabled:opacity-60">Receive stock</button>
                    </li>
                );
            })}
        </ul>
    );
}

function Today({ s }) {
    const hours = [...HOURS, ['Now', s.now]];
    const max = Math.max(...hours.map(([, v]) => v), 1);
    const total = Object.values(s.pay).reduce((a, b) => a + b, 0);
    const top = [...s.items].sort((a, b) => s.sold[b.id] * b.price - s.sold[a.id] * a.price).slice(0, 5);
    return (
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <section>
                <h3 className="text-xl font-bold">Sales today: {inr(total)}</h3>
                <p className="mt-1 text-ex-muted">{s.bills} bills. New bills are added to “Now”.</p>
                <div className="mt-6 flex h-56 items-end gap-2 border-b border-ex-line sm:gap-4" role="img" aria-label={`Sales by hour: ${hours.map(([h, v]) => `${h} ${inr(v)}`).join(', ')}`}>
                    {hours.map(([h, v]) => (
                        <div key={h} className="flex h-full flex-1 flex-col items-center justify-end">
                            <span className="mb-1.5 text-xs tabular-nums text-ex-muted sm:text-sm">{inr(v)}</span>
                            <span className="w-full max-w-14 rounded-t transition-[height] duration-300" style={{ height: `${(v / max) * 82}%`, background: h === 'Now' ? 'var(--ex-accent)' : 'var(--ex-chart-2)' }} />
                        </div>
                    ))}
                </div>
                <div className="mt-2 flex gap-2 text-sm text-ex-muted sm:gap-4" aria-hidden="true">{hours.map(([h]) => <span key={h} className="flex-1 text-center">{h}</span>)}</div>
            </section>
            <section>
                <h3 className="text-xl font-bold">Best sellers</h3>
                <table className="mt-4 w-full text-left">
                    <thead><tr className={`text-ex-muted ${cell}`}><th className="py-2 font-medium">Item</th><th className="py-2 text-right font-medium">Sold</th><th className="py-2 text-right font-medium">Value</th></tr></thead>
                    <tbody>
                        {top.map((i) => <tr key={i.id} className={cell}><td className="py-2.5 font-semibold">{i.name}</td><td className="py-2.5 text-right tabular-nums">{s.sold[i.id]}</td><td className="py-2.5 text-right tabular-nums">{inr(s.sold[i.id] * i.price)}</td></tr>)}
                    </tbody>
                </table>
                <h3 className="mt-8 text-xl font-bold">How people paid</h3>
                <dl className="mt-3 grid grid-cols-3 gap-4">
                    {Object.entries(s.pay).map(([k, v]) => <div key={k}><dt className="text-ex-muted">{k}</dt><dd className="text-lg font-bold tabular-nums">{inr(v)}</dd></div>)}
                </dl>
            </section>
        </div>
    );
}

const VIEWS = { Counter, 'Baking plan': Baking, 'Cake orders': Cakes, Stock, Today };

const FEATURES = [
    ['Counter billing', 'Quick keys for regular items, barcode for packed ones, and split payments.'],
    ['Baking plan', 'Targets for each day of the week, with festival plans for Onam, Christmas and Eid.'],
    ['Recipe costing', 'Know what a plum cake costs you before you set the price.'],
    ['Cake orders', 'Photos, messages, advance payment and a reminder before pickup.'],
    ['Stock and expiry', 'Alerts for low ingredients and for items that must sell today.'],
    ['Branches and delivery', 'Send trays from the main kitchen to every outlet and track returns.'],
];

const DAY = [
    ['4:30 am', 'Kitchen', 'The baking plan is ready, based on the weekday and pending orders.'],
    ['6:30 am', 'Kitchen', 'Finished trays are added to the shelf and ingredients go down.'],
    ['7:00 am', 'Counter', 'Billing opens. Every sale lowers the shelf count.'],
    ['11:00 am', 'Orders', 'A birthday cake is booked with a photo, message and advance.'],
    ['4:00 pm', 'Manager', 'Slow items show up, so they can be offered at a lower price.'],
    ['9:00 pm', 'Owner', 'Sales, wastage and cash are checked against the day’s bills.'],
];

/* Sample recipe for one 500 g plum cake: [ingredient, amount, cost] */
const RECIPE = [['Flour', '180 g', 9], ['Butter', '110 g', 62], ['Eggs', '2', 14], ['Dry fruits and nuts', '120 g', 78], ['Sugar', '120 g', 6], ['Box and label', '1', 12]];

const ROLES = [
    ['Baker', 'Baking plan, trays and recipe amounts'],
    ['Counter staff', 'Bills, returns and cake pickups'],
    ['Store keeper', 'Ingredients, suppliers and expiry dates'],
    ['Manager', 'Prices, plans, staff and daily reports'],
    ['Owner', 'Every branch, profit by item and full history'],
];

const FAQS = [
    ['Is this a finished product?', 'It is a working demo of our bakery system. For your bakery we set up the items, recipes, billing and branches, and build anything the demo does not cover.'],
    ['Will it work with our printer and barcode scanner?', 'Most USB and network receipt printers and scanners can be supported. Send us the model names and we will confirm.'],
    ['Can it run when the internet is down?', 'Billing can be set up to continue offline and sync later. Tell us if you need this, because it affects how we build it.'],
    ['Can customers order cakes online?', 'Yes. We can add an ordering website or app that sends orders straight to the cake board.'],
    ['Can we bring in our current item list?', 'Yes. An Excel sheet with items and prices is enough to start.'],
];

export default function BakeryDemo() {
    const navigate = useNavigate();
    const [s, set] = useState(start);
    const [tab, setTab] = useState('Counter');
    const [message, setMessage] = useState('Try it: add a few items and take a payment.');
    const View = VIEWS[tab];
    const [price, setPrice] = useState(320);
    const cost = RECIPE.reduce((n, r) => n + r[2], 0);
    const margin = price > 0 ? Math.round(((price - cost) / price) * 100) : 0;

    return (
        <EnitexaPageShell
            title="Bakery Management System"
            subtitle="From the first tray of the morning to the last bill at night. This is a working demo with sample data, so go ahead and sell something."
            backLabel="Products"
            onBack={() => navigate('/enitexa.ai/products')}
            actions={<Btn to="/enitexa.ai/contact" size="sm">Ask for a setup</Btn>}
        >
            <section aria-label="Bakery demo" className="overflow-hidden rounded-2xl border border-ex-line bg-ex-surface">
                <div className="flex items-center justify-between gap-3 border-b border-ex-line p-3 sm:px-6">
                    <div className="flex min-w-0 gap-1 overflow-x-auto" role="group" aria-label="Demo sections">
                        {TABS.map((t) => (
                            <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={`min-h-11 shrink-0 rounded-lg px-4 font-semibold ${t === tab ? 'bg-ex-ink text-ex-bg' : 'text-ex-muted hover:text-ex-ink'}`}>{t}</button>
                        ))}
                    </div>
                    <button type="button" onClick={() => { set(start()); setMessage('The demo is back to its starting data.'); }} aria-label="Reset the demo" className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ex-muted hover:text-ex-ink"><RotateCcw className="h-4 w-4" /></button>
                </div>
                <p role="status" className="border-b border-ex-line bg-ex-accent-dim px-4 py-3 font-medium text-ex-accent-text sm:px-6">{message}</p>
                <div className="p-4 sm:p-6"><View s={s} set={set} say={setMessage} /></div>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="One day, one system" />
                <ol className="mt-10 border-t-2 border-ex-ink">
                    {DAY.map(([time, who, text]) => (
                        <li key={time} className="grid gap-x-8 gap-y-1 border-b border-ex-line py-5 sm:grid-cols-[8rem_9rem_1fr]">
                            <span className="ex-display text-xl font-bold">{time}</span>
                            <span className="text-lg font-semibold text-ex-accent-text">{who}</span>
                            <span className="text-lg text-ex-muted">{text}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mt-24 grid gap-10 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Know what a cake earns</h2>
                    <p className="mt-4 text-lg leading-relaxed text-ex-muted">Recipe costing adds up the ingredients at today’s prices. Change the selling price to see the margin. Labour, gas and rent are not included in this sample.</p>
                    <label className="mt-8 block font-semibold" htmlFor="cake-price">Selling price: {inr(price)}</label>
                    <input id="cake-price" type="range" min="200" max="600" step="10" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-3 h-11 w-full" style={{ accentColor: 'var(--ex-accent)' }} />
                    <p className="mt-4 text-xl" aria-live="polite">You keep <b className="ex-display text-4xl">{inr(price - cost)}</b> per cake, a margin of <b>{margin}%</b>.</p>
                </div>
                <table className="w-full self-start text-left text-lg">
                    <caption className="pb-4 text-left text-xl font-bold">Plum cake, 500 g (sample)</caption>
                    <tbody>
                        {RECIPE.map(([name, amount, c]) => <tr key={name} className="border-t border-ex-line"><th scope="row" className="py-3 font-normal">{name}</th><td className="py-3 text-ex-muted">{amount}</td><td className="py-3 text-right tabular-nums">{inr(c)}</td></tr>)}
                        <tr className="border-t-2 border-ex-ink font-bold"><th scope="row" className="py-3">Ingredient cost</th><td /><td className="py-3 text-right tabular-nums">{inr(cost)}</td></tr>
                    </tbody>
                </table>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="What we set up for a real bakery" text="The demo shows the core. A full setup is built around your counter, kitchen and branches." />
                <dl className="mt-10 grid gap-x-12 border-t border-ex-line md:grid-cols-2">
                    {FEATURES.map(([name, text]) => (
                        <div key={name} className="border-b border-ex-line py-6">
                            <dt className="text-xl font-bold">{name}</dt>
                            <dd className="mt-1.5 text-lg text-ex-muted">{text}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-10"><Btn to="/enitexa.ai/contact" arrow>Plan it for my bakery</Btn></div>
            </section>

            <section className="grid gap-14 pt-24 sm:pt-32 lg:grid-cols-2 lg:gap-20">
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Who uses which screen</h2>
                    <dl className="mt-8 border-t border-ex-line">
                        {ROLES.map(([who, what]) => <div key={who} className="border-b border-ex-line py-4"><dt className="text-xl font-bold">{who}</dt><dd className="mt-1 text-lg text-ex-muted">{what}</dd></div>)}
                    </dl>
                </div>
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Questions from bakers</h2>
                    <div className="mt-8 border-t border-ex-line">
                        {FAQS.map(([q, a]) => (
                            <details key={q} className="group border-b border-ex-line">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<Plus className="h-5 w-5 shrink-0 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" /></summary>
                                <p className="pb-6 leading-relaxed text-ex-muted">{a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </EnitexaPageShell>
    );
}
