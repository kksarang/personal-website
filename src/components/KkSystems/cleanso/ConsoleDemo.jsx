import React, { useState } from 'react';
import { BarChart3, Boxes, ClipboardList, LayoutDashboard, ReceiptText, Store, Tags, Users, UserCog } from 'lucide-react';
import { ORDER_ID } from '../../../data/cleanso';
import { STAGES, T } from './theme';

/* A clickable sample of the store console. Sample data only; nothing is saved. */
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
const Box = ({ children, className = '' }) => <div className={`rounded-xl border bg-white p-4 ${className}`} style={{ borderColor: T.line }}>{children}</div>;
const Title = ({ children }) => <p className="mb-3 text-base font-bold">{children}</p>;
const Stats = ({ rows }) => (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{rows.map(([l, v, n]) => <Box key={l}><p style={{ color: T.muted }}>{l}</p><p className="text-2xl font-bold">{v}</p><p style={{ color: T.muted }}>{n}</p></Box>)}</div>
);
const Table = ({ head, rows }) => (
    <div className="overflow-x-auto rounded-xl border bg-white" style={{ borderColor: T.line }}>
        <table className="w-full min-w-[32rem] text-left">
            <thead><tr style={{ background: T.soft }}>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]} className="border-t" style={{ borderColor: T.line }}>{r.map((c, i) => <td key={head[i]} className={`px-4 py-3 ${i ? '' : 'font-semibold'}`}>{c}</td>)}</tr>)}</tbody>
        </table>
    </div>
);
const Bars = ({ rows, format = (v) => v }) => {
    const max = Math.max(...rows.map((r) => r[1]));
    return (
        <dl className="space-y-3">{rows.map(([l, v]) => (
            <div key={l}><div className="flex justify-between"><dt>{l}</dt><dd className="font-semibold tabular-nums">{format(v)}</dd></div>
                <div className="mt-1 h-2 rounded-full" style={{ background: T.soft }}><div className="h-full rounded-full" style={{ width: `${(v / max) * 100}%`, background: T.teal }} /></div></div>
        ))}</dl>
    );
};

const Dashboard = () => (
    <div className="space-y-4">
        <Stats rows={[['Orders today', '42', '9 waiting for pickup'], ['Sales today', '₹18,460', '61% paid online'], ['On the wash floor', '19', '3 due in 2 hours'], ['Ready to deliver', '14', '2 riders free']]} />
        <div className="grid gap-4 lg:grid-cols-2">
            <Box><Title>Sales this week</Title><Bars format={inr} rows={[['Monday', 14200], ['Tuesday', 15850], ['Wednesday', 13900], ['Thursday', 17300], ['Today', 18460]]} /></Box>
            <Box><Title>Needs attention</Title><ul className="space-y-3">{['CL-2036 is due at 4 pm and still in washing', 'CL-2039 has a stain note from the customer', 'Detergent is below the reorder level', 'Pickup at Aluva has no rider yet'].map((x) => <li key={x} className="border-l-4 pl-3" style={{ borderColor: '#e2571b' }}>{x}</li>)}</ul></Box>
        </div>
    </div>
);

const START = [[ORDER_ID, 0, 'Anu'], ['CL-2047', 1, 'Joseph'], ['CL-2046', 2, 'Fathima'], ['CL-2045', 3, 'Hotel Bay'], ['CL-2044', 3, 'Nikhil'], ['CL-2043', 4, 'Sneha'], ['CL-2041', 5, 'Varun']];
const Orders = () => {
    const [orders, setOrders] = useState(START);
    return (
        <>
            <p className="mb-3" style={{ color: T.muted }}>Click an order to move it to the next stage.</p>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">{STAGES.map((s, i) => {
                const list = orders.filter((o) => o[1] === i);
                return (
                    <div key={s} className="min-h-[11rem] rounded-xl p-2.5" style={{ background: '#e9f1f0' }}>
                        <p className="mb-2 flex justify-between font-semibold">{s}<span>{list.length}</span></p>
                        {list.map(([id, at, who]) => <button key={id} type="button" disabled={at === 5} onClick={() => setOrders((p) => p.map((o) => (o[0] === id ? [id, at + 1, who] : o)))} className="mb-2 block w-full rounded-lg border p-2.5 text-left" style={{ background: '#fff', color: T.ink, borderColor: id === ORDER_ID ? T.teal : T.line }}><b className="block">{id}</b><span style={{ color: T.muted }}>{who}</span></button>)}
                    </div>
                );
            })}</div>
        </>
    );
};

const MENU = [['Wash and fold, 1 kg', 80], ['Shirt, ironed', 20], ['Shirt, wash and iron', 45], ['Trousers', 50], ['Saree, dry clean', 220], ['Suit, two piece', 350], ['Blanket', 250], ['Shoes, pair', 300]];
const Counter = () => {
    const [cart, setCart] = useState({});
    const [bill, setBill] = useState(null);
    const lines = MENU.filter(([n]) => cart[n]);
    const total = lines.reduce((a, [n, p]) => a + p * cart[n], 0);
    return (
        <div className="grid gap-4 lg:grid-cols-[1fr_17rem]">
            <div className="grid grid-cols-2 gap-2 self-start md:grid-cols-3">{MENU.map(([n, p]) => <button key={n} type="button" onClick={() => { setBill(null); setCart((c) => ({ ...c, [n]: (c[n] || 0) + 1 })); }} className="min-h-[5.5rem] rounded-xl border p-3 text-left hover:shadow-md" style={{ background: '#fff', color: T.ink, borderColor: T.line }}><b className="block font-semibold">{n}</b>{inr(p)}</button>)}</div>
            <Box className="flex min-h-[16rem] flex-col">
                <Title>{bill ? 'Receipt' : 'Walk-in bill'}</Title>
                {bill ? <p role="status">Paid {inr(bill)}. Tags are ready to print, and the order is on the board as Tagged.</p> : null}
                {!bill && !lines.length ? <p style={{ color: T.muted }}>Click a service to start.</p> : null}
                <ul>{lines.map(([n, p]) => <li key={n} className="flex justify-between gap-3 border-b py-2" style={{ borderColor: T.line }}><span>{cart[n]} × {n}</span><b>{inr(p * cart[n])}</b></li>)}</ul>
                <div className="mt-auto pt-4">
                    <p className="flex justify-between text-lg font-bold"><span>Total</span><span>{inr(total)}</span></p>
                    <button type="button" disabled={!total} onClick={() => { setBill(total); setCart({}); }} className="mt-3 min-h-11 w-full rounded-lg font-semibold disabled:opacity-50" style={{ background: T.teal, color: '#fff' }}>Take payment</button>
                </div>
            </Box>
        </div>
    );
};

const Prices = () => <Table head={['Service', 'Unit', 'Standard', 'Express', 'Ready in']} rows={[['Wash and fold', 'Kilo', '₹80', '₹120', '24 hours'], ['Wash and iron', 'Piece', '₹45', '₹70', '24 hours'], ['Steam iron', 'Piece', '₹20', '₹35', '12 hours'], ['Dry clean, shirt', 'Piece', '₹150', '₹220', '48 hours'], ['Dry clean, saree', 'Piece', '₹220', '₹320', '48 hours'], ['Curtains', 'Panel', '₹120', '₹180', '3 days'], ['Shoes', 'Pair', '₹300', 'Not offered', '3 days']]} />;
const Stock = () => <Table head={['Item', 'In stock', 'Reorder at', 'Lasts about', 'Status']} rows={[['Liquid detergent', '14 L', '20 L', '3 days', <b key="s" style={{ color: '#b3420f' }}>Reorder now</b>], ['Softener', '32 L', '15 L', '9 days', 'Good'], ['Dry clean solvent', '48 L', '30 L', '11 days', 'Good'], ['Garment tags', '2,400', '1,000', '8 days', 'Good'], ['Hangers', '310', '200', '6 days', 'Good'], ['Delivery bags', '540', '300', '10 days', 'Good']]} />;
const Staff = () => <Table head={['Name', 'Role', 'Branch', 'Can do', 'Today']} rows={[['Meera', 'Counter', 'Kakkanad', 'Bills, tags, handover', 'On shift'], ['Rahul', 'Rider', 'Kakkanad', 'Own jobs only', '7 jobs'], ['Suresh', 'Wash floor', 'Kakkanad', 'Move stages, add notes', 'On shift'], ['Divya', 'Manager', 'Vyttila', 'Prices, staff, reports', 'On shift'], ['Owner', 'Owner', 'All branches', 'Everything', 'Online']]} />;
const Customers = () => <Table head={['Customer', 'Orders', 'Spent', 'Last order', 'Note']} rows={[['Anu Thomas', '18', '₹12,640', 'Today', 'No softener'], ['Hotel Bay', '64', '₹1,84,200', 'Today', 'Monthly invoice'], ['Nikhil R', '7', '₹4,110', '3 days ago', 'Hang shirts'], ['Fathima S', '22', '₹16,900', 'Yesterday', 'Evening pickup'], ['Joseph K', '3', '₹1,480', '2 weeks ago', 'Send an offer']]} />;
const Reports = () => (
    <div className="grid gap-4 lg:grid-cols-2">
        <Box><Title>Sales by service, this month</Title><Bars format={inr} rows={[['Wash and fold', 142000], ['Dry clean', 118500], ['Wash and iron', 86400], ['Steam iron', 41200], ['Household', 33800]]} /></Box>
        <Box><Title>Where orders come from</Title><Bars format={(v) => `${v}%`} rows={[['Customer app', 54], ['Walk-in', 31], ['Hotels and offices', 15]]} /><p className="mt-5" style={{ color: T.muted }}>Average order ₹612. Customers who came back: 58%.</p></Box>
    </div>
);
const Branches = () => <Table head={['Branch', 'Orders', 'Sales', 'Late orders', 'Riders']} rows={[['Kakkanad', '420', '₹2,31,000', '6', '4'], ['Vyttila', '318', '₹1,72,400', '11', '3'], ['Edappally', '274', '₹1,48,900', '4', '2'], ['Aluva (new)', '96', '₹49,600', '3', '1']]} />;

const VIEWS = [
    ['Dashboard', LayoutDashboard, Dashboard, 'Start of the day: what came in, what is late and what has been earned.'],
    ['Orders', ClipboardList, Orders, 'Every order, from the app or the counter, on one board.'],
    ['Counter', ReceiptText, Counter, 'Bill a walk-in customer and print tags in one go.'],
    ['Prices', Tags, Prices, 'One price list for the app and the counter, with express rates.'],
    ['Stock', Boxes, Stock, 'Know when detergent, tags and bags are about to run out.'],
    ['Staff', UserCog, Staff, 'Each person signs in with their own account and sees only their work.'],
    ['Customers', Users, Customers, 'Order history and washing preferences for every customer.'],
    ['Branches', Store, Branches, 'Compare stores side by side.'],
    ['Reports', BarChart3, Reports, 'See which services and channels bring in the money.'],
];

const ConsoleDemo = () => {
    const [at, setAt] = useState(0);
    const [name, , View, text] = VIEWS[at];
    return (
        <section aria-label="Store console demo" className="overflow-hidden rounded-2xl border text-[0.9375rem]" style={{ background: T.bg, color: T.ink, borderColor: T.line }}>
            <div className="lg:grid lg:min-h-[36rem] lg:grid-cols-[13rem_1fr]">
                <div className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:p-3" style={{ background: '#14201f' }} role="group" aria-label="Console sections">
                    <p className="hidden px-3 pb-3 pt-2 text-lg font-bold lg:block" style={{ color: '#fff' }}>Cleanso</p>
                    {VIEWS.map(([label, icon], i) => (
                        <button key={label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 font-medium" style={i === at ? { background: T.teal, color: '#fff' } : { color: '#b9cfcc' }}>
                            {React.createElement(icon, { className: 'h-4 w-4 shrink-0', 'aria-hidden': true })}{label}
                        </button>
                    ))}
                </div>
                <div className="min-w-0 p-4 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <div><p className="text-xl font-bold">{name}</p><p style={{ color: T.muted }}>{text}</p></div>
                        <p style={{ color: T.muted }}>Sample data</p>
                    </div>
                    <View />
                </div>
            </div>
        </section>
    );
};

export default ConsoleDemo;
