import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, Minus } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import OrderFlow from '../../components/KkSystems/orders/OrderFlow';
import PhoneRow from '../../components/KkSystems/orders/PhoneRow';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { adminGroups, askApps, askCms, changes, cmsFeatures, faqs, packages, roleNames, roles, setup, shopFeatures, shopScreens, trades } from '../../data/ordersProduct';

const tabs = [['how', 'How it works'], ['shop', 'Shop app'], ['admin', 'Admin app'], ['suits', 'Who it suits'], ['cms', 'Website and CMS'], ['access', 'Access'], ['start', 'Getting started'], ['faq', 'Questions']].map(([id, label]) => ({ id, label }));

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const Mark = ({ on }) => (on
    ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" />
    : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);

const Box = ({ name, text, optional = false }) => (
    <div className={`rounded-xl border p-5 text-center ${optional ? 'border-dashed border-ex-ink' : 'border-ex-line bg-ex-surface'}`}>
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="mt-1 text-ex-muted">{text}</p>
    </div>
);

const AdminTour = () => {
    const [open, setOpen] = useState(adminGroups[0].id);
    return (
        <div className="mt-10">
            <div role="group" aria-label="Parts of the Admin app" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
                {adminGroups.map((g) => (
                    <button key={g.id} type="button" aria-pressed={open === g.id} onClick={() => setOpen(g.id)} className={`ex-btn ex-btn--sm shrink-0 ${open === g.id ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}>{g.name}</button>
                ))}
            </div>
            {adminGroups.map((g) => (
                <div key={g.id} hidden={open !== g.id} className="mt-8">
                    <h3 className="sr-only">{g.name}</h3>
                    <p className="mb-8 text-xl font-semibold">{g.text}</p>
                    <PhoneRow app="Admin app" screens={g.screens} />
                </div>
            ))}
        </div>
    );
};

export default function OrdersProduct() {
    const navigate = useNavigate();

    return (
        <EnitexaPageShell
            title="Two apps to run your business and all its shops"
            subtitle="Shops send orders from the Shop app. You manage orders, products, stock, staff and sales from the Admin app. Set up with your own name and products."
            backLabel="Products"
            onBack={() => navigate('/enitexa.ai/products')}
            actions={<Btn to={askApps} size="sm" arrow>Get it for my business</Btn>}
        >
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <SectionTabs items={tabs} base="/enitexa.ai/products/orders" label="On this page" className="" />

            <section id="how" className="scroll-mt-32 pt-14 sm:pt-20">
                <SectionHead title="One order, seen in both apps" text="Follow order 0097 from the shop counter to the main store. These are real app screens with sample data for a grocery business." />
                <div className="mt-10"><OrderFlow /></div>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="What changes in your business" />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg">
                    <thead><tr className="border-b border-ex-line"><th scope="col" className="w-1/2 py-4 pr-5 font-semibold text-ex-muted">Today</th><th scope="col" className="py-4 font-semibold text-ex-accent-text">With the two apps</th></tr></thead>
                    <tbody>{changes.map(([before, after]) => <tr key={before} className="border-b border-ex-line align-top"><td className="py-4 pr-5 text-ex-muted">{before}</td><td className="py-4 font-semibold">{after}</td></tr>)}</tbody>
                </table>
            </section>

            <section id="shop" className="scroll-mt-32 pt-24 sm:pt-32">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-6">
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">The Shop app: an order in a few taps</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ex-muted">For the person at the counter. Few buttons, large text and nothing to learn.</p>
                    </div>
                    <CheckList items={shopFeatures} className="text-lg sm:columns-2 sm:gap-8 lg:col-span-6 [&>li]:break-inside-avoid" />
                </div>
                <div className="mt-12"><PhoneRow app="Shop app" screens={shopScreens} /></div>
            </section>

            <section id="admin" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="The Admin app: the whole business in your hand" text="For the owner, managers and preparation staff. Each person sees only the parts they need." />
                <AdminTour />
            </section>

            <section id="suits" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="For any business that supplies its own shops" text="The two apps stay the same. The products, the words and the steps are yours." />
                <table className="mt-10 block w-full border-t-2 border-ex-ink text-left text-lg md:table">
                    <thead className="hidden md:table-header-group"><tr className="border-b border-ex-line text-ex-muted">{['Business', 'Shops order', 'What the main store gains'].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-medium">{h}</th>)}</tr></thead>
                    <tbody className="block md:table-row-group">
                        {trades.map(([name, order, gain]) => (
                            <tr key={name} className="block border-b border-ex-line py-4 md:table-row md:py-0">
                                <th scope="row" className="block font-bold md:table-cell md:py-4 md:pr-6">{name}</th>
                                <td className="block text-ex-muted md:table-cell md:py-4 md:pr-6">{order}</td>
                                <td className="block md:table-cell md:py-4">{gain}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="mt-6 text-lg text-ex-muted">We first designed it for a bakery and its shops. <Link to="/enitexa.ai/work/santhosh-bakery" className="ex-link">See the Santhosh Bakery project</Link></p>
            </section>

            <section id="cms" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="Add a website and CMS if you want one" text="The apps run the business inside. A website shows it to customers. The CMS is the page where you edit that website yourself. It is optional and built to order." />
                <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-4">
                    <Box name="Shop app" text="Each shop sends orders" />
                    <Box name="Admin app" text="You run orders, stock and staff" />
                    <Box name="CMS" text="You edit the website. Optional" optional />
                    <Box name="Website" text="Customers find you. Optional" optional />
                    <p className="ex-display rounded-xl bg-ex-ink p-5 text-center text-xl font-bold text-ex-bg sm:text-2xl lg:col-span-4">One product list and one database underneath</p>
                </div>
                <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <dl className="border-t-2 border-ex-ink">
                        {cmsFeatures.map(([name, text]) => (
                            <div key={name} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>
                        ))}
                    </dl>
                    <div className="min-w-0">
                        <table className="w-full border-t-2 border-ex-ink text-left">
                            <thead><tr className="border-b border-ex-line align-bottom"><th scope="col" className="py-4 pr-4 font-semibold">What you get</th><th scope="col" className="w-24 px-2 py-4 text-center font-semibold">Two apps</th><th scope="col" className="w-28 px-2 py-4 text-center font-semibold">Two apps and CMS</th></tr></thead>
                            <tbody>{packages.map(([name, apps, cms]) => <tr key={name} className="border-b border-ex-line"><th scope="row" className="py-3.5 pr-4 font-normal">{name}</th><td><Mark on={apps} /></td><td><Mark on={cms} /></td></tr>)}</tbody>
                        </table>
                        <div className="mt-7 flex flex-wrap gap-3"><Btn to={askApps} arrow>Ask for the two apps</Btn><Btn to={askCms} variant="ghost">Ask for apps and CMS</Btn></div>
                    </div>
                </div>
            </section>

            <section id="access" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="Everyone sees only their own work" text="These are the starting roles. You can change what one person is allowed to do. When you switch a login off, access stops at once." />
                <div className="mt-10 overflow-x-auto">
                    <table className="w-full min-w-[42rem] border-t-2 border-ex-ink text-left">
                        <thead><tr className="border-b border-ex-line"><th scope="col" className="py-4 pr-4 font-semibold">Can they…</th>{roleNames.map((r) => <th key={r} scope="col" className="px-2 py-4 text-center font-semibold">{r}</th>)}</tr></thead>
                        <tbody>{roles.map(([name, marks]) => <tr key={name} className="border-b border-ex-line"><th scope="row" className="py-3.5 pr-4 text-lg font-normal">{name}</th>{marks.map((on, i) => <td key={roleNames[i]}><Mark on={on} /></td>)}</tr>)}</tbody>
                    </table>
                </div>
            </section>

            <section id="start" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="Start with one shop" />
                <ol className="mt-10 border-t-2 border-ex-ink">
                    {setup.map(([name, text], i) => (
                        <li key={name} className="grid gap-x-8 gap-y-1 border-b border-ex-line py-5 sm:grid-cols-[18rem_1fr] sm:items-baseline"><h3 className="text-xl font-bold">{i + 1}. {name}</h3><p className="text-lg text-ex-muted">{text}</p></li>
                    ))}
                </ol>
            </section>

            <section id="faq" className="grid scroll-mt-32 gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Questions from owners</h2>
                    <Btn to={askApps} arrow className="mt-7">Ask your own</Btn>
                </div>
                <div className="border-t-2 border-ex-ink lg:col-span-8">
                    {faqs.map(([q, a]) => (
                        <details key={q} className="group border-b border-ex-line">
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-ex-muted transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                            <p className="max-w-2xl pb-6 text-lg leading-relaxed text-ex-muted">{a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </EnitexaPageShell>
    );
}
