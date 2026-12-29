import React from 'react';
import PhoneRow from '../../components/MultiStore/PhoneRow';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, CheckList, PhoneFrame, SectionHead } from '../../components/KkSystems/kit';
import { flow, M, shopFeatures, shopScreens } from '../../data/multistore';

const DETAILS = [
    ['Six taps for a normal order', 'Three products, checkout, place the order, done. Pictures help new staff, and a number can be typed for large quantities.'],
    ['No phone calls to check', 'The order shows Pending, In progress or Completed. The shop knows when the goods are coming.'],
    ['It keeps working offline', 'With no connection, the order waits on the phone under Sync. It goes by itself when the internet is back.'],
    ['The owner’s numbers stay private', 'The Shop app has no prices, no sales and no profit. Staff see products and quantities only.'],
    ['It learns nothing you do not know, but it reminds you', 'A weekly summary shows usual items that are not ordered yet, and items going up or down.'],
];

export default function ShopApp() {
    return (
        <>
            <PageTop title="The Shop app: an order in a few taps" text="For the person at the counter. Few buttons, large text and nothing to learn.">
                <Btn to={`${M}/demo`} arrow>Send a test order</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn>
            </PageTop>
            <Section>
                <SectionHead title="From empty shelf to sent order" />
                <div className="mt-12"><PhoneRow app="Shop app" screens={shopScreens} /></div>
            </Section>
            <Section tint>
                <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Why shop staff like it</h2>
                        <dl className="mt-8 border-t-2 border-ex-ink">{DETAILS.map(([name, text]) => <div key={name} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
                    </div>
                    <div className="rounded-2xl bg-ex-bg p-6 sm:p-8 lg:col-span-5"><h2 className="text-3xl">In the Shop app</h2><CheckList items={shopFeatures} className="mt-5 text-lg" /></div>
                </div>
            </Section>
            <Section>
                <SectionHead title="What the shop sees at each stage" />
                <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{flow.map((s, i) => <li key={s.title}><PhoneFrame src={s.shopShot} alt={`Shop app: ${s.title}`} className="max-w-[17rem]" /><h3 className="mt-5 text-xl font-bold">{i + 1}. {s.title}</h3><p className="mt-1 text-ex-muted">{s.shop}</p></li>)}</ol>
            </Section>
        </>
    );
}
