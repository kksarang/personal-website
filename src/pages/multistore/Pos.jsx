import React from 'react';
import { Link } from 'react-router-dom';
import PosDemo from '../../components/MultiStore/PosDemo';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';
import { posDoes, posHardware, posModes, posSteps } from '../../data/multistorePos';
import { businessTypes } from '../../data/multistoreActivities';

const ORDER = `${M}/order?for=grocery&with=pos,orders,approvals,branches,stock,sales,invoices`;
const FAQS = [
    ['Is the POS ready to install?', 'The demo on this page works in your browser. The installed POS for Windows or a tablet is built for your business, with your items, bill format, tax and printer. One counter is included in every plan. We agree the date in writing before you pay.'],
    ['Can I use the POS without the other apps?', 'Yes. Start with one counter. Branch orders, stock and staff can be added later on the same account.'],
    ['Will it work without internet?', 'We build the counter to keep billing when the internet drops and to send the bills when it returns. We test this with you before you start.'],
    ['Can we keep our present barcode labels?', 'Usually, yes. Send us a few labels and your item list, and we check them.'],
    ['Can we move items from our old billing software?', 'If it can export to Excel, we can bring in items and prices. Old bills are looked at case by case.'],
];

export default function Pos() {
    return (
        <>
            <PageTop title="POS billing for a tablet or Windows" text="Bill customers at the counter, order stock from the same screen, and see every branch as the owner. For goods, food, services, rooms and time.">
                <a href="#try" className="ex-btn ex-btn--primary">Make a test bill</a><Btn to={ORDER} variant="ghost">Ask for a POS</Btn>
            </PageTop>
            <Section id="try">
                <SectionHead title="Try the counter" text="Pick a business. Add items, keep a second bill open, give a discount and take the payment." />
                <div className="mt-10"><PosDemo start="restaurant" /></div>
            </Section>
            <Section>
                <SectionHead title="Tablet, Windows or phone" text="One account and one item list. Mix them as you like." />
                <dl className="mt-10 grid gap-10 md:grid-cols-3">{posModes.map(([name, text, best]) => <div key={name} className="border-t-2 border-ex-ink pt-5"><dt className="text-2xl font-bold">{name}</dt><dd className="mt-2 text-lg text-ex-muted">{text}</dd><dd className="mt-4"><span className="text-ex-muted">Good for: </span>{best}</dd></div>)}</dl>
            </Section>
            <Section>
                <SectionHead title="From one sale to the whole business" />
                <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">{posSteps.map(([name, text], i) => <li key={name} className="border-t-2 border-ex-ink pt-5"><h3 className="text-xl font-bold">{i + 1}. {name}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p></li>)}</ol>
            </Section>
            <Section>
                <SectionHead title="What we build into your POS" text="You choose from this list. It goes into your written plan with the date." />
                <dl className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-14">{posDoes.map(([name, text]) => <div key={name} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
            <Section>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">What you need at the counter</h2>
                        <dl className="mt-8 border-t-2 border-ex-ink">{posHardware.map(([name, text]) => <div key={name} className="grid gap-x-6 border-b border-ex-line py-4 sm:grid-cols-[12rem_1fr]"><dt className="text-lg font-bold">{name}</dt><dd className="text-lg text-ex-muted">{text}</dd></div>)}</dl>
                        <p className="mt-4 text-ex-muted">Hardware is not part of our price. You buy it where you like.</p>
                    </div>
                    <div>
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Counters it suits</h2>
                        <ul className="mt-8 grid border-t-2 border-ex-ink sm:grid-cols-2 sm:gap-x-8">{businessTypes.filter((b) => b.picks.includes('pos') && b.id !== 'other').map((b) => <li key={b.id} className="border-b border-ex-line"><Link to={`${M}/activities?for=${b.id}#plan`} className="flex min-h-12 items-center py-2 text-lg font-semibold hover:text-ex-accent-text">{b.name}</Link></li>)}</ul>
                    </div>
                </div>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About the POS</h2><div className="lg:col-span-8"><Faqs items={FAQS} /></div></div>
            </Section>
        </>
    );
}
