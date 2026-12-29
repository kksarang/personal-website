import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, WashingMachine } from 'lucide-react';
import { BUNDLE, C, gains, laundries, parts, rupees } from '../../../data/cleanso';
import HeroScreens from '../../MultiStore/HeroScreens';
import GarmentCounter from '../cleanso/GarmentCounter';
import { cleansoHero } from '../cleanso/heroScreens';
import { Btn } from '../kit';
import GainList from './GainList';

const PARTS = [['counter', 'Counter and garment tags'], ['apps', 'Customer, rider and store screens'], ['features', 'Every feature'], ['start', 'How to start']];

/** Cleanso in its own colours: what it is, its price, who it suits and a counter to try. */
const CleansoBand = () => (
    <section id="cleanso" aria-labelledby="cleanso-name" className="ms-band cl-theme scroll-mt-32 pt-20 sm:pt-28">
        <div className="ms-dark relative overflow-hidden rounded-[1.75rem]">
            <div className="grid gap-12 px-6 pt-9 sm:px-12 sm:pt-12 lg:min-h-[34rem] lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:py-14">
                <div>
                    <p id="cleanso-name" className="ex-display flex items-center gap-3 text-xl font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: '#ffd24a', color: '#0b3f3a' }}><WashingMachine className="h-5 w-5" aria-hidden="true" /></span>Cleanso</p>
                    <h2 className="mt-6 text-[clamp(2.4rem,4.7vw,4rem)] leading-none">Run your laundry like a <span className="text-ex-accent-text">food delivery app</span></h2>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-ex-muted">Laundry software as SaaS. Customers book, riders collect, and the store bills, tags and tracks every piece. In development, with working samples to try.</p>
                    <div className="mt-7 flex flex-wrap gap-3"><Btn to={C} arrow>Visit the Cleanso site</Btn><Btn to={`${C}/counter`} variant="ghost">Try the counter</Btn></div>
                </div>
                <HeroScreens {...cleansoHero} />
            </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.5fr_1fr]">
            <div className="ms-light flex flex-col rounded-[1.75rem] p-6 sm:p-8">
                <h3 className="text-xl font-bold">From</h3>
                <p className="ex-display text-6xl font-bold leading-none tabular-nums">{rupees(parts[0].year)}</p>
                <p className="mt-2 text-lg">a year, with no fee on orders</p>
                <ul className="mt-6">{[...parts.map((p) => [p.name, p.year]), ['All three', BUNDLE]].map(([name, year]) => <li key={name} className="flex min-h-12 items-center justify-between gap-3 border-t" style={{ borderColor: '#d9b84c' }}><b>{name}</b><span className="tabular-nums">{rupees(year)}</span></li>)}</ul>
                <Link to={`${C}/pricing`} className="ex-link mt-auto w-fit pt-6">Work out your price</Link>
            </div>
            <div className="flex flex-col rounded-[1.75rem] border border-ex-line bg-ex-surface p-6 sm:p-8">
                <h3 className="text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-[1.08]">For one shop, ten branches or a hotel’s linen</h3>
                <p className="mt-3 text-lg text-ex-muted">See how the day runs in a laundry like yours.</p>
                <ul className="mt-6 flex flex-wrap gap-2">{laundries.map(([id, name]) => <li key={id}><Link to={`${C}/laundries#${id}`} className="flex min-h-11 items-center rounded-full bg-ex-surface-2 px-4 font-semibold hover:bg-ex-ink hover:text-ex-bg">{name}</Link></li>)}</ul>
                <Link to={`${C}/laundries#linen`} className="ex-link mt-auto w-fit pt-6">Count hotel linen</Link>
            </div>
            <nav aria-label="More about Cleanso" className="ms-dark flex flex-col rounded-[1.75rem] p-6 sm:p-8">
                <h3 className="text-xl font-bold">Look inside</h3>
                <ul className="mt-3 flex flex-1 flex-col">{PARTS.map(([to, name]) => <li key={to} className="flex flex-1 border-t border-ex-line first:border-0"><Link to={`${C}/${to}`} className="group flex min-h-16 flex-1 items-center justify-between gap-4 text-lg font-semibold leading-snug hover:text-ex-accent-text">{name}<ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" /></Link></li>)}</ul>
            </nav>
        </div>

        <GainList title="What your laundry gains" people={gains} />
        <div className="mt-4"><GarmentCounter /></div>
    </section>
);

export default CleansoBand;
