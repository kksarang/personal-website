import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroFlow from '../../components/MultiStore/HeroFlow';
import PriceTable from '../../components/MultiStore/PriceTable';
import TotalsDemo from '../../components/MultiStore/TotalsDemo';
import { Faqs, Section } from '../../components/MultiStore/parts';
import { Btn, Container, PhoneFrame, SectionHead } from '../../components/KkSystems/kit';
import { changes, cmsFeatures, faqGroups, featureCount, M, timeline, trades } from '../../data/multistore';

const APPS = [
    { name: 'Shop app', to: 'shop-app', text: 'For the person at the counter. Pick products, set the quantity, send. Works even when the internet does not.', shots: ['shop-home', 'shop-sale'], color: '#ffd9c4' },
    { name: 'Admin app', to: 'admin-app', text: 'For the owner. Every order, what to prepare, products, prices, sales and profit in one place.', shots: ['admin-dashboard', 'admin-prepare'], color: '#c9dcea' },
];
const TOP = faqGroups.flatMap((g) => g.items).filter((_, i) => [0, 2, 3, 6, 10].includes(i));

export default function Home() {
    return (
        <>
            <section className="ms-dark overflow-hidden">
                <Container className="grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24">
                    <div>
                        <h1 className="text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.98]">Run all your shops from one phone</h1>
                        <p className="mt-7 max-w-xl text-xl leading-relaxed text-ex-muted">Enitexa MultiStore is multi-store management software with two apps. Your shops send orders. You see them at once, know what to prepare and what you earned.</p>
                        <div className="mt-9 flex flex-wrap gap-3"><Btn to={`${M}/demo`} arrow>Use the live demo</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn></div>
                        <p className="mt-6 text-ex-muted">Monthly, yearly or one-time. Set up with your name and products.</p>
                    </div>
                    <HeroFlow />
                </Container>
            </section>

            <Section>
                <SectionHead title="What changes in your business" />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg sm:text-xl">
                    <thead><tr className="border-b border-ex-line"><th scope="col" className="w-1/2 py-4 pr-5 font-semibold text-ex-muted">Today</th><th scope="col" className="py-4 font-semibold text-ex-accent-text">With MultiStore</th></tr></thead>
                    <tbody>{changes.map(([before, after]) => <tr key={before} className="border-b border-ex-line align-top"><td className="py-5 pr-5 text-ex-muted">{before}</td><td className="py-5 font-semibold">{after}</td></tr>)}</tbody>
                </table>
            </Section>

            <Section tint>
                <SectionHead title="One app for the shops, one for you" action={<Link to={`${M}/features`} className="ex-link">All {featureCount} features</Link>} />
                <div className="mt-12 grid gap-6 lg:grid-cols-2">
                    {APPS.map((app) => (
                        <Link key={app.to} to={`${M}/${app.to}`} className="group flex flex-col overflow-hidden rounded-2xl bg-ex-bg">
                            <span className="flex h-[19rem] justify-center gap-5 overflow-hidden px-6 pt-10 sm:h-[27rem] sm:gap-8" style={{ backgroundColor: app.color }}>
                                {app.shots.map((s, i) => <span key={s} className={`w-36 shrink-0 sm:w-56 ${i ? 'mt-10' : ''}`}><PhoneFrame src={`/assets/multistore/${s}.webp`} alt={`${app.name} screen`} /></span>)}
                            </span>
                            <span className="block p-6 sm:p-8">
                                <span className="ex-display flex items-center justify-between gap-4 text-3xl font-bold group-hover:text-ex-accent-text">{app.name}<ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                                <span className="mt-2 block text-lg text-ex-muted">{app.text}</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </Section>

            <Section>
                <SectionHead title="No more adding up orders by hand" text="Change what each shop orders. This is what the Admin app does for you every day, for every product." />
                <div className="mt-12"><TotalsDemo /></div>
            </Section>

            <Section tint>
                <SectionHead title="Made for businesses that supply their own shops" text="Pick your trade to see a sample order." />
                <ul className="mt-10 grid border-t-2 border-ex-ink sm:grid-cols-2 sm:gap-x-12">
                    {trades.map((t) => <li key={t.id} className="border-b border-ex-line"><Link to={`${M}/businesses#${t.id}`} className="group flex min-h-16 items-center justify-between gap-4 py-4 text-xl font-bold hover:text-ex-accent-text">{t.name}<ArrowRight className="h-5 w-5 shrink-0 text-ex-faint transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link></li>)}
                </ul>
            </Section>

            <Section id="prices">
                <SectionHead title="Pay monthly, yearly or once" text="Both apps are in every plan. Choose by the number of shops." action={<Link to={`${M}/pricing`} className="ex-link">Compare and calculate</Link>} />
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
                <SectionHead title="In every shop in about three weeks" text="A usual plan. Yours is written down before you pay." action={<Link to={`${M}/start`} className="ex-link">How we set it up</Link>} />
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
