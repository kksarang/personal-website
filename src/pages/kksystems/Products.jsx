import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import ProductRow from '../../components/KkSystems/ProductRow';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { buildToOrder, products } from '../../data/enitexaShowcase';

const SECTORS = ['All', ...new Set(buildToOrder.map((p) => p.sector))];

export default function Products() {
    const navigate = useNavigate();
    const [sector, setSector] = useState('All');
    const visible = sector === 'All' ? buildToOrder : buildToOrder.filter((p) => p.sector === sector);

    return (
        <EnitexaPageShell
            title="Our products, ready to shape around your business"
            subtitle="SaaS platforms, mobile apps and management systems made by Enitexa.Ai. Open the demos in your browser, then tell us what to change."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <div className="space-y-20 border-t border-ex-line pt-16 sm:space-y-28 sm:pt-20">
                {products.map((product, i) => (
                    <ProductRow key={product.id} product={product} flip={i % 2 === 1} detailed />
                ))}
            </div>

            <section id="more" className="scroll-mt-28 pt-24 sm:pt-32">
                <SectionHead
                    title={`+ ${buildToOrder.length} more systems we build to order`}
                    text="These are not boxed products. Each is a scope we know how to build, and yours is made around your branches, prices and staff."
                />
                <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by sector">
                    {SECTORS.map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={sector === item}
                            onClick={() => setSector(item)}
                            className={`ex-btn ex-btn--sm ${sector === item ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <ul className="mt-8 grid gap-x-10 border-t border-ex-line md:grid-cols-2">
                    {visible.map((p) => (
                        <li key={p.name} className="border-b border-ex-line py-6">
                            <h3 className="text-xl font-bold">{p.name}</h3>
                            <p className="mt-1.5 text-ex-muted">{p.text}</p>
                            <p className="mt-2 text-ex-faint">{p.modules}</p>
                        </li>
                    ))}
                </ul>
                <div className="mt-10 flex flex-col items-start gap-6 rounded-2xl bg-ex-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
                    <div className="flex items-start gap-4">
                        <Plus className="mt-1 h-7 w-7 shrink-0 text-ex-accent-text" aria-hidden="true" />
                        <div>
                            <h3 className="text-2xl font-bold">Your trade is not on the list?</h3>
                            <p className="mt-1 text-lg text-ex-muted">Describe a normal working day. We will reply with what the software should do.</p>
                        </div>
                    </div>
                    <Btn to="/enitexa.ai/contact" arrow>Tell us about it</Btn>
                </div>
            </section>
        </EnitexaPageShell>
    );
}
