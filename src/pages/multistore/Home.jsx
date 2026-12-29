import React from 'react';
import { Link } from 'react-router-dom';
import Gains from '../../components/MultiStore/Gains';
import HeroScreens from '../../components/MultiStore/HeroScreens';
import BusinessBoard from '../../components/MultiStore/BusinessBoard';
import BillingDemo from '../../components/MultiStore/billing/BillingDemo';
import AppTabs from '../../components/MultiStore/AppTabs';
import Loop from '../../components/MultiStore/Loop';
import Planner from '../../components/MultiStore/Planner';
import PriceTable from '../../components/MultiStore/PriceTable';
import SaasProof from '../../components/MultiStore/SaasProof';
import TradeStrip from '../../components/MultiStore/TradeStrip';
import { Faqs, Section } from '../../components/MultiStore/parts';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { changes, faqGroups, M, timeline } from '../../data/multistore';
import { afterBuying, FROM_DAY, gains } from '../../data/multistoreSaas';

const TOP = faqGroups.flatMap((g) => g.items).filter((_, i) => [1, 2, 5, 8, 12].includes(i));

export default function Home() {
    return (
        <>
            <section className="ms-dark overflow-hidden">
                <div className="relative overflow-hidden">
                    <Container className="grid gap-12 pt-12 sm:pt-16 lg:min-h-[38rem] lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:py-16">
                        <div>
                            <h1 className="text-[clamp(2.75rem,5.6vw,4.9rem)] leading-[0.98]">Every order, every branch, <span className="text-ex-accent-text">under control</span></h1>
                            <p className="mt-6 max-w-lg text-xl leading-relaxed text-ex-muted">SaaS software to sell, order and manage any business, from {FROM_DAY} a day. Choose only the parts you need.</p>
                            <div className="mt-8 flex flex-wrap gap-3"><Btn to={`${M}/demo`} arrow>Use the live demo</Btn><Btn to={`${M}/activities`} variant="ghost">Plan yours</Btn></div>
                        </div>
                        <HeroScreens />
                    </Container>
                </div>
                <TradeStrip />
            </section>

            <Section id="gains">
                <SectionHead title="What your business gains" text="One subscription changes the day for everyone, not only for the owner." />
                <div className="mt-10"><Gains people={gains} /></div>
                <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{afterBuying.map(([when, what]) => <li key={when} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{when}</h3><p className="mt-2 text-lg text-ex-muted">{what}</p></li>)}</ol>
            </Section>

            <Section id="saas">
                <SectionHead title="Low cost and fast. Check both." text="It is a subscription. Hosting, updates and support are in the price, and there is no server to buy." action={<Link to={`${M}/saas`} className="ex-link">Why SaaS</Link>} />
                <div className="mt-10"><SaasProof /></div>
            </Section>

            <Section>
                <SectionHead title="Open it and know how the day is going" text="Pick a business. Point at a day, answer a request." />
                <div className="mt-10"><BusinessBoard /></div>
            </Section>

            <Section dark>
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
                <SectionHead title="What changes in your business" text="How it usually is today, and how it is with MultiStore." />
                <dl className="mt-10 border-t-2 border-ex-ink">{changes.map(([before, after]) => <div key={before} className="grid gap-x-12 gap-y-1.5 border-b border-ex-line py-6 md:grid-cols-[1fr_1.35fr] md:items-baseline"><dt className="text-lg text-ex-muted">{before}</dt><dd className="ex-display text-2xl font-bold leading-tight sm:text-[1.75rem]">{after}</dd></div>)}</dl>
            </Section>

            <Section>
                <SectionHead title="One platform for everything you run" text="Pick your business, then switch activities on or off." action={<Link to={`${M}/activities`} className="ex-link">What each activity does</Link>} />
                <div className="mt-10"><Planner /></div>
            </Section>

            <Section id="prices">
                <SectionHead title="Pay monthly, yearly or once" text="Everything ready is in every plan. Choose by the number of branches." action={<Link to={`${M}/pricing`} className="ex-link">Compare and calculate</Link>} />
                <div className="mt-10"><PriceTable /></div>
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
