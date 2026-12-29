import React from 'react';
import { Bell, Check, ChevronRight, Gift, Home, MapPin, Phone as PhoneIcon, QrCode, RotateCcw, Shirt, Star, User } from 'lucide-react';
import { ORDER_ID } from '../../../data/cleanso';
import { Bar, Phone, RouteMap, Top } from './Screens';
import { T } from './theme';

const Card = ({ children, on, className = '' }) => (
    <div className={`rounded-xl border p-2.5 ${className}`} style={{ borderColor: on ? T.teal : T.line, background: on ? T.soft : '#fff' }}>{children}</div>
);
const Line = ({ icon, title, sub, end, on }) => (
    <Card on={on}>
        <div className="flex items-center gap-2.5">
            {icon ? <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ background: T.soft, color: T.teal }}>{React.createElement(icon, { className: 'h-4 w-4' })}</span> : null}
            <span className="min-w-0 flex-1"><b className="block font-semibold">{title}</b>{sub ? <span style={{ color: T.muted }}>{sub}</span> : null}</span>
            {end ? <b className="shrink-0">{end}</b> : null}
        </div>
    </Card>
);
const Body = ({ children }) => <div className="space-y-2 p-3">{children}</div>;
const Sum = ({ rows }) => (
    <Card>{rows.map(([l, v], i) => <p key={l} className={`flex justify-between py-0.5 ${i === rows.length - 1 ? 'mt-1 border-t pt-2 font-bold' : ''}`} style={{ borderColor: T.line }}><span>{l}</span><span>{v}</span></p>)}</Card>
);

const Services = () => (
    <>
        <Top title="What needs washing?" sub="Kakkanad, Kochi" />
        <Body>
            <div className="grid grid-cols-2 gap-2">
                {[['Wash, fold', '₹80 a kg'], ['Dry clean', 'from ₹150'], ['Steam iron', '₹20 a piece'], ['Shoes', '₹300 a pair'], ['Curtains', '₹120 a panel'], ['Blankets', '₹250 each']].map(([n, p]) => (
                    <Card key={n}><Shirt className="mb-1.5 h-4 w-4" style={{ color: T.teal }} /><b className="block font-semibold">{n}</b><span style={{ color: T.muted }}>{p}</span></Card>
                ))}
            </div>
        </Body>
        <div className="mt-auto flex justify-around border-t py-3" style={{ borderColor: T.line, color: T.teal }}><Home className="h-5 w-5" /><RotateCcw className="h-5 w-5" /><Gift className="h-5 w-5" /><User className="h-5 w-5" /></div>
    </>
);
const Slot = () => (
    <>
        <Top title="Pickup time" sub="Step 2 of 3" />
        <Body>
            <div className="grid grid-cols-4 gap-1.5 text-center">{[['Mon', 12], ['Tue', 13], ['Wed', 14], ['Thu', 15]].map(([d, n], i) => <Card key={d} on={i === 1}>{d}<b className="block text-base">{n}</b></Card>)}</div>
            {['8 am to 10 am', '10 am to 12 pm', '4 pm to 6 pm'].map((s, i) => <Line key={s} title={s} end={i === 2 ? 'Full' : 'Open'} on={i === 1} />)}
            <Line icon={MapPin} title="Home" sub="Flat 4B, Kakkanad" end="Edit" />
        </Body>
        <Bar>Continue</Bar>
    </>
);
const Pay = () => (
    <>
        <Top title="Pay for your order" sub={`Order ${ORDER_ID}`} />
        <Body>
            <Sum rows={[['Wash and fold, 6 kg', '₹480'], ['Ironing, 4 shirts', '₹80'], ['Dry clean, 1 saree', '₹220'], ['Total', '₹780']]} />
            {['UPI', 'Card', 'Cash'].map((m, i) => <Line key={m} title={m} end={i === 0 ? <Check className="h-4 w-4" /> : null} on={i === 0} />)}
        </Body>
        <Bar>Pay ₹780</Bar>
    </>
);
const Offers = () => (
    <>
        <Top title="Offers for you" sub="Tap to use at checkout" />
        <Body>
            {[['First pickup', '20% off, up to ₹150', 'NEW20'], ['Monsoon dry clean', '3 blankets for ₹600', 'RAIN3'], ['Weekly plan', 'Free ironing every Friday', 'WEEKLY']].map(([n, d, c]) => (
                <Card key={c}><b className="block font-semibold">{n}</b><span style={{ color: T.muted }}>{d}</span><span className="mt-2 block w-fit rounded-md border border-dashed px-2 py-1 font-bold" style={{ borderColor: T.teal, color: T.teal }}>{c}</span></Card>
            ))}
        </Body>
    </>
);
const Orders = () => (
    <>
        <Top title="My orders" sub="Repeat any order in one tap" />
        <Body>
            {[[ORDER_ID, 'On the way', '₹780'], ['CL-1987', 'Delivered 2 Jan', '₹640'], ['CL-1920', 'Delivered 21 Dec', '₹1,120'], ['CL-1866', 'Delivered 9 Dec', '₹480']].map(([id, s, p], i) => <Line key={id} icon={i ? RotateCcw : Shirt} title={id} sub={s} end={p} on={!i} />)}
        </Body>
        <Bar>Order again</Bar>
    </>
);
const Rate = () => (
    <>
        <Top title="How did we do?" sub={`Order ${ORDER_ID}`} />
        <Body>
            <div className="flex justify-center gap-1.5 py-4" style={{ color: '#d98e04' }}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-8 w-8 fill-current" />)}</div>
            <div className="flex flex-wrap gap-1.5">{['Clean', 'On time', 'Well ironed', 'Polite rider'].map((t, i) => <span key={t} className="rounded-lg border px-2.5 py-1.5" style={i < 3 ? { background: T.teal, borderColor: T.teal, color: '#fff' } : { borderColor: T.line, background: '#fff' }}>{t}</span>)}</div>
            <Card className="h-20"><span style={{ color: T.muted }}>Add a note for the store</span></Card>
        </Body>
        <Bar>Send rating</Bar>
    </>
);
const Alerts = () => (
    <>
        <Top title="Notifications" sub="Every step, without a call" />
        <Body>
            {[['Rider on the way', 'Rahul reaches you by 10:20'], ['11 pieces counted', 'Your bill is ₹780'], ['Washing started', 'Ready by tomorrow evening'], ['Out for delivery', 'Track it on the map']].map(([t, d], i) => <Line key={t} icon={Bell} title={t} sub={d} on={i === 3} />)}
        </Body>
    </>
);
const Profile = () => (
    <>
        <Top title="Anu Thomas" sub="Member since 2025" />
        <Body>
            {[['Addresses', 'Home, Office'], ['Saved services', '3 favourites'], ['Wash preferences', 'No softener, cold wash'], ['Payments', 'UPI, card']].map(([t, d]) => <Line key={t} title={t} sub={d} end={<ChevronRight className="h-4 w-4" />} />)}
        </Body>
    </>
);

const Jobs = () => (
    <>
        <Top title="Today, 7 jobs" sub="Online" />
        <Body>
            {[['Pickup', 'Kakkanad', '10:15'], ['Pickup', 'Edappally', '10:40'], ['Delivery', 'Vyttila', '11:20'], ['Delivery', 'Palarivattom', '12:00']].map(([k, a, t], i) => <Line key={a} icon={MapPin} title={k} sub={a} end={t} on={!i} />)}
        </Body>
        <Bar>Start route</Bar>
    </>
);
const Route = () => (
    <>
        <Top title="Collect from Anu" sub="1.8 km away" />
        <RouteMap progress={0.55} />
        <Body>
            <Line icon={MapPin} title="Flat 4B, Kakkanad" sub="Gate 2, ask for the lift" />
            <Line icon={PhoneIcon} title="Call the customer" sub="Number stays private" />
        </Body>
        <Bar>I have arrived</Bar>
    </>
);
const Scan = () => (
    <>
        <Top title="Scan the bag" sub={`Order ${ORDER_ID}`} />
        <div className="m-4 grid flex-1 place-items-center rounded-2xl" style={{ background: '#14201f', color: '#fff' }}><QrCode className="h-28 w-28" strokeWidth={1.3} /></div>
        <p className="px-4 text-center" style={{ color: T.muted }}>The scan links this bag to the order.</p>
        <Bar>Confirm pickup</Bar>
    </>
);
const Handover = () => (
    <>
        <Top title="At the store" sub="Hand over 3 bags" />
        <Body>
            {[[ORDER_ID, 'Scanned'], ['CL-2049', 'Scanned'], ['CL-2051', 'Waiting']].map(([id, s], i) => <Line key={id} icon={i < 2 ? Check : QrCode} title={id} sub={s} on={i < 2} />)}
            <Card><b className="block font-semibold">Received by Meera</b><span style={{ color: T.muted }}>Counter 1, 11:05</span></Card>
        </Body>
        <Bar>Finish handover</Bar>
    </>
);
const Drop = () => (
    <>
        <Top title="Deliver to Anu" sub="1 bag, 11 pieces" />
        <Body>
            <Sum rows={[['Bill', '₹780'], ['Paid by UPI', '₹780'], ['To collect', '₹0']]} />
            <Line icon={Check} title="Bag matches the order" on />
            <Line icon={Check} title="Customer checked the pieces" on />
        </Body>
        <Bar>Mark delivered</Bar>
    </>
);
const History = () => (
    <>
        <Top title="Job history" sub="This week" />
        <Body>
            <div className="grid grid-cols-2 gap-2"><Card><span style={{ color: T.muted }}>Pickups</span><b className="block text-xl">21</b></Card><Card><span style={{ color: T.muted }}>Deliveries</span><b className="block text-xl">24</b></Card></div>
            {[['Monday', '9 jobs'], ['Tuesday', '11 jobs'], ['Wednesday', '12 jobs'], ['Thursday', '13 jobs']].map(([d, n]) => <Line key={d} title={d} end={n} />)}
        </Body>
    </>
);

const SCREENS = { services: Services, slot: Slot, pay: Pay, offers: Offers, orders: Orders, rate: Rate, alerts: Alerts, profile: Profile, jobs: Jobs, route: Route, scan: Scan, handover: Handover, drop: Drop, history: History };

/** A captioned wall of phone screens on Cleanso's colour. */
const AppScreens = ({ screens }) => (
    <ul tabIndex={0} aria-label="App screens" className={`flex snap-x snap-mandatory gap-6 overflow-x-auto rounded-2xl px-6 py-10 sm:grid sm:grid-cols-2 sm:gap-y-12 sm:overflow-visible sm:px-8 lg:grid-cols-3 ${screens.length % 4 ? '' : 'xl:grid-cols-4'}`} style={{ backgroundColor: '#0c5a53', color: '#fff' }}>
        {screens.map(([id, title, text]) => (
            <li key={id} className="flex shrink-0 snap-center flex-col items-center">
                <Phone label={`${title} screen`}>{React.createElement(SCREENS[id])}</Phone>
                <h3 className="mt-5 w-[15.5rem] text-xl font-bold" style={{ color: '#fff' }}>{title}</h3>
                <p className="mt-1 w-[15.5rem] leading-snug" style={{ color: '#d5eeea' }}>{text}</p>
            </li>
        ))}
    </ul>
);

export default AppScreens;
