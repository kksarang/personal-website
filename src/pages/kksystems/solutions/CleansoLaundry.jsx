import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Minus, Plus } from 'lucide-react';
import EnitexaPageShell from '../../../components/KkSystems/EnitexaPageShell';
import OrderJourney from '../../../components/KkSystems/cleanso/OrderJourney';
import AppScreens from '../../../components/KkSystems/cleanso/AppScreens';
import ConsoleDemo from '../../../components/KkSystems/cleanso/ConsoleDemo';
import { BrowserFrame, Btn, CheckList, SectionHead } from '../../../components/KkSystems/kit';
import { alternatives, audiences, comparison, customerScreens, faqs, messages, modules, ORDER_ID, planMatrix, problems, riderScreens, roles, rollout, siteShots } from '../../../data/cleanso';

const SITE = 'https://kksarang.github.io/laundry/';

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const SHARED = ['Orders', 'Prices', 'Garment tags', 'Payments', 'Riders', 'Stock', 'Staff roles', 'Reports'];

const SECTIONS = [['Problems solved', 'problems'], ['Customer app', 'customer'], ['Rider app', 'rider'], ['Store console', 'store'], ['How it connects', 'system'], ['Messages and roles', 'control'], ['Pricing', 'pricing'], ['Getting started', 'start'], ['Questions', 'faq']];

const AppIntro = ({ app, title }) => (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ex-muted">{app.text}</p>
            <p className="mt-4 text-lg font-semibold text-ex-accent-text">{app.price}</p>
        </div>
        <CheckList items={app.features} className="text-lg sm:columns-2 sm:gap-8 lg:col-span-6 [&>li]:break-inside-avoid" />
    </div>
);

const Mark = ({ on }) => (on
    ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" />
    : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);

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
    const byId = Object.fromEntries(modules.map((m) => [m.id, m]));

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

            <nav aria-label="On this page" className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-y border-ex-line py-5">
                {SECTIONS.map(([label, id]) => <Link key={id} to={`#${id}`} className="font-semibold text-ex-muted hover:text-ex-ink">{label}</Link>)}
            </nav>

            <section id="problems" className="scroll-mt-28 pt-20 sm:pt-28">
                <SectionHead title="What changes in your laundry" />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg">
                    <thead><tr className="border-b border-ex-line"><th scope="col" className="w-1/2 py-4 pr-5 font-semibold text-ex-muted">Today</th><th scope="col" className="py-4 font-semibold text-ex-accent-text">With Cleanso</th></tr></thead>
                    <tbody>{problems.map(([before, after]) => <tr key={before} className="border-b border-ex-line align-top"><td className="py-4 pr-5 text-ex-muted">{before}</td><td className="py-4 font-semibold">{after}</td></tr>)}</tbody>
                </table>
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

            <section id="customer" className="scroll-mt-28 pt-24 sm:pt-32">
                <AppIntro app={byId.customer} title="The customer app, screen by screen" />
                <div className="mt-12"><AppScreens screens={customerScreens} /></div>
            </section>

            <section id="rider" className="scroll-mt-28 pt-24 sm:pt-32">
                <AppIntro app={byId.rider} title="The rider app, from first job to last" />
                <div className="mt-12"><AppScreens screens={riderScreens} /></div>
            </section>

            <section id="store" className="scroll-mt-28 pt-24 sm:pt-32">
                <AppIntro app={byId.store} title="The store console, ready to click" />
                <div className="mt-12"><ConsoleDemo /></div>
            </section>

            <section id="system" className="mt-24 scroll-mt-28 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12">
                <SectionHead title="One system underneath" text="All three apps read and write the same order. When a rider scans a bag, the store and the customer see it straight away." />
                <Architecture />
            </section>

            <section id="control" className="scroll-mt-28 pt-24 sm:pt-32">
                <SectionHead title="Everyone hears what they need to" text="One change of status updates three people, each in their own words." />
                <div className="mt-10 overflow-x-auto">
                    <table className="w-full min-w-[46rem] border-t-2 border-ex-ink text-left">
                        <thead><tr className="border-b border-ex-line text-ex-muted">{['Stage', 'Customer', 'Store', 'Rider'].map((h) => <th key={h} scope="col" className="py-4 pr-6 font-semibold">{h}</th>)}</tr></thead>
                        <tbody>{messages.map(([stage, ...rest]) => <tr key={stage} className="border-b border-ex-line align-top"><th scope="row" className="py-4 pr-6 text-lg font-bold">{stage}</th>{rest.map((t, i) => <td key={i} className="py-4 pr-6">{t}</td>)}</tr>)}</tbody>
                    </table>
                </div>

                <h3 className="mt-20 text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-tight">Staff see only their own work</h3>
                <p className="mt-3 max-w-2xl text-lg text-ex-muted">A typical starting setup. You can change what each role is allowed to do.</p>
                <div className="mt-8 overflow-x-auto">
                    <table className="w-full min-w-[42rem] border-t-2 border-ex-ink text-left">
                        <thead><tr className="border-b border-ex-line text-ex-muted"><th scope="col" className="py-4 font-semibold">Permission</th>{roles.names.map((n) => <th key={n} scope="col" className="px-2 py-4 text-center font-semibold">{n}</th>)}</tr></thead>
                        <tbody>{roles.rows.map(([label, cells]) => <tr key={label} className="border-b border-ex-line"><th scope="row" className="py-3.5 font-semibold">{label}</th>{cells.map((on, i) => <td key={roles.names[i]} className="px-2 py-3.5"><Mark on={on} /></td>)}</tr>)}</tbody>
                    </table>
                </div>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Compared with the other ways" />
                <div className="mt-10 border-t-2 border-ex-ink">
                    {alternatives.map(([name, other, ours]) => (
                        <div key={name} className="grid gap-x-10 gap-y-2 border-b border-ex-line py-6 md:grid-cols-[1fr_1.4fr_1.4fr]">
                            <h3 className="text-xl font-bold">{name}</h3>
                            <p className="text-lg text-ex-muted">{other}</p>
                            <p className="text-lg font-semibold">Cleanso: {ours.charAt(0).toLowerCase() + ours.slice(1)}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="pricing" className="scroll-mt-28 pt-24 sm:pt-32">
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
                <div className="mt-14 overflow-x-auto">
                    <table className="w-full min-w-[44rem] text-left">
                        <caption className="pb-5 text-left text-2xl font-bold">What each plan includes</caption>
                        <thead><tr className="border-y border-ex-line text-ex-muted"><th scope="col" className="py-4 font-semibold">Feature</th>{['CMS and POS', 'Rider app', 'Customer app', 'Full bundle'].map((h) => <th key={h} scope="col" className="px-2 py-4 text-center font-semibold">{h}</th>)}</tr></thead>
                        {planMatrix.map(([group, rows]) => (
                            <tbody key={group}>
                                <tr><th scope="colgroup" colSpan={5} className="pb-3 pt-8 text-lg font-bold">{group}</th></tr>
                                {rows.map(([label, ...cells]) => <tr key={label} className="border-t border-ex-line"><th scope="row" className="py-3 font-normal">{label}</th>{cells.map((on, k) => <td key={k} className="px-2 py-3"><Mark on={on} /></td>)}</tr>)}
                            </tbody>
                        ))}
                    </table>
                </div>
            </section>

            <section id="start" className="grid scroll-mt-28 gap-14 pt-24 sm:pt-32 lg:grid-cols-2 lg:gap-20">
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

            <section className="pt-24 sm:pt-32">
                <SectionHead title="The Cleanso website" text="It has its own site, with plans for each app and pages for single stores, chains and franchises." action={<a href={SITE} target="_blank" rel="noreferrer" className="ex-btn ex-btn--ghost">Open the website <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>} />
                <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
                    {siteShots.map(([src, label]) => (
                        <figure key={src}><BrowserFrame src={src} alt={`Cleanso website, ${label}`} url="kksarang.github.io/laundry" /><figcaption className="mt-3 text-lg font-semibold">{label}</figcaption></figure>
                    ))}
                </div>
            </section>

            <section id="faq" className="grid scroll-mt-28 gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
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
