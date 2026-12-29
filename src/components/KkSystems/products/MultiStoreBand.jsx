import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Store } from 'lucide-react';
import { M } from '../../../data/multistore';
import { counters } from '../../../data/multistorePos';
import { inr, plans } from '../../../data/multistorePricing';
import { FROM_DAY, gains } from '../../../data/multistoreSaas';
import AppTabs from '../../MultiStore/AppTabs';
import HeroScreens from '../../MultiStore/HeroScreens';
import { Btn } from '../kit';
import GainList from './GainList';

const SHOWN = ['hotel', 'restaurant', 'grocery', 'bakery', 'salon', 'clinic', 'auto', 'textile', 'gym', 'laundry', 'education', 'wholesale'].map((id) => counters.find((c) => c.id === id));
const PARTS = [['billing', 'Billing and reports'], ['activities', 'Activities you can switch on'], ['growth', 'Growing to more branches'], ['saas', 'Why SaaS']];

/** The main product: its colours, its price, its businesses and its apps. */
const MultiStoreBand = () => (
    <section id="multistore" aria-labelledby="multistore-name" className="ms-band scroll-mt-32 pt-16 sm:pt-20">
        <div className="ms-dark relative overflow-hidden rounded-[1.75rem]">
            <div className="grid gap-12 px-6 pt-9 sm:px-12 sm:pt-12 lg:min-h-[34rem] lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:py-14">
                <div>
                    <p id="multistore-name" className="ex-display flex items-center gap-3 text-xl font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: '#ff6108', color: '#fff' }}><Store className="h-5 w-5" aria-hidden="true" /></span>Enitexa MultiStore</p>
                    <h2 className="mt-6 text-[clamp(2.4rem,4.7vw,4rem)] leading-none">Sell, order and manage <span className="text-ex-accent-text">any business</span></h2>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-ex-muted">Our main product, as SaaS. The Team app and Manager app are ready today. We build the POS, customer and delivery apps around your business.</p>
                    <div className="mt-7 flex flex-wrap gap-3"><Btn to={M} arrow>Visit the MultiStore site</Btn><Btn to={`${M}/demo`} variant="ghost">Use the live demo</Btn></div>
                </div>
                <HeroScreens />
            </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.5fr_1fr]">
            <div className="ms-light flex flex-col rounded-[1.75rem] p-6 sm:p-8">
                <h3 className="text-xl font-bold">From</h3>
                <p className="ex-display text-7xl font-bold leading-none tabular-nums">{FROM_DAY}</p>
                <p className="mt-2 text-lg">a day for up to {plans[0].shops} branches, paid yearly</p>
                <ul className="mt-6">{plans.map((p) => <li key={p.id} className="border-t" style={{ borderColor: '#e2a988' }}><Link to={`${M}/order?plan=${p.id}&pay=month`} className="flex min-h-12 items-center justify-between gap-3 hover:underline"><span><b>{p.name}</b><span className="lg:max-xl:hidden">, {p.shops} branches</span></span><span className="whitespace-nowrap tabular-nums">{inr(p.month)} a month</span></Link></li>)}</ul>
                <Link to={`${M}/pricing`} className="ex-link mt-auto w-fit pt-6">Compare the prices</Link>
            </div>
            <div className="flex flex-col rounded-[1.75rem] border border-ex-line bg-ex-surface p-6 sm:p-8">
                <h3 className="text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-[1.08]">One POS for hotels, shops and {counters.length - 2} more kinds of business</h3>
                <p className="mt-3 text-lg text-ex-muted">Tap yours and make a test bill with its own items.</p>
                <ul className="mt-6 flex flex-wrap gap-2">{SHOWN.map((c) => <li key={c.id}><Link to={`${M}/pos?for=${c.id}#try`} className="flex min-h-11 items-center rounded-full bg-ex-surface-2 px-4 font-semibold hover:bg-ex-ink hover:text-ex-bg">{c.name}</Link></li>)}</ul>
                <Link to={`${M}/pos#businesses`} className="ex-link mt-auto w-fit pt-6">See all {counters.length}</Link>
            </div>
            <nav aria-label="More about MultiStore" className="ms-dark flex flex-col rounded-[1.75rem] p-6 sm:p-8">
                <h3 className="text-xl font-bold">Look inside</h3>
                <ul className="mt-3 flex flex-1 flex-col">{PARTS.map(([to, name]) => <li key={to} className="flex flex-1 border-t border-ex-line first:border-0"><Link to={`${M}/${to}`} className="group flex min-h-16 flex-1 items-center justify-between gap-4 text-lg font-semibold leading-snug hover:text-ex-accent-text">{name}<ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link></li>)}</ul>
            </nav>
        </div>

        <GainList title="What your business gains" people={gains} />
        <div className="mt-4 rounded-[1.75rem] border border-ex-line bg-ex-surface p-4 sm:p-10">
            <h3 className="mb-7 text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.05] max-sm:px-2 max-sm:pt-3">Try the five apps here</h3>
            <AppTabs />
        </div>
    </section>
);

export default MultiStoreBand;
