import React from 'react';
import GarmentCounter from '../../components/KkSystems/cleanso/GarmentCounter';
import Payoff from '../../components/MultiStore/Payoff';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/cleanso';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { activity, C, featureGroups } from '../../data/cleanso';

const HOW = [['Find the customer', 'By phone number. Their washing notes and balance come up.'], ['Add the garments', 'Prices fill in from your list, for each service.'], ['Print bill and tags', 'A receipt for the customer and a tag for each piece.'], ['Send it to the floor', 'The order is on the board with its due time.']];
const counter = featureGroups[0][2];

export default function Counter() {
    return (
        <>
            <PageTop title="A counter made for laundry, not for a shop" text="Garments, services, tags, due dates and part payments. On a tablet, a counter PC or any browser.">
                <a href="#try" className="ex-btn ex-btn--primary">Make a test bill</a><Btn to={`${C}/pricing`} variant="ghost">See the price</Btn>
            </PageTop>
            <Section id="try">
                <SectionHead title="Make a bill" text="Switch the service, turn on express, try the hotel rate." />
                <div className="mt-10"><GarmentCounter /></div>
                <p className="mt-4 text-ex-muted">Sample prices. Nothing you enter is saved.</p>
            </Section>
            <Payoff title="What the counter fixes" items={payoff.counter} link={[`${C}/pricing`, 'See what it costs']} note="Part of CMS and POS, ₹5,000 a year. Cleanso is in development." />
            <Section>
                <SectionHead title="From the door to the wash floor" />
                <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{HOW.map(([name, text], i) => <li key={name} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{i + 1}. {name}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p></li>)}</ol>
            </Section>
            <Section>
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Every change has a name on it</h2><p className="mt-4 text-lg leading-relaxed text-ex-muted">Edited and cancelled bills do not disappear. The owner sees who did it, when and why.</p>
                        <dl className="mt-8 border-t-2 border-ex-ink">{counter.map(([name, text]) => <div key={name} className="border-b border-ex-line py-4"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl></div>
                    <div className="ms-dark self-start rounded-[1.5rem] p-6 sm:p-9"><h3 className="text-2xl font-bold">Today’s activity</h3><p className="text-ex-muted">Sample list</p>
                        <ul className="mt-5">{activity.map(([time, who, what, amount]) => <li key={time} className="grid grid-cols-[5.5rem_1fr_auto] gap-3 border-t border-ex-line py-4 text-lg"><span className="text-ex-muted">{time}</span><span><b>{who}</b> {what}</span><b className="tabular-nums">{amount}</b></li>)}</ul></div>
                </div>
            </Section>
        </>
    );
}
