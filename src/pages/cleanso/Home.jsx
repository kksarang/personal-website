import React from 'react';
import { Link } from 'react-router-dom';
import Gains from '../../components/MultiStore/Gains';
import HeroScreens from '../../components/MultiStore/HeroScreens';
import { Faqs, Section } from '../../components/MultiStore/parts';
import ConsoleDemo from '../../components/KkSystems/cleanso/ConsoleDemo';
import GarmentCounter from '../../components/KkSystems/cleanso/GarmentCounter';
import OrderJourney from '../../components/KkSystems/cleanso/OrderJourney';
import PriceBuilder from '../../components/KkSystems/cleanso/PriceBuilder';
import { cleansoHero } from '../../components/KkSystems/cleanso/heroScreens';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { afterBuying, C, comparison, faqs, featureGroups, featureTotal, gains, laundries, problems } from '../../data/cleanso';

export default function Home() {
    return (
        <>
            <section className="ms-dark relative overflow-hidden">
                <Container className="grid gap-12 pt-12 sm:pt-16 lg:min-h-[38rem] lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:py-16">
                    <div>
                        <h1 className="text-[clamp(2.75rem,5.6vw,4.9rem)] leading-[0.98]">Run your laundry like a <span className="text-ex-accent-text">food delivery app</span></h1>
                        <p className="mt-6 max-w-lg text-xl leading-relaxed text-ex-muted">SaaS software for the counter, the wash floor, the rider and the customer. Your brand, one order, everyone on the same page.</p>
                        <div className="mt-8 flex flex-wrap gap-3"><Btn to={`${C}/counter`} arrow>Make a laundry bill</Btn><Btn to={`${C}/pricing`} variant="ghost">Work out your price</Btn></div>
                        <p className="mt-6 text-ex-muted">In development. Setups are planned for India, the UAE and the GCC.</p>
                    </div>
                    <HeroScreens {...cleansoHero} />
                </Container>
            </section>

            <Section id="gains">
                <SectionHead title="What your laundry gains" text="The same order works for six people at once. This is what each of them gets." />
                <div className="mt-10"><Gains people={gains} /></div>
                <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{afterBuying.map(([when, what]) => <li key={when} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{when}</h3><p className="mt-2 text-lg text-ex-muted">{what}</p></li>)}</ol>
            </Section>

            <Section id="journey">
                <SectionHead title="Follow one order through three apps" text="The customer, the store and the rider each see their part of the same order." />
                <div className="mt-10"><OrderJourney /></div>
            </Section>

            <Section id="counter">
                <SectionHead title="Bill by garment. A tag for every piece." text="Add a shirt, make it express, take half now. The bill and the tags change as you tap." action={<Link to={`${C}/counter`} className="ex-link">More about the counter</Link>} />
                <div className="mt-10"><GarmentCounter /></div>
            </Section>

            <Section id="problems">
                <SectionHead title="What changes in your laundry" />
                <dl className="mt-10 border-t-2 border-ex-ink">{problems.map(([before, after]) => <div key={before} className="grid gap-x-12 gap-y-1.5 border-b border-ex-line py-6 md:grid-cols-[1fr_1.35fr] md:items-baseline"><dt className="text-lg text-ex-muted">{before}</dt><dd className="ex-display text-xl font-bold leading-tight sm:text-2xl">{after}</dd></div>)}</dl>
            </Section>

            <Section id="store">
                <SectionHead title="The whole store on one screen" text="Click through the console. Orders move, bills add up." action={<Link to={`${C}/apps`} className="ex-link">See all three apps</Link>} />
                <div className="mt-10"><ConsoleDemo /></div>
            </Section>

            <Section dark>
                <SectionHead title="Your customers already know how it works" text="They have ordered dinner this way for years. Cleanso gives laundry the same habit." />
                <dl className="mt-10 grid gap-x-14 border-t-2 border-ex-ink md:grid-cols-2">{comparison.map(([food, laundry]) => <div key={food} className="border-b border-ex-line py-5"><dt className="text-ex-muted">{food}</dt><dd className="mt-1 text-xl font-semibold">{laundry}</dd></div>)}</dl>
            </Section>

            <Section id="features">
                <SectionHead title={`${featureTotal} parts, from the counter to the owner’s phone`} action={<Link to={`${C}/features`} className="ex-link">What each one does</Link>} />
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{featureGroups.map(([id, name, list]) => <section key={id} className="ms-card p-6"><h3 className="text-2xl font-bold">{name}</h3><ul className="mt-3">{list.map(([f]) => <li key={f} className="border-t border-ex-line"><Link to={`${C}/features#${id}`} className="flex min-h-12 items-center text-lg hover:text-ex-accent-text">{f}</Link></li>)}</ul></section>)}</div>
            </Section>

            <Section id="laundries">
                <SectionHead title="Which one is yours?" action={<Link to={`${C}/laundries`} className="ex-link">How each one works</Link>} />
                <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{laundries.map(([id, name, text]) => <li key={id}><Link to={`${C}/laundries#${id}`} className="ms-card group flex h-full flex-col p-6 hover:!border-ex-accent"><b className="ex-display text-xl leading-tight group-hover:text-ex-accent-text">{name}</b><span className="mt-2 text-lg text-ex-muted">{text}</span></Link></li>)}</ul>
            </Section>

            <Section id="pricing">
                <SectionHead title="Pay for the parts you use" text="Flat yearly price. Nothing taken from your orders." action={<Link to={`${C}/pricing`} className="ex-link">What each part includes</Link>} />
                <div className="mt-10"><PriceBuilder /></div>
            </Section>

            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Laundry owners ask</h2><Link to={`${C}/start#questions`} className="ex-link mt-6 inline-block">All questions</Link></div>
                    <div className="lg:col-span-8"><Faqs items={faqs.slice(0, 5)} /></div>
                </div>
            </Section>
        </>
    );
}
