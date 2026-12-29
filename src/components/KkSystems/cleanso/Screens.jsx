import React from 'react';
import { Bike, Check, ChevronRight, MapPin, QrCode, Shirt, Star } from 'lucide-react';
import { journey, ORDER_ID } from '../../../data/cleanso';

/* Illustrated product screens. Colours are Cleanso's own, so they stay fixed in both site themes. */
const T = { ink: '#12302d', muted: '#4f6a67', line: '#dbe7e5', teal: '#0f6f67', soft: '#e3f2f0', bg: '#f6faf9' };
const STAGES = ['Booked', 'Picked up', 'Tagged', 'Washing', 'On the way', 'Delivered'];

const Phone = ({ label, children, className = '' }) => (
    <div role="img" aria-label={label} className={`w-[15.5rem] shrink-0 overflow-hidden rounded-[1.9rem] border-[6px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] ${className}`} style={{ borderColor: '#14201f', background: T.bg, color: T.ink }}>
        <div aria-hidden="true" className="flex h-[27rem] flex-col text-[0.8125rem] leading-snug">{children}</div>
    </div>
);

const Bar = ({ children }) => (
    <div className="mt-auto p-3">
        <div className="rounded-xl py-2.5 text-center text-sm font-semibold" style={{ background: T.teal, color: '#fff' }}>{children}</div>
    </div>
);

const Top = ({ title, sub }) => (
    <div className="px-4 pb-3 pt-4" style={{ background: T.teal, color: '#fff' }}>
        <p className="text-base font-bold">{title}</p>
        <p style={{ color: '#cdeae6' }}>{sub}</p>
    </div>
);

const RouteMap = ({ progress }) => (
    <svg viewBox="0 0 230 120" className="block w-full shrink-0" style={{ background: '#e6efed' }}>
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

export const CustomerPhone = ({ step, className }) => (
    <Phone label={`Customer app: ${journey[step].customer}`} className={className}>
        {step === 0 ? <BookingBody /> : (
            <>
                <Top title={step === 5 ? 'All done' : STAGES[step]} sub={`Order ${ORDER_ID}`} />
                {step === 1 || step === 4 ? <RouteMap progress={0.62} /> : null}
                <ol className="space-y-2.5 p-4">
                    {STAGES.map((s, i) => (
                        <li key={s} className="flex items-center gap-3" style={{ color: i <= step ? T.ink : '#7d9390' }}>
                            <span className="grid h-5 w-5 place-items-center rounded-full border-2" style={{ borderColor: i <= step ? T.teal : '#c2d3d0', background: i <= step ? T.teal : '#fff', color: '#fff' }}>
                                {i <= step ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                            </span>
                            <span className={i === step ? 'font-bold' : ''}>{s}</span>
                        </li>
                    ))}
                </ol>
                {step === 5 ? (
                    <div className="mx-4 flex gap-1" style={{ color: '#d98e04' }}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-6 w-6 fill-current" />)}</div>
                ) : null}
                <Bar>{step === 5 ? 'Order again' : step >= 2 ? 'Pay ₹780' : 'Contact rider'}</Bar>
            </>
        )}
    </Phone>
);

export const RiderPhone = ({ step, className }) => {
    const delivery = step >= 4;
    const active = step === 1 || step === 4;
    return (
        <Phone label={`Rider app: ${journey[step].rider}`} className={className}>
            <Top title={active ? (delivery ? 'Deliver now' : 'Collect now') : step === 2 ? 'Hand over' : 'Your jobs'} sub={step === 5 ? 'Job closed' : 'Online'} />
            {active ? (
                <>
                    <RouteMap progress={0.45} />
                    <div className="space-y-2.5 p-4">
                        <p className="flex items-center gap-2 font-semibold"><MapPin className="h-4 w-4" style={{ color: '#e2571b' }} />Kakkanad, Kochi</p>
                        <p style={{ color: T.muted }}>{delivery ? '1 bag, 11 pieces' : '1 bag to collect'}</p>
                        <p style={{ color: T.muted }}>Order {ORDER_ID}</p>
                    </div>
                    <Bar>{delivery ? 'Mark delivered' : 'Scan bag'}</Bar>
                </>
            ) : step === 2 ? (
                <>
                    <div className="grid flex-1 place-items-center"><QrCode className="h-32 w-32" strokeWidth={1.3} /></div>
                    <p className="px-6 text-center" style={{ color: T.muted }}>Show this code at the counter for {ORDER_ID}.</p>
                    <Bar>Bag handed over</Bar>
                </>
            ) : (
                <>
                    <div className="space-y-2 p-3">
                        {[['Pickup', 'Edappally', '10:15'], ['Delivery', 'Vyttila', '11:00'], ['Pickup', 'Palarivattom', '11:40']].map(([k, a, t]) => (
                            <div key={a} className="flex items-center gap-2.5 rounded-xl border bg-white p-3" style={{ borderColor: T.line }}>
                                <Bike className="h-5 w-5" style={{ color: T.teal }} />
                                <span className="flex-1"><b className="block font-semibold">{k}</b><span style={{ color: T.muted }}>{a}</span></span>
                                <span>{t}</span>
                                <ChevronRight className="h-4 w-4" style={{ color: T.muted }} />
                            </div>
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
