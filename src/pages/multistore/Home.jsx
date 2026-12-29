import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Tablet, Web } from '../../components/MultiStore/Devices';
import BusinessBoard from '../../components/MultiStore/BusinessBoard';
import BillingDemo from '../../components/MultiStore/billing/BillingDemo';
import AppTabs from '../../components/MultiStore/AppTabs';
import Loop from '../../components/MultiStore/Loop';
import Planner from '../../components/MultiStore/Planner';
import PriceTable from '../../components/MultiStore/PriceTable';
import SaasProof from '../../components/MultiStore/SaasProof';
import TradeStrip from '../../components/MultiStore/TradeStrip';
import TimeSaved from '../../components/MultiStore/TimeSaved';
import { Faqs, Section } from '../../components/MultiStore/parts';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { changes, cmsFeatures, faqGroups, M, timeline } from '../../data/multistore';
import { FROM_DAY } from '../../data/multistoreSaas';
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
            <section>
                <Container className="pb-16 pt-14 sm:pb-24 sm:pt-20">
                    <div className="grid gap-x-14 gap-y-7 lg:grid-cols-[1.25fr_1fr] lg:items-end">
                        <h1 className="text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.96]">Every order, every branch, <span className="block text-ex-accent-text">under control</span></h1>
                        <div>
                            <p className="text-xl leading-relaxed text-ex-muted">MultiStore is SaaS software to sell, order and manage any business, from {FROM_DAY} a day. Bill at the counter, take app orders, deliver, and see it all on your phone. Choose only the parts your business needs.</p>
                            <div className="mt-8 flex flex-wrap gap-3"><Btn to={`${M}/demo`} arrow>Use the live demo</Btn><Btn to={`${M}/activities`} variant="ghost">Plan yours</Btn></div>
                        </div>
                    </div>
                    <div className="mt-12 sm:mt-16"><BusinessBoard /></div>
                </Container>
                <TradeStrip />
            </section>

            <Section id="saas">
                <SectionHead title="Low cost and fast. Check both." text="It is a subscription. Hosting, updates and support are in the price, and there is no server to buy." action={<Link to={`${M}/saas`} className="ex-link">Why SaaS</Link>} />
                <div className="mt-10"><SaasProof /></div>
            </Section>

            <Section>
                <h2 className="mx-auto max-w-4xl text-center text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">One connected loop between your customers and your business</h2>
                <Loop />
            </Section>

            <Section>
                <SectionHead title="An app for each person" text="Tap the screens. They are live samples and share the same orders." action={<Link to={`${M}/demo`} className="ex-link">See them side by side</Link>} />
                <div className="mt-10"><AppTabs /></div>
            </Section>

            <Section>
                <SectionHead title="Bills, invoices and reports" text="Make a bill, receive a due, add an expense. The report changes as you do." action={<Link to={`${M}/billing`} className="ex-link">More about billing</Link>} />
                <div className="mt-10"><BillingDemo /></div>
            </Section>

            <Section>
                <SectionHead title="What changes in your business" />
                <ul className="mt-10 grid gap-4 md:grid-cols-6">{changes.map(([before, after], i) => <li key={before} className={`ms-card flex flex-col p-6 sm:p-8 ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}><p className="text-lg text-ex-muted line-through decoration-ex-accent decoration-2">{before}</p><h3 className={`mt-auto pt-8 font-bold leading-tight ${i < 2 ? 'text-3xl' : 'text-2xl'}`}>{after}</h3></li>)}</ul>
            </Section>

            <Section>
                <SectionHead title="One platform for everything you run" text="Pick your business, then switch activities on or off." action={<Link to={`${M}/activities`} className="ex-link">What each activity does</Link>} />
                <div className="mt-10"><Planner /></div>
            </Section>

            <Section>
                <SectionHead title="What would you do with the time?" text="Calls, paper and adding up take hours. Put in your own numbers." action={<Link to={`${M}/growth`} className="ex-link">How to grow with it</Link>} />
                <div className="mt-10"><TimeSaved /></div>
            </Section>

            <Section>
                <SectionHead title="On the phone, tablet or computer you already have" text="Both apps change their layout to fit the screen." />
                <div className="mt-12 grid items-end gap-x-[3%] gap-y-10 lg:grid-cols-[52fr_33fr_12fr]">
                    {DEVICES.map(([Frame, src, name, text]) => <figure key={src} className={Frame === Phone ? 'max-lg:max-w-[13rem]' : ''}><Frame src={`/assets/multistore/${src}.webp`} alt={`${name}: ${text}`} /></figure>)}
                </div>
                <dl className="mt-8 grid gap-6 border-t-2 border-ex-ink pt-5 md:grid-cols-3">{DEVICES.map(([, src, name, text]) => <div key={src}><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>

            <Section>
                <SectionHead title="For almost any kind of business" text="Open one to see what each side does and which activities fit." action={<Link to={`${M}/businesses`} className="ex-link">Search all businesses</Link>} />
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {sectors.filter((g) => g.name !== 'Other').map((g) => <section key={g.name} className="ms-card p-6"><h3 className="text-xl font-bold">{g.name}</h3><ul className="mt-2">{g.list.map((b) => <li key={b.id}><Link to={`${M}/activities?for=${b.id}#plan`} className="flex min-h-11 items-center text-lg text-ex-muted hover:text-ex-accent-text">{b.name}</Link></li>)}</ul></section>)}
                    <section className="flex flex-col rounded-[1.25rem] bg-ex-accent p-6 text-ex-on-accent"><h3 className="text-2xl font-bold leading-tight" style={{ color: "inherit" }}>Yours is not here?</h3><p className="mt-3 text-lg">If people do the work and someone manages it, we can plan it.</p><Link to={`${M}/order`} className="mt-auto pt-6 text-lg font-bold underline underline-offset-4">Tell us what you do</Link></section>
                </div>
            </Section>

            <Section id="prices">
                <SectionHead title="Pay monthly, yearly or once" text="Everything ready is in every plan. Choose by the number of branches." action={<Link to={`${M}/pricing`} className="ex-link">Compare and calculate</Link>} />
                <div className="mt-10"><PriceTable /></div>
            </Section>

            <Section>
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
                <ol className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
                    {timeline.map(([when, name, text]) => <li key={name} className="relative border-t border-ex-faint pr-6 pt-7"><span aria-hidden="true" className="absolute -top-2 left-0 h-4 w-4 rounded-full bg-ex-accent" style={{ boxShadow: '0 0 0 6px rgb(255 106 43 / 0.28)' }} /><p className="font-semibold text-ex-accent-text">{when}</p><h3 className="mt-1 text-xl font-bold">{name}</h3><p className="mt-2 text-ex-muted">{text}</p></li>)}
                </ol>
            </Section>

            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Owners ask us</h2><Link to={`${M}/questions`} className="ex-link mt-6 inline-block">All questions</Link></div>
                    <div className="lg:col-span-8"><Faqs items={TOP} /></div>
                </div>
            </Section>
        </>
    );
}
