import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { M } from '../../data/multistore';
import { CheckList } from '../KkSystems/kit';
import { Phone, Web } from './Devices';
import CounterApp from './live/CounterApp';
import CustomerApp from './live/CustomerApp';
import PartnerApp from './live/PartnerApp';

const APPS = [
    { id: 'pos', tab: 'POS', title: 'Shorter queues, and no order missed', gains: ['Bill in a few taps, or type the item code', 'Counter, phone and app orders on one screen', 'Cash, UPI and card add up by themselves'], link: ['pos', 'Try it for your business'], App: CounterApp },
    { id: 'customer', tab: 'Customer app', title: 'Customers order again, without a call', gains: ['Your name on their phone, not a marketplace’s', 'Repeat last week’s order in two taps', 'They follow the order, so nobody phones the shop', 'Offers that you start and stop'], link: ['demo?app=customer', 'Open the customer app'], App: CustomerApp, second: 'orders' },
    { id: 'partner', tab: 'Delivery partner', title: 'Riders finish more trips, and cash adds up', gains: ['Address, map and notes on one screen', 'A code proves the right person got it', 'Cash to hand over is counted for you', 'You hear about a problem at once'], link: ['demo?app=partner', 'Open the partner app'], App: PartnerApp, second: 'money' },
    { id: 'team', tab: 'Team app', title: 'Branches get stock before the shelf is empty', gains: ['An order in a minute, not a phone call', 'Staff never see your sales or costs', 'Works offline and sends later'], ready: true, link: ['team-app', 'See the Team app'], shots: ['flow-team-1', 'flow-team-3'] },
    { id: 'manager', tab: 'Manager app', title: 'Know the day without calling anyone', gains: ['Sales and orders from every branch', 'Say yes or no to discounts from your phone', 'What to prepare, already added up'], ready: true, link: ['manager-app', 'See the Manager app'], shot: 'web-dashboard' },
];
const frame = 'ms-light h-[42rem] w-full overflow-hidden border-[7px]';
const look = { borderColor: '#05080f', background: '#fff' };

/** Every app in one place. The first three are live samples that share their orders. */
const AppTabs = () => {
    const [id, setId] = useState('pos');
    const a = APPS.find((x) => x.id === id);
    return (
        <div>
            <div role="group" aria-label="Apps" className="flex gap-1 overflow-x-auto rounded-full bg-ex-surface-2 p-1.5">
                {APPS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={`min-h-12 flex-1 whitespace-nowrap rounded-full px-5 font-semibold ${x.id === id ? 'bg-ex-ink text-ex-bg' : 'hover:text-ex-accent-text'}`}>{x.tab}</button>)}
            </div>
            <div className="mt-10 grid items-center gap-10 lg:min-h-[40rem] lg:grid-cols-[1fr_1.7fr] lg:gap-14">
                <div>
                    <h3 className="text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.03]">{a.title}</h3>
                    <CheckList items={a.gains} className="mt-7 text-lg" />
                    <p className="mt-7 text-ex-muted">{a.ready ? 'Ready today.' : 'Built to order for your business. The screen here is a working sample.'}</p>
                    <Link to={`${M}/${a.link[0]}`} className="ex-link mt-5 inline-block">{a.link[1]}</Link>
                </div>
                {a.App && !a.second ? <div className={`${frame} rounded-2xl`} style={look}><a.App /></div> : null}
                {a.second ? <div className="flex justify-center gap-6"><div className={`${frame} max-w-[21rem] rounded-[2rem]`} style={look}><a.App /></div><div className={`${frame} mt-10 max-w-[21rem] rounded-[2rem] max-xl:hidden`} style={look}><a.App start={a.second} /></div></div> : null}
                {a.shots ? <div className="flex justify-center gap-8">{a.shots.map((shot, i) => <div key={shot} className={`w-full max-w-[18rem] ${i ? 'mt-10 max-sm:hidden' : ''}`}><Phone src={`/assets/multistore/${shot}.webp`} alt={`${a.tab} with sample data`} /></div>)}</div> : null}
                {a.shot ? <Web src={`/assets/multistore/${a.shot}.webp`} alt={`${a.tab} with sample data`} /> : null}
            </div>
        </div>
    );
};

export default AppTabs;
