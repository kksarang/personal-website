import React from 'react';
import { Check, Search } from 'lucide-react';
import ProjectVisual from '../ProjectVisual';
import { BrowserFrame, PhoneFrame } from '../kit';

/* Illustrations for each service. Colours are fixed, so they look the same in both site themes. */
const INK = '#17191b';
const GREY = '#59616a';
const LINE = '#e1e4e7';

const Panel = ({ color, label, children, className = '' }) => (
    <div role="img" aria-label={label} className={`flex min-h-[19rem] items-center justify-center overflow-hidden rounded-2xl p-5 text-[0.9375rem] sm:min-h-[26rem] sm:p-10 ${className}`} style={{ background: color, color: INK }}>
        <div aria-hidden="true" className="w-full max-w-[36rem]">{children}</div>
    </div>
);
const Sheet = ({ children, className = '', style }) => <div className={`rounded-xl bg-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] ${className}`} style={style}>{children}</div>;
const Code = ({ children }) => <pre className="overflow-hidden rounded-xl p-4 text-[0.8125rem] leading-relaxed shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)] sm:p-5 sm:text-[0.875rem]" style={{ background: '#101a24', color: '#d5e2ee', fontFamily: "'IBM Plex Mono', monospace" }}>{children}</pre>;

const Backend = () => (
    <Panel color="#1d4a6e" label="An API request from an app being saved as a row in a database table">
        <Code>{'POST /api/orders\n{\n  "customer": "Anu",\n  "service": "Dry clean",\n  "pickup": "10:00"\n}'}</Code>
        <div className="mx-auto h-6 w-px" style={{ background: '#a9c8df' }} />
        <Sheet className="overflow-hidden">
            <div className="grid grid-cols-[4rem_1fr_1fr_4rem] gap-2 px-4 py-2.5 font-semibold" style={{ background: '#e7eff6' }}><span>id</span><span>customer</span><span>service</span><span>pickup</span></div>
            {[['2046', 'Joseph', 'Ironing', '09:30'], ['2047', 'Hotel Bay', 'Linen', '09:45'], ['2048', 'Anu', 'Dry clean', '10:00']].map((r, i) => <div key={r[0]} className="grid grid-cols-[4rem_1fr_1fr_4rem] gap-2 border-t px-4 py-2.5" style={{ borderColor: LINE, background: i === 2 ? '#fff3d6' : '#fff', fontWeight: i === 2 ? 600 : 400 }}>{r.map((c) => <span key={c}>{c}</span>)}</div>)}
        </Sheet>
    </Panel>
);

const Seo = () => (
    <Panel color="#23603f" label="A search results page with your business listed first and visits rising over six months, sample data">
        <Sheet className="p-4 sm:p-6">
            <p className="flex items-center gap-3 rounded-full border px-4 py-2.5" style={{ borderColor: LINE }}><Search className="h-4 w-4" />laundry pickup near me</p>
            <div className="mt-5 border-l-4 pl-4" style={{ borderColor: '#23603f' }}>
                <p style={{ color: GREY }}>yourbusiness.in</p>
                <p className="text-lg font-bold" style={{ color: '#1a4fc4' }}>Your business, open until 9 pm</p>
                <p style={{ color: GREY }}>Free pickup in Kakkanad. See prices and book a time.</p>
            </div>
            {[70, 55].map((w) => <div key={w} className="mt-5 pl-5"><span className="block h-3 rounded" style={{ width: `${w}%`, background: '#d9dee3' }} /><span className="mt-2 block h-2.5 rounded" style={{ width: `${w + 22}%`, background: '#edf0f2' }} /></div>)}
        </Sheet>
        <div className="relative ml-auto mt-[-1rem] w-[62%] rounded-xl p-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]" style={{ background: '#f7c948' }}>
            <p className="font-semibold">Visits from search</p>
            <div className="mt-3 flex h-14 items-end gap-2">{[18, 24, 33, 47, 66, 100].map((h) => <span key={h} className="flex-1 rounded-t" style={{ height: `${h}%`, background: '#17191b' }} />)}</div>
        </div>
    </Panel>
);

const Ads = () => (
    <Panel color="#54307a" label="A sample report comparing enquiries and cost for each marketing channel">
        <Sheet className="p-5 sm:p-7">
            <div className="flex items-baseline justify-between"><p className="text-xl font-bold">Where enquiries came from</p><p style={{ color: GREY }}>Sample</p></div>
            {[['Google Ads', 48, '₹210'], ['Search (SEO)', 36, '₹90'], ['Instagram', 27, '₹260'], ['Facebook', 14, '₹310']].map(([n, v, c]) => (
                <div key={n} className="mt-5 grid grid-cols-[1fr_auto] gap-x-4">
                    <p className="font-semibold">{n}</p><p><b>{v}</b> <span style={{ color: GREY }}>at {c} each</span></p>
                    <div className="col-span-2 mt-1.5 h-2.5 rounded-full" style={{ background: '#eee8f4' }}><div className="h-full rounded-full" style={{ width: `${v * 2}%`, background: '#7b46b3' }} /></div>
                </div>
            ))}
        </Sheet>
    </Panel>
);

const POSTS = [['#f7c948', 'New\nmenu'], ['#17324d', 'Behind\nthe scenes'], ['#e8f0ea', 'Customer\nstory'], ['#e2571b', 'Weekend\noffer'], ['#f3e4d7', 'How we\nmake it'], ['#1f6f5c', 'Meet\nthe team']];
const Social = () => (
    <Panel color="#b43a62" label="A monthly content plan with six social media posts">
        <Sheet className="p-4 sm:p-6">
            <div className="flex items-baseline justify-between"><p className="text-xl font-bold">June content plan</p><p style={{ color: GREY }}>Sample</p></div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">{POSTS.map(([bg, t], i) => (
                <div key={t}>
                    <p className="ex-display flex aspect-square items-end whitespace-pre-line rounded-lg p-2.5 text-[0.9375rem] font-bold leading-tight sm:p-3.5 sm:text-xl" style={{ background: bg, color: i % 5 === 1 || i === 3 || i === 5 ? '#fff' : INK }}>{t}</p>
                    <p className="mt-1.5" style={{ color: GREY }}>{['Mon 3', 'Wed 5', 'Fri 7', 'Sat 8', 'Tue 11', 'Thu 13'][i]}</p>
                </div>
            ))}</div>
        </Sheet>
    </Panel>
);

const Flower = ({ fill, eye, className }) => (
    <svg viewBox="0 0 100 100" className={className}>{[0, 45, 90, 135].map((a) => <ellipse key={a} cx="50" cy="50" rx="13" ry="42" fill={fill} transform={`rotate(${a} 50 50)`} />)}<circle cx="50" cy="50" r="12" fill={eye} /></svg>
);
const Logo = () => (
    <Panel color="#f0b429" label="Brand sheet for a sample bakery, with logo, app icon, colours and lettering">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <Sheet className="col-span-2 flex items-center gap-4 p-5 sm:p-8"><Flower fill="#d1490f" eye="#fff" className="h-14 w-14 shrink-0 sm:h-20 sm:w-20" /><p className="ex-display text-2xl font-extrabold leading-none sm:text-4xl">Marigold<br />Bakery</p></Sheet>
            <div className="grid place-items-center rounded-xl p-4" style={{ background: '#d1490f' }}><Flower fill="#fff" eye="#d1490f" className="h-16 w-16 sm:h-24 sm:w-24" /></div>
            <div className="grid place-items-center rounded-xl p-4" style={{ background: '#2b1a12' }}><Flower fill="#f0b429" eye="#2b1a12" className="h-12 w-12 sm:h-16 sm:w-16" /></div>
            <Sheet className="grid place-items-center p-4"><p className="ex-display text-5xl font-extrabold sm:text-6xl">Aa</p></Sheet>
            <Sheet className="grid grid-cols-2 gap-1.5 p-3">{['#d1490f', '#f0b429', '#2b1a12', '#fbe9d0'].map((c) => <span key={c} className="min-h-9 rounded-md" style={{ background: c }} />)}</Sheet>
        </div>
    </Panel>
);

const UiDev = () => (
    <Panel color="#33429b" label="Component code beside the working buttons and form it produces">
        <Code>{'<Button tone="primary">\n  Book a pickup\n</Button>'}</Code>
        <Sheet className="ml-auto mt-4 w-[88%] p-5 sm:p-7">
            <div className="flex flex-wrap gap-2.5">
                <span className="rounded-lg px-4 py-2.5 font-semibold" style={{ background: '#33429b', color: '#fff' }}>Book a pickup</span>
                <span className="rounded-lg border px-4 py-2.5 font-semibold" style={{ borderColor: '#33429b', color: '#33429b' }}>See prices</span>
                <span className="rounded-lg px-4 py-2.5 font-semibold" style={{ background: '#e6e8ec', color: GREY }}>Saving</span>
            </div>
            <p className="mt-5 font-semibold">Phone number</p>
            <p className="mt-1.5 rounded-lg border-2 px-4 py-2.5" style={{ borderColor: '#c02636' }}>98470</p>
            <p className="mt-1.5" style={{ color: '#c02636' }}>Enter all 10 digits</p>
        </Sheet>
    </Panel>
);

const Ux = () => (
    <Panel color="#efb8a2" label="A wireframe of a wallet app beside the finished screen">
        <div className="flex justify-center gap-5 sm:gap-10">
            <div className="flex w-32 flex-col gap-2 rounded-[1.6rem] border-[5px] border-dashed bg-white p-3 sm:w-44" style={{ borderColor: INK }}>
                <span className="mx-auto h-2.5 w-1/2 rounded" style={{ background: INK }} />
                <span className="h-[26%] rounded-lg" style={{ background: '#cdd2d7' }} />
                <span className="h-7 rounded-lg" style={{ background: '#e6e9ec' }} />
                <span className="grid grid-cols-4 gap-1.5">{[1, 2, 3, 4].map((n) => <span key={n} className="aspect-square rounded-full" style={{ background: '#cdd2d7' }} />)}</span>
                <span className="mt-1 h-2.5 w-2/3 rounded" style={{ background: INK }} />
                {[1, 2, 3].map((n) => <span key={n} className="h-7 rounded-lg" style={{ background: '#e6e9ec' }} />)}
            </div>
            <div className="w-32 sm:w-44"><PhoneFrame src="/assets/work/activity.webp" alt="" /></div>
        </div>
        <div className="mt-4 flex justify-center gap-5 text-center font-semibold sm:gap-10"><span className="w-32 sm:w-44">Wireframe</span><span className="w-32 sm:w-44">Finished screen</span></div>
    </Panel>
);

const Care = () => (
    <Panel color="#3d4f5c" label="A sample monthly care report with completed checks">
        <Sheet className="p-5 sm:p-7">
            <div className="flex items-baseline justify-between"><p className="text-xl font-bold">This month’s care report</p><p style={{ color: GREY }}>Sample</p></div>
            <ul className="mt-4">{[['Libraries updated', '12 packages'], ['Backup restored in a test', 'Done'], ['Slowest page', '3.1 s to 1.4 s'], ['Crash fixed on Android 15', 'Released'], ['Certificate renewed', 'Valid 90 days']].map(([a, b]) => (
                <li key={a} className="flex items-center gap-3 border-t py-3" style={{ borderColor: LINE }}><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ background: '#dcefe4', color: '#067245' }}><Check className="h-4 w-4" /></span><span className="flex-1 font-semibold">{a}</span><span className="text-right" style={{ color: GREY }}>{b}</span></li>
            ))}</ul>
        </Sheet>
    </Panel>
);

const Erp = () => (
    <Panel color="#1f3a5f" label="ERP analytics dashboard, demo with sample data"><BrowserFrame src="/assets/work/erp-analytics.webp" alt="" url="ERP demo" /></Panel>
);

const project = (slug, title) => () => <ProjectVisual slug={slug} title={title} />;

const VISUALS = {
    'saas-product-development': project('cleanso', 'Cleanso'),
    'mobile-app-development': project('duotrack', 'DuoTrack'),
    'website-development': project('hn-perfumes', 'HN Perfumes'),
    'backend-development': Backend,
    'erp-development': Erp,
    'ui-ux-design': Ux,
    'ui-development': UiDev,
    'logo-design-branding': Logo,
    'digital-marketing': Ads,
    'social-media-marketing': Social,
    'seo-services': Seo,
    support: Care,
};

const ServiceVisual = ({ id }) => (VISUALS[id] ? React.createElement(VISUALS[id]) : null);

export default ServiceVisual;
