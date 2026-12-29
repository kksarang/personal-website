import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Store } from 'lucide-react';
import { M } from '../../../data/multistore';
import { activities, businessTypes } from '../../../data/multistoreActivities';
import { inr, plans } from '../../../data/multistorePricing';
import { FROM_DAY } from '../../../data/multistoreSaas';
import AppTabs from '../../MultiStore/AppTabs';
import PosTrades from '../../MultiStore/PosTrades';
import SaasProof from '../../MultiStore/SaasProof';
import { Phone, Tablet, Web } from '../../MultiStore/Devices';
import TradeStrip from '../../MultiStore/TradeStrip';
import { Btn, Container } from '../kit';

const pic = (name) => `/assets/multistore/${name}.webp`;
const ready = activities.filter((a) => a.status !== 'order').length;
const FACTS = [
    [`From ${inr(plans[0].month)}`, 'a month, for up to 3 branches'],
    [`${businessTypes.length - 1} kinds of business`, 'to start from, or plan your own'],
    [`${ready} activities ready`, `and ${activities.length - ready} more we build to order`],
    ['About 3 weeks', 'from the first call to every branch'],
];
const PARTS = [
    ['pos', 'POS billing', 'Tablet, web or Windows'],
    ['billing', 'Billing and reports', 'Invoices, dues and expenses'],
    ['activities', 'Activities', 'Switch on what you need'],
    ['growth', 'Growth', 'From one branch to many'],
    ['businesses', 'Businesses', 'Find yours and see the plan'],
    ['start', 'Getting started', 'What happens, day by day'],
];

/** The main product, edge to edge in its own colours. */
const MultiStoreBand = () => (
    <section id="multistore" aria-labelledby="multistore-name" className="ms-dark ms-band mx-[calc(50%-50vw)] scroll-mt-32">
        <div className="ms-ground overflow-hidden">
            <Container className="pt-14 sm:pt-24">
                <div className="grid gap-x-14 gap-y-7 lg:grid-cols-[1.3fr_1fr] lg:items-end">
                    <div>
                        <p className="ex-display flex items-center gap-3 text-2xl font-bold" id="multistore-name"><span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: '#ff6108', color: '#fff' }}><Store className="h-6 w-6" aria-hidden="true" /></span>Enitexa MultiStore</p>
                        <h2 className="mt-7 text-[clamp(2.6rem,6.2vw,5.25rem)] leading-[0.97]">Sell, order and manage <span className="block text-ex-accent-text">any business</span></h2>
                    </div>
                    <div>
                        <p className="text-xl leading-relaxed text-ex-muted">Our main product: SaaS software for the whole business, from {FROM_DAY} a day, with hosting, updates and support included. Your customers order, your team works and you decide, all on the same orders. The Team app and Manager app are ready today. We build the POS, customer and delivery apps around your business.</p>
                        <div className="mt-7 flex flex-wrap gap-3"><Btn to={M} arrow>Visit the MultiStore site</Btn><Btn to={`${M}/demo`} variant="ghost">Use the live demo</Btn></div>
                    </div>
                </div>

                <div className="relative mx-auto mt-14 max-w-6xl pb-10 sm:mt-20 sm:pb-16">
                    <Web src={pic('web-dashboard')} alt="Manager app on the web: sales, orders and best sellers" className="ml-auto w-[88%] sm:mx-auto sm:w-[74%]" />
                    <Phone src={pic('flow-team-1')} alt="Team app on a phone: choosing products for an order" className="absolute bottom-0 left-0 w-[27%] sm:w-[17%]" />
                    <Tablet src={pic('tablet-order')} alt="Team app on a tablet: products and the order side by side" className="absolute bottom-0 right-0 w-[37%] max-sm:hidden" />
                </div>

                <dl className="mt-10 grid grid-cols-2 border-t border-ex-faint lg:grid-cols-4">{FACTS.map(([k, v]) => <div key={k} className="border-b border-ex-line py-5 pr-5 lg:border-b-0"><dt className="ex-display text-[1.35rem] font-bold leading-tight sm:text-[1.7rem]">{k}</dt><dd className="mt-1 text-ex-muted">{v}</dd></div>)}</dl>
            </Container>

            <Container className="pt-20 sm:pt-28">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4"><h3 className="max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05]">Low cost and fast. Check both.</h3><Link to={`${M}/saas`} className="ex-link">Why SaaS</Link></div>
                <div className="mt-9"><SaasProof /></div>
            </Container>

            <Container className="pt-20 sm:pt-28">
                <h3 className="max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05]">Five apps, one set of orders. Try them here.</h3>
                <div className="mt-9"><AppTabs /></div>
            </Container>

            <Container className="pt-20 sm:pt-28">
                <h3 className="max-w-3xl text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05]">A POS for hotels, shops and {businessTypes.length - 3} more</h3>
                <p className="mt-4 max-w-2xl text-lg text-ex-muted">Choose a business and make a test bill with its own sample items.</p>
                <div className="mt-10"><PosTrades /></div>
            </Container>

            <Container className="pb-8 pt-20 sm:pt-28">
                <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
                    <div className="ms-card p-6 sm:p-8">
                        <h3 className="text-2xl font-bold">Everything ready is in every plan</h3>
                        <ul className="mt-4">{plans.map((p) => <li key={p.id} className="border-t border-ex-line"><Link to={`${M}/order?plan=${p.id}&pay=month`} className="group flex min-h-[4.5rem] items-center justify-between gap-4 py-3"><span><b className="block text-xl group-hover:text-ex-accent-text">{p.name}</b><span className="text-ex-muted">Up to {p.shops} branches</span></span><span className="text-right"><b className="ex-display block text-2xl tabular-nums">{inr(p.month)}</b><span className="text-ex-muted">a month</span></span></Link></li>)}</ul>
                        <Btn to={`${M}/pricing`} variant="ghost" className="mt-5 w-full">Monthly, yearly or one-time</Btn>
                    </div>
                    <ul className="grid grid-cols-2 gap-3 sm:gap-4">{PARTS.map(([to, name, text]) => <li key={to}><Link to={`${M}/${to}`} className="ms-card group flex h-full min-h-20 items-center justify-between gap-4 p-4 sm:min-h-[6.5rem] sm:p-5 hover:!border-ex-accent sm:px-6"><span><b className="ex-display block text-lg leading-tight group-hover:text-ex-accent-text sm:text-xl">{name}</b><span className="text-ex-muted max-sm:hidden">{text}</span></span><ArrowRight className="h-5 w-5 shrink-0 max-sm:hidden" aria-hidden="true" /></Link></li>)}</ul>
                </div>
            </Container>
            <TradeStrip />
        </div>
    </section>
);

export default MultiStoreBand;
