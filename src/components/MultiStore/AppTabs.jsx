import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { M } from '../../data/multistore';
import { CheckList } from '../KkSystems/kit';
import { Phone, Web } from './Devices';
import CounterApp from './live/CounterApp';
import CustomerApp from './live/CustomerApp';
import PartnerApp from './live/PartnerApp';

const APPS = [
    { id: 'pos', tab: 'POS', title: 'One counter for a tablet, the web and Windows', points: ['Take away, delivery and app orders on one screen', 'Cash, UPI or card', 'For tables, rooms, chairs, bays or a queue'], ready: false, link: ['pos', 'Try it for your business'], App: CounterApp },
    { id: 'customer', tab: 'Customer app', title: 'Customers order from their own phone', points: ['Your name, your items, your prices', 'Follow the order until it is at the door', 'Sold-out items disappear at once'], ready: false, link: ['demo?app=customer', 'Open the customer app'], App: CustomerApp, phone: true },
    { id: 'partner', tab: 'Delivery partner', title: 'The delivery partner knows where to go', points: ['Pickups appear when the counter is ready', 'Shows how much cash to collect', 'A code confirms the right customer'], ready: false, link: ['demo?app=partner', 'Open the partner app'], App: PartnerApp, phone: true },
    { id: 'team', tab: 'Team app', title: 'Branches order from the main store', points: ['Pick products and send in a minute', 'No prices or sales shown to staff', 'Works offline and sends later'], ready: true, link: ['team-app', 'See the Team app'], shot: 'flow-team-1', phone: true },
    { id: 'manager', tab: 'Manager app', title: 'The owner sees every branch', points: ['Sales, orders and approvals together', 'Total to prepare, worked out for you', 'On a phone, a tablet or the web'], ready: true, link: ['manager-app', 'See the Manager app'], shot: 'web-dashboard' },
];

/** Every app in one place. The first three are live samples that share their orders. */
const AppTabs = () => {
    const [id, setId] = useState('pos');
    const a = APPS.find((x) => x.id === id);
    return (
        <div>
            <div role="group" aria-label="Apps" className="flex gap-1 overflow-x-auto rounded-full p-1.5" style={{ background: '#070c1d' }}>
                {APPS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`min-h-12 flex-1 whitespace-nowrap rounded-full px-5 font-semibold ${x.id === id ? 'bg-ex-ink text-ex-bg' : 'hover:text-ex-accent-text'}`}>{x.tab}</button>)}
            </div>
            <div className="mt-12 grid items-center gap-12 lg:min-h-[40rem] lg:grid-cols-[1fr_1.45fr] lg:gap-16">
                <div>
                    <h3 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.03]">{a.title}</h3>
                    <CheckList items={a.points} className="mt-7 text-lg" />
                    <p className="mt-7 text-ex-muted">{a.ready ? 'Ready today.' : 'Built to order for your business. The screen here is a working sample.'}</p>
                    <Link to={`${M}/${a.link[0]}`} className="ex-link mt-5 inline-block">{a.link[1]}</Link>
                </div>
                {a.App ? (
                    <div className={`ms-light h-[42rem] w-full overflow-hidden border-[7px] ${a.phone ? 'mx-auto max-w-[21rem] rounded-[2rem]' : 'rounded-2xl'}`} style={{ borderColor: '#05080f', background: '#fff' }}><a.App /></div>
                ) : a.phone ? <div className="mx-auto w-full max-w-[18rem]"><Phone src={`/assets/multistore/${a.shot}.webp`} alt={`${a.tab} with sample data`} /></div> : <Web src={`/assets/multistore/${a.shot}.webp`} alt={`${a.tab} with sample data`} />}
            </div>
        </div>
    );
};

export default AppTabs;
