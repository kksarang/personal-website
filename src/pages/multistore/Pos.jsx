import React from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import PosDemo from '../../components/MultiStore/PosDemo';
import PosTrades from '../../components/MultiStore/PosTrades';
import Payoff from '../../components/MultiStore/Payoff';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/multistoreSaas';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';
import { counters, hotelDoes, posDoes, posHardware, posModes, posSteps, roomBill } from '../../data/multistorePos';
import { inr } from '../../data/multistorePricing';

const ORDER = `${M}/order?for=grocery&with=pos,orders,approvals,branches,stock,sales,invoices`;
const FAQS = [
    ['Is the POS ready to install?', 'The demo on this page works in your browser. Your own POS, for a tablet, the web or Windows, is built for your business, with your items, bill format, tax and printer. One counter is included in every plan. We agree the date in writing before you pay.'],
    ['Which businesses can use it?', `The demo has ${counters.length} kinds, from hotels and supermarkets to clinics, schools and factories. If yours is not here, send us your price list and we set up a sample counter for you.`],
    ['Can a hotel put restaurant bills on the room?', 'Yes, that is part of the hotel plan. Food, laundry, trips and other services go on the room, and the guest pays one bill at check-out. It is built to order with your rooms and rates.'],
    ['Can I use the POS without the other apps?', 'Yes. Start with one counter. Branch orders, stock and staff can be added later on the same account.'],
    ['Will it work without internet?', 'We build the counter to keep billing when the internet drops and to send the bills when it returns. We test this with you before you start.'],
    ['Can we keep our present barcode labels?', 'Usually, yes. Send us a few labels and your item list, and we check them.'],
    ['Can we move items from our old billing software?', 'If it can export to Excel, we can bring in items and prices. Old bills are looked at case by case.'],
];

export default function Pos() {
    const [params] = useSearchParams();
    const { key } = useLocation();
    return (
        <>
            <PageTop title="One POS for hotels, shops and every business" text="The same counter on a tablet, the web and Windows. Bill goods, food, services, rooms and time, and see every branch as the owner.">
                <a href="#try" className="ex-btn ex-btn--primary">Make a test bill</a><Btn to={ORDER} variant="ghost">Ask for a POS</Btn>
            </PageTop>
            <Section id="try">
                <SectionHead title="Try the counter" text={`${counters.length} kinds of business. Pick yours, add items, keep a second bill open and take the payment.`} />
                <div className="mt-10"><PosDemo key={key} start={params.get('for') || 'hotel'} /></div>
            </Section>
            <Payoff title="What this POS does for your business" items={payoff.pos} link={[`${M}/pricing`, 'See what it costs']} note="One POS counter is included in every plan. We build it for your business and agree the date before you pay." />
            <Section id="businesses">
                <SectionHead title="Find your counter" text="Each one opens with its own bills and sample items." />
                <div className="mt-10"><PosTrades /></div>
            </Section>
            <Section id="hotel">
                <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
                    <div>
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Hotels: the whole stay on one bill</h2>
                        <p className="mt-4 max-w-xl text-lg text-ex-muted">Every counter in the hotel adds to the room. The guest pays once, at check-out.</p>
                        <dl className="mt-8 border-t-2 border-ex-ink">{hotelDoes.map(([name, text]) => <div key={name} className="grid gap-x-6 border-b border-ex-line py-4 sm:grid-cols-[14rem_1fr]"><dt className="text-lg font-bold">{name}</dt><dd className="text-lg text-ex-muted">{text}</dd></div>)}</dl>
                        <p className="mt-4 text-ex-muted">Built to order with your rooms and rates.</p>
                    </div>
                    <div className="ms-light self-center rounded-2xl border border-ex-line p-6 sm:p-8" style={{ background: '#fff' }}>
                        <h3 className="text-2xl font-bold">Room 204</h3><p className="text-ex-muted">Sample bill at check-out</p>
                        <ul className="mt-5">{roomBill.map(([from, what, amount]) => <li key={what} className="flex justify-between gap-4 border-t border-ex-line py-3 text-lg"><span><b className="block font-semibold">{what}</b><span className="text-ex-muted">{from}</span></span><span className="tabular-nums">{inr(amount)}</span></li>)}</ul>
                        <p className="flex items-baseline justify-between border-t-2 border-ex-ink pt-4 text-lg">To pay <b className="ex-display text-4xl tabular-nums">{inr(roomBill.reduce((n, r) => n + r[2], 0))}</b></p>
                    </div>
                </div>
            </Section>
            <Section>
                <SectionHead title="Tablet, web, Windows or phone" text="One account, one item list and the same look. Mix them as you like." />
                <dl className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{posModes.map(([name, text, best]) => <div key={name} className="border-t-2 border-ex-ink pt-5"><dt className="text-2xl font-bold">{name}</dt><dd className="mt-2 text-lg text-ex-muted">{text}</dd><dd className="mt-4"><span className="text-ex-muted">Good for: </span>{best}</dd></div>)}</dl>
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
                <SectionHead title="What you need at the counter" text="Hardware is not part of our price. You buy it where you like." />
                <dl className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-14">{posHardware.map(([name, text]) => <div key={name} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About the POS</h2><div className="lg:col-span-8"><Faqs items={FAQS} /></div></div>
            </Section>
        </>
    );
}
