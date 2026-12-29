import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import BuildToOrder from '../../components/KkSystems/products/BuildToOrder';
import MultiStoreBand from '../../components/KkSystems/products/MultiStoreBand';
import ProductCard from '../../components/KkSystems/products/ProductCard';
import ProductShowcase from '../../components/KkSystems/products/ProductShowcase';
import { SectionHead } from '../../components/KkSystems/kit';
import { productDetails, productFaqs, setupSteps } from '../../data/enitexaProducts';
import { products } from '../../data/enitexaShowcase';

const tabs = [...products.map(({ id }) => ({ id, label: productDetails[id].short })), { id: 'compare', label: 'Compare' }, { id: 'more', label: 'Build to order' }];
const cleanso = products.find((p) => p.id === 'cleanso');
const others = products.filter((p) => !['multistore', 'cleanso'].includes(p.id));

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: productFaqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export default function Products() {
    const navigate = useNavigate();

    return (
        <EnitexaPageShell
            shellHeader="toolbar"
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <header className="grid gap-x-14 gap-y-6 pb-12 pt-6 sm:pb-16 sm:pt-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
                <h1 className="text-[clamp(2.6rem,6.2vw,5.25rem)] leading-[0.98]">Software we made, ready to become yours</h1>
                <p className="text-lg leading-relaxed text-ex-muted sm:text-xl">SaaS platforms, mobile apps and management systems made by Enitexa.Ai. Look through the screens, open the demos, then tell us what to change.</p>
            </header>
            <SectionTabs items={tabs} base="/enitexa.ai/products" label="Products" className="" />

            <MultiStoreBand />
            <ProductShowcase product={cleanso} />

            <section className="pt-24 sm:pt-32">
                <SectionHead title="More to open and try" text="Real screens. Switch between them, then open the product." />
                <div className="mt-10 grid gap-5 lg:grid-cols-2">{others.map((p, i) => <ProductCard key={p.id} product={p} row={i === others.length - 1 && others.length % 2 === 1} />)}</div>
            </section>

            <section id="compare" className="scroll-mt-32 pt-24 sm:pt-32">
                <SectionHead title="Which one is closest to you?" text="Start from the nearest match. It is quicker than starting from nothing." />
                <table className="mt-10 block w-full border-t-2 border-ex-ink text-left md:table">
                    <thead className="hidden md:table-header-group">
                        <tr className="border-b border-ex-line text-ex-muted">
                            {['Product', 'Made for', 'Runs on', 'Today', 'Next step'].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-medium">{h}</th>)}
                        </tr>
                    </thead>
                    <tbody className="block md:table-row-group">
                        {products.map((p) => (
                            <tr key={p.id} className="block border-b border-ex-line py-5 md:table-row md:py-0">
                                <th scope="row" className="block text-xl font-bold md:table-cell md:py-5 md:pr-6">{p.name}</th>
                                <td className="mt-1 block md:table-cell md:py-5 md:pr-6">{productDetails[p.id].madeFor}</td>
                                <td className="block text-ex-muted md:table-cell md:py-5 md:pr-6">{productDetails[p.id].runsOn}</td>
                                <td className="block font-semibold text-ex-accent-text md:table-cell md:py-5 md:pr-6">{p.status}</td>
                                <td className="block md:table-cell md:py-5"><Link to={p.primary.to} className="ex-link inline-flex min-h-11 items-center md:min-h-0">{p.primary.label}</Link></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <BuildToOrder />

            <section className="pt-24 sm:pt-32">
                <SectionHead title="From demo to your own system" />
                <ol className="mt-10 grid border-t-2 border-ex-ink sm:grid-cols-2 lg:grid-cols-4">
                    {setupSteps.map(([name, text], i) => (
                        <li key={name} className="border-b border-ex-line py-6 pr-6 lg:border-b-0">
                            <h3 className="text-2xl font-bold">{i + 1}. {name}</h3>
                            <p className="mt-2 text-lg text-ex-muted">{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="grid gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-16">
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">Before you ask</h2>
                <div className="border-t-2 border-ex-ink lg:col-span-8">
                    {productFaqs.map(({ q, a }) => (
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
