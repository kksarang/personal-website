import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Tablet, Web } from '../../components/MultiStore/Devices';
import FlowScene from '../../components/MultiStore/FlowScene';
import PosDemo from '../../components/MultiStore/PosDemo';
import Planner from '../../components/MultiStore/Planner';
import PriceTable from '../../components/MultiStore/PriceTable';
import TotalsDemo from '../../components/MultiStore/TotalsDemo';
import { Faqs, Section } from '../../components/MultiStore/parts';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { changes, cmsFeatures, faqGroups, M, timeline } from '../../data/multistore';
import { sectors } from '../../data/multistoreActivities';

const DEVICES = [
    [Web, 'web-dashboard', 'Web, for the office', 'Every branch and every number on one wide screen.'],
    [Tablet, 'tablet-order', 'Tablet, for the counter', 'Products on one side, the order on the other.'],
    [Phone, 'flow-team-3', 'Phone, for everywhere else', 'Check, approve and follow work from anywhere.'],
];
const TOP = faqGroups.flatMap((g) => g.items).filter((_, i) => [1, 2, 5, 8, 12].includes(i));

export default function Home() {
    return (
        <>
            <section className="ms-dark">
                <Container className="pb-16 pt-14 sm:pb-24 sm:pt-20">
                    <div className="grid gap-x-14 gap-y-7 lg:grid-cols-[1.25fr_1fr] lg:items-end">
                        <h1 className="text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.98]">One system to sell, order and manage any business</h1>
                        <div>
                            <p className="text-xl leading-relaxed text-ex-muted">Bill customers at the counter, send orders between branches, and manage it all from your phone or the web. Choose only the parts your business needs.</p>
                            <div className="mt-8 flex flex-wrap gap-3"><Btn to={`${M}/demo`} arrow>Use the live demo</Btn><Btn to={`${M}/activities`} variant="ghost">Plan yours</Btn></div>
                        </div>
                    </div>
                    <div className="mt-12 sm:mt-16"><FlowScene /></div>
                </Container>
            </section>

            <Section tint>
                <SectionHead title="One platform for everything you run" text="Pick your business, then switch activities on or off." action={<Link to={`${M}/activities`} className="ex-link">What each activity does</Link>} />
                <div className="mt-10"><Planner /></div>
            </Section>

            <Section>
                <SectionHead title="Sell from a tablet or a Windows counter" text="Make a test bill. The POS is built to order for your business and joins the same system." action={<Link to={`${M}/pos`} className="ex-link">More about the POS</Link>} />
                <div className="mt-10"><PosDemo /></div>
            </Section>

            <Section>
                <SectionHead title="What changes in your business" />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg sm:text-xl">
                    <thead><tr className="border-b border-ex-line"><th scope="col" className="w-1/2 py-4 pr-5 font-semibold text-ex-muted">Today</th><th scope="col" className="py-4 font-semibold text-ex-accent-text">With MultiStore</th></tr></thead>
                    <tbody>{changes.map(([before, after]) => <tr key={before} className="border-b border-ex-line align-top"><td className="py-5 pr-5 text-ex-muted">{before}</td><td className="py-5 font-semibold">{after}</td></tr>)}</tbody>
                </table>
            </Section>

            <Section tint>
                <SectionHead title="On the phone, tablet or computer you already have" text="Both apps change their layout to fit the screen." />
                <div className="mt-12 grid items-end gap-x-[3%] gap-y-10 lg:grid-cols-[52fr_33fr_12fr]">
                    {DEVICES.map(([Frame, src, name, text]) => <figure key={src} className={Frame === Phone ? 'max-lg:max-w-[13rem]' : ''}><Frame src={`/assets/multistore/${src}.webp`} alt={`${name}: ${text}`} /></figure>)}
                </div>
                <dl className="mt-8 grid gap-6 border-t-2 border-ex-ink pt-5 md:grid-cols-3">{DEVICES.map(([, src, name, text]) => <div key={src}><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>

            <Section>
                <SectionHead title="No more adding up orders by hand" text="Change what each shop orders. This is what the Manager app does for you every day, for every product." />
                <div className="mt-12"><TotalsDemo /></div>
            </Section>

            <Section tint>
                <SectionHead title="For almost any kind of business" text="Open one to see what each side does and which activities fit." action={<Link to={`${M}/businesses`} className="ex-link">Search all businesses</Link>} />
                <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {sectors.filter((g) => g.name !== 'Other').map((g) => <section key={g.name} className="border-t-2 border-ex-ink pt-4"><h3 className="text-xl font-bold">{g.name}</h3><ul className="mt-2">{g.list.map((b) => <li key={b.id}><Link to={`${M}/activities?for=${b.id}#plan`} className="flex min-h-11 items-center text-lg text-ex-muted hover:text-ex-accent-text">{b.name}</Link></li>)}</ul></section>)}
                </div>
            </Section>

            <Section id="prices">
                <SectionHead title="Pay monthly, yearly or once" text="Both apps are in every plan. Choose by the number of branches." action={<Link to={`${M}/pricing`} className="ex-link">Compare and calculate</Link>} />
                <div className="mt-10"><PriceTable /></div>
            </Section>

            <Section tint>
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Add a website and CMS if you want one</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ex-muted">The apps run the business inside. A website shows it to customers. With the CMS you edit that website yourself. It is optional and built to order.</p>
                        <Btn to={`${M}/order?plan=starter&pay=year&cms=1`} variant="ghost" arrow className="mt-7">Order with a website</Btn>
                    </div>
                    <dl className="border-t-2 border-ex-ink lg:col-span-7">{cmsFeatures.map(([name, text]) => <div key={name} className="grid gap-x-6 border-b border-ex-line py-4 sm:grid-cols-[12rem_1fr]"><dt className="text-lg font-bold">{name}</dt><dd className="text-lg text-ex-muted">{text}</dd></div>)}</dl>
                </div>
            </Section>

            <Section>
                <SectionHead title="In every branch in about three weeks" text="A usual plan. Yours is written down before you pay." action={<Link to={`${M}/start`} className="ex-link">How we set it up</Link>} />
                <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                    {timeline.map(([when, name, text]) => <li key={name} className="border-t-2 border-ex-ink pt-5"><p className="font-semibold text-ex-accent-text">{when}</p><h3 className="mt-1 text-xl font-bold">{name}</h3><p className="mt-2 text-ex-muted">{text}</p></li>)}
                </ol>
            </Section>

            <Section tint>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Owners ask us</h2><Link to={`${M}/questions`} className="ex-link mt-6 inline-block">All questions</Link></div>
                    <div className="lg:col-span-8"><Faqs items={TOP} /></div>
                </div>
            </Section>
        </>
    );
}
