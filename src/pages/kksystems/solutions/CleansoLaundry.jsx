import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Plus } from 'lucide-react';
import EnitexaPageShell from '../../../components/KkSystems/EnitexaPageShell';
import OrderJourney from '../../../components/KkSystems/cleanso/OrderJourney';
import { CustomerPhone, RiderPhone, StoreConsole } from '../../../components/KkSystems/cleanso/Screens';
import { BrowserFrame, Btn, CheckList, SectionHead } from '../../../components/KkSystems/kit';
import { audiences, comparison, faqs, journey, modules, ORDER_ID, rollout } from '../../../data/cleanso';

const SITE = 'https://kksarang.github.io/laundry/';

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const SHARED = ['Orders', 'Prices', 'Garment tags', 'Payments', 'Riders', 'Stock', 'Staff roles', 'Reports'];

const Flow = () => <span aria-hidden="true" className="mx-auto block h-10 w-px bg-ex-ink" />;

const Architecture = () => (
    <div className="mt-12">
        <div className="grid gap-4 sm:grid-cols-3">
            {[['Customer app', 'iOS and Android'], ['Rider app', 'iOS and Android'], ['CMS and POS', 'Browser, tablet or counter PC']].map(([name, text]) => (
                <div key={name}>
                    <div className="rounded-xl border border-ex-line bg-ex-bg p-5 text-center">
                        <h3 className="text-xl font-bold">{name}</h3>
                        <p className="mt-1 text-ex-muted">{text}</p>
                    </div>
                    <Flow />
                </div>
            ))}
        </div>
        <div className="rounded-xl p-6 text-center sm:p-8" style={{ backgroundColor: '#0c5a53', color: '#fff' }}>
            <p className="ex-display text-2xl font-bold sm:text-3xl">Cleanso cloud: one order, {ORDER_ID}, seen by everyone</p>
            <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 text-lg" style={{ color: '#d5eeea' }}>
                {SHARED.map((s) => <li key={s}>{s}</li>)}
            </ul>
        </div>
        <div className="hidden sm:block"><Flow /></div>
        <div className="grid gap-4 max-sm:mt-4 sm:grid-cols-3">
            {[['Payments', 'UPI, cards and cash records'], ['Messages', 'Push, SMS and WhatsApp updates'], ['Maps', 'Addresses, pickup areas and routes']].map(([name, text]) => (
                <div key={name} className="rounded-xl border border-ex-line bg-ex-bg p-5 text-center">
                    <h3 className="text-lg font-bold">{name}</h3>
                    <p className="mt-1 text-ex-muted">{text}</p>
                </div>
            ))}
        </div>
    </div>
);

export default function CleansoLaundry() {
    const navigate = useNavigate();
    const [tab, setTab] = useState(modules[0].id);
    const active = modules.find((m) => m.id === tab);

    return (
        <EnitexaPageShell
            title="Cleanso: laundry software that works like a food delivery app"
            subtitle="Think of Swiggy or Zomato, but for clothes and under your own brand. Customers book, riders collect and deliver, and your store runs it all from one console."
            backLabel="Products"
            onBack={() => navigate('/enitexa.ai/products')}
            actions={<a href={SITE} target="_blank" rel="noreferrer" className="ex-btn ex-btn--ghost ex-btn--sm">Cleanso website <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>}
        >
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <section aria-label="How an order moves through Cleanso">
                <OrderJourney />
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Btn to="/enitexa.ai/contact" arrow>Get Cleanso for your laundry</Btn>
                    <p className="text-ex-muted">In development, with setups planned for India, the UAE and the GCC.</p>
                </div>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="You already know how it works" text="Your customers have ordered dinner this way for years. Cleanso gives laundry the same habit." />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg">
                    <thead>
                        <tr className="border-b border-ex-line">
                            <th scope="col" className="w-[42%] py-4 pr-4 font-semibold text-ex-muted">In a food delivery app</th>
                            <th scope="col" className="py-4 font-semibold text-ex-accent-text">In Cleanso</th>
                        </tr>
                    </thead>
                    <tbody>
                        {comparison.map(([food, laundry]) => (
                            <tr key={food} className="border-b border-ex-line align-top">
                                <td className="py-4 pr-4 text-ex-muted">{food}</td>
                                <td className="py-4 font-semibold">{laundry}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Three apps, each made for one job" />
                <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose an app">
                    {modules.map((m) => (
                        <button key={m.id} type="button" aria-pressed={m.id === tab} onClick={() => setTab(m.id)} className={`ex-btn ${m.id === tab ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}>{m.name}</button>
                    ))}
                </div>
                <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-5">
                        <h3 className="text-3xl font-bold">{active.name}</h3>
                        <p className="mt-3 text-lg leading-relaxed text-ex-muted">{active.text}</p>
                        <CheckList items={active.features} className="mt-6 text-lg" />
                        <p className="mt-6 text-lg font-semibold text-ex-accent-text">{active.price}</p>
                    </div>
                    <div className="flex min-h-[30rem] items-center justify-center gap-6 overflow-hidden rounded-2xl p-5 sm:p-8 lg:col-span-7" style={{ backgroundColor: '#0c5a53' }}>
                        {tab === 'customer' ? <><CustomerPhone step={0} /><CustomerPhone step={4} className="max-sm:hidden" /></> : null}
                        {tab === 'rider' ? <><RiderPhone step={3} className="max-sm:hidden" /><RiderPhone step={4} /></> : null}
                        {tab === 'store' ? <StoreConsole step={active.step} className="w-full" /> : null}
                    </div>
                </div>
            </section>

            <section className="mt-24 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12">
                <SectionHead title="One system underneath" text="All three apps read and write the same order. When a rider scans a bag, the store and the customer see it straight away." />
                <Architecture />
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Flat yearly pricing" text="Prices are per year and come from the Cleanso website. No commission is taken on your orders." />
                <div className="mt-10 border-t-2 border-ex-ink">
                    {modules.map((m) => (
                        <div key={m.id} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-ex-line py-5">
                            <h3 className="text-xl font-bold">{m.name}</h3>
                            <p className="text-xl">{m.price}</p>
                        </div>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7">
                        <div>
                            <h3 className="text-2xl font-bold sm:text-3xl">Full bundle</h3>
                            <p className="mt-1 text-ex-muted">All three together, ₹5,000 less than buying them one by one.</p>
                        </div>
                        <p className="ex-display text-3xl font-extrabold text-ex-accent-text sm:text-4xl">₹30,000 a year</p>
                    </div>
                </div>
            </section>

            <section className="grid gap-14 pt-24 sm:pt-32 lg:grid-cols-2 lg:gap-20">
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Who it suits</h2>
                    <dl className="mt-8 border-t border-ex-line">
                        {audiences.map(([name, text]) => (
                            <div key={name} className="border-b border-ex-line py-5">
                                <dt className="text-xl font-bold">{name}</dt>
                                <dd className="mt-1 text-lg text-ex-muted">{text}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Getting started</h2>
                    <ol className="mt-8 border-t border-ex-line">
                        {rollout.map(([name, text], i) => (
                            <li key={name} className="border-b border-ex-line py-5">
                                <h3 className="text-xl font-bold">{i + 1}. {name}</h3>
                                <p className="mt-1 text-lg text-ex-muted">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="grid items-center gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-7"><BrowserFrame src="/assets/work/cleanso.webp" alt="Cleanso website home page" url="kksarang.github.io/laundry" /></div>
                <div className="lg:col-span-5">
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">See the Cleanso website</h2>
                    <p className="mt-4 text-lg leading-relaxed text-ex-muted">Read the full plans there, or ask us to walk you through the {journey.length} order stages using your own services and prices.</p>
                    <a href={SITE} target="_blank" rel="noreferrer" className="ex-btn ex-btn--ghost mt-6">Open the website <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
            </section>

            <section className="grid gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">Questions from laundry owners</h2>
                <div className="border-t border-ex-line lg:col-span-8">
                    {faqs.map(([q, a]) => (
                        <details key={q} className="group border-b border-ex-line">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                                {q}
                                <Plus className="h-5 w-5 shrink-0 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                            </summary>
                            <p className="max-w-2xl pb-6 leading-relaxed text-ex-muted">{a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </EnitexaPageShell>
    );
}
