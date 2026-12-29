import React from 'react';
import { Bike, Check, Clock, MapPin, Phone as PhoneIcon, QrCode, Shirt, Star, Wallet } from 'lucide-react';
import { journey, ORDER_ID } from '../../../data/cleanso';
import { STAGES, T } from './theme';

/* Illustrated product screens */

export const Phone = ({ label, children, className = '' }) => (
    <div role="img" aria-label={label} className={`w-[15.5rem] shrink-0 overflow-hidden rounded-[1.9rem] border-[6px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] ${className}`} style={{ borderColor: '#14201f', background: T.bg, color: T.ink }}>
        <div aria-hidden="true" className="flex h-[27rem] flex-col text-[0.8125rem] leading-snug">{children}</div>
    </div>
);

export const Bar = ({ children }) => (
    <div className="mt-auto shrink-0 p-3">
        <div className="rounded-xl py-2.5 text-center text-sm font-semibold" style={{ background: T.teal, color: '#fff' }}>{children}</div>
    </div>
);

export const Top = ({ title, sub }) => (
    <div className="shrink-0 px-4 pb-3 pt-4" style={{ background: T.teal, color: '#fff' }}>
        <p className="text-base font-bold">{title}</p>
        <p style={{ color: '#cdeae6' }}>{sub}</p>
    </div>
);

export const RouteMap = ({ progress, short = false }) => (
    <svg viewBox="0 0 230 120" preserveAspectRatio="xMidYMid slice" className={`block w-full shrink-0 ${short ? 'h-[5.5rem]' : ''}`} style={{ background: '#e6efed' }}>
        <g stroke="#fff" strokeWidth="9" fill="none">
            <path d="M-5 32H235M-5 88H235M48 -5V125M126 -5V125M196 -5V125" />
        </g>
        <path d="M22 88H126V32H208" pathLength="1" stroke="#a9c9c5" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M22 88H126V32H208" pathLength="1" stroke={T.teal} strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray={`${progress} 1`} style={{ transition: 'stroke-dasharray .7s ease-out' }} />
        <circle cx="22" cy="88" r="7" fill={T.ink} />
        <circle cx="208" cy="32" r="7" fill="#e2571b" />
    </svg>
);

const BookingBody = () => (
    <>
        <Top title="Good morning, Anu" sub="Pickup from Kakkanad" />
        <div className="space-y-2 p-3">
            {[['Wash and fold', '6 kg', '₹480'], ['Shirts, ironed', '4', '₹80'], ['Saree, dry clean', '1', '₹220']].map(([n, q, p]) => (
                <div key={n} className="flex items-center gap-2.5 rounded-xl border bg-white p-2.5" style={{ borderColor: T.line }}>
                    <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: T.soft, color: T.teal }}><Shirt className="h-4 w-4" /></span>
                    <span className="flex-1"><b className="block font-semibold">{n}</b><span style={{ color: T.muted }}>{q}</span></span>
                    <b>{p}</b>
                </div>
            ))}
            <p className="pt-1 font-semibold">Pickup slot</p>
            <div className="grid grid-cols-3 gap-1.5 text-center">
                {['8 to 10', '10 to 12', '4 to 6'].map((s, i) => (
                    <span key={s} className="rounded-lg border py-2 font-medium" style={i === 1 ? { background: T.teal, borderColor: T.teal, color: '#fff' } : { borderColor: T.line, background: '#fff' }}>{s}</span>
                ))}
            </div>
        </div>
        <Bar>Book pickup, ₹780</Bar>
    </>
);

const Row = ({ icon, title, sub, end, on }) => (
    <div className="flex items-center gap-2.5 rounded-xl border p-2" style={{ borderColor: on ? T.teal : T.line, background: on ? T.soft : '#fff' }}>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ background: on ? '#fff' : T.soft, color: T.teal }}>{React.createElement(icon, { className: 'h-4 w-4' })}</span>
        <span className="min-w-0 flex-1"><b className="block truncate font-semibold">{title}</b><span className="block truncate" style={{ color: T.muted }}>{sub}</span></span>
        {end ? <b className="shrink-0">{end}</b> : null}
    </div>
);
const Stats = ({ items }) => (
    <div className="grid grid-cols-3 gap-1.5 text-center">
        {items.map(([v, l]) => <div key={l} className="rounded-xl border bg-white py-1.5" style={{ borderColor: T.line }}><b className="block text-sm">{v}</b><span className="text-xs" style={{ color: T.muted }}>{l}</span></div>)}
    </div>
);
const NOTE = [null, [Clock, 'Rahul arrives in 8 min', 'Pickup slot 10 to 12'], [Shirt, '11 pieces counted', 'All tagged at the store'], [Clock, 'Ready tomorrow, 6 pm', 'Wash in progress'], [Clock, 'Arriving in 12 min', 'Rahul has your bag'], [Wallet, '₹780 paid by UPI', 'Receipt sent']];

export const CustomerPhone = ({ step, className }) => {
    const moving = step === 1 || step === 4;
    return (
        <Phone label={`Customer app: ${journey[step].customer}`} className={className}>
            {step === 0 ? <BookingBody /> : (
                <>
                    <Top title={step === 5 ? 'All done' : STAGES[step]} sub={`Order ${ORDER_ID}`} />
                    {moving ? <RouteMap progress={0.62} short /> : null}
                    <div className="p-3 pb-0"><Row icon={NOTE[step][0]} title={NOTE[step][1]} sub={NOTE[step][2]} on /></div>
                    <ol className={`grid px-4 py-3 ${moving ? 'grid-flow-col grid-cols-2 grid-rows-3 gap-x-2 gap-y-2 text-xs' : 'gap-y-1.5'}`}>
                        {STAGES.map((s, i) => (
                            <li key={s} className="flex items-center gap-2" style={{ color: i <= step ? T.ink : '#5f7774' }}>
                                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border-2" style={{ borderColor: i <= step ? T.teal : '#c2d3d0', background: i <= step ? T.teal : '#fff', color: '#fff' }}>
                                    {i <= step ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                                </span>
                                <span className={i === step ? 'font-bold' : ''}>{s}</span>
                            </li>
                        ))}
                    </ol>
                    {step === 5 ? (
                        <div className="mx-4 flex gap-1" style={{ color: '#d98e04' }}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-5 w-5 fill-current" />)}</div>
                    ) : null}
                    <Bar>{step === 5 ? 'Order again' : step >= 2 ? 'Pay ₹780' : 'Contact rider'}</Bar>
                </>
            )}
        </Phone>
    );
};

export const RiderPhone = ({ step, className }) => {
    const delivery = step >= 4;
    const active = step === 1 || step === 4;
    return (
        <Phone label={`Rider app: ${journey[step].rider}`} className={className}>
            <Top title={active ? (delivery ? 'Deliver now' : 'Collect now') : step === 2 ? 'Hand over' : 'Your jobs'} sub={step === 5 ? 'Job closed' : active ? `${ORDER_ID}, 1.8 km away` : 'Online, Kakkanad route'} />
            {active ? (
                <>
                    <RouteMap progress={0.45} short />
                    <div className="space-y-1.5 p-3 pb-0">
                        <Row icon={MapPin} title="Flat 4B, Kakkanad" sub="Gate 2, ask for the lift" />
                        <Row icon={PhoneIcon} title="Call Anu" sub={delivery ? '1 bag, 11 pieces' : '1 bag to collect'} />
                        <Row icon={delivery ? Wallet : Clock} title={delivery ? 'Collect ₹780' : 'Slot 10 to 12'} sub={delivery ? 'Cash or UPI' : 'On time'} end={delivery ? 'Due' : '8 min'} on />
                    </div>
                    <Bar>{delivery ? 'Mark delivered' : 'Scan bag'}</Bar>
                </>
            ) : step === 2 ? (
                <>
                    <div className="mx-3 mt-3 grid flex-1 place-items-center rounded-2xl border bg-white" style={{ borderColor: T.line }}><QrCode className="h-28 w-28" strokeWidth={1.3} /></div>
                    <div className="space-y-1.5 p-3 pb-0">
                        <Row icon={Check} title={ORDER_ID} sub="Scanned at counter 1" on />
                        <Row icon={QrCode} title="CL-2049" sub="Next bag to scan" />
                    </div>
                    <Bar>Bag handed over</Bar>
                </>
            ) : (
                <>
                    <div className="space-y-1.5 p-3 pb-0">
                        <Stats items={[[step === 5 ? '6' : '4', 'Done'], ['3', 'Left'], ['₹612', 'Cash']]} />
                        {[['Pickup, 2.1 km', 'Edappally', '10:15'], ['Delivery, ₹340', 'Vyttila', '11:00'], ['Pickup, 3.4 km', 'Palarivattom', '11:40']].map(([k, a, t], i) => (
                            <Row key={a} icon={Bike} title={k} sub={a} end={t} on={!i} />
                        ))}
                    </div>
                    <Bar>{step === 5 ? 'Next job' : 'Start first job'}</Bar>
                </>
            )}
        </Phone>
    );
};

const OTHERS = [['CL-2041', 5], ['CL-2043', 4], ['CL-2044', 3], ['CL-2045', 3], ['CL-2046', 2], ['CL-2047', 1]];

export const StoreConsole = ({ step, className = '' }) => (
    <div role="img" aria-label={`Store console: ${journey[step].store}`} className={`overflow-hidden rounded-xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] ${className}`} style={{ background: T.bg, color: T.ink }}>
        <div aria-hidden="true" className="text-[0.8125rem]">
            <div className="flex items-center justify-between px-4 py-3" style={{ background: '#14201f', color: '#fff' }}>
                <b className="text-sm">Cleanso store console</b>
                <span style={{ color: '#b9cfcc' }}>Sample data</span>
            </div>
            <div className="grid grid-cols-4 border-b" style={{ borderColor: T.line }}>
                {[['Orders', '42'], ['Pickups', '9'], ['Ready', '14'], ['Sales', '₹18,460']].map(([l, v]) => (
                    <div key={l} className="px-3 py-3 sm:px-4"><p style={{ color: T.muted }}>{l}</p><p className="text-base font-bold sm:text-lg">{v}</p></div>
                ))}
            </div>
            <div className="grid grid-cols-3 gap-2 p-3 sm:grid-cols-6">
                {STAGES.map((s, i) => (
                    <div key={s} className="min-h-[7rem] rounded-lg p-2" style={{ background: i === step ? T.soft : '#edf3f2' }}>
                        <p className="mb-2 truncate font-semibold">{s}</p>
                        {i === step ? <p className="mb-1.5 rounded-md px-1.5 py-1.5 font-bold" style={{ background: T.teal, color: '#fff' }}>{ORDER_ID}</p> : null}
                        {OTHERS.filter(([, at]) => at === i).map(([id]) => (
                            <p key={id} className="mb-1.5 rounded-md border bg-white px-1.5 py-1.5" style={{ borderColor: T.line }}>{id}</p>
                        ))}
                    </div>
                ))}
            </div>
            <div className="border-t p-4" style={{ borderColor: T.line }}>
                <p className="flex flex-wrap justify-between gap-2 text-sm"><b>Order {ORDER_ID}</b><b style={{ color: T.teal }}>{STAGES[step]}</b></p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full" style={{ background: '#d3e2df' }}>
                    <div className="h-full rounded-full" style={{ width: `${((step + 1) / STAGES.length) * 100}%`, background: T.teal, transition: 'width .5s ease-out' }} />
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
                    {[
                        ['Customer', 'Anu, Kakkanad'],
                        ['Pieces', step >= 2 ? '11, all tagged' : 'Counted at store'],
                        ['Rider', step >= 1 ? 'Rahul' : 'Not assigned'],
                        ['Payment', step >= 5 ? '₹780, paid' : '₹780, due'],
                    ].map(([l, v]) => <div key={l}><dt style={{ color: T.muted }}>{l}</dt><dd className="font-semibold">{v}</dd></div>)}
                </dl>
            </div>
        </div>
    </div>
);
