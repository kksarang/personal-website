import React from 'react';
import { productDetails, statusNotes } from '../../../data/enitexaProducts';
import BusinessBoard from '../../MultiStore/BusinessBoard';
import { Btn, CheckList } from '../kit';
import ProductStage from './ProductStage';

/** One product across the full width, with its real screens or its live board. */
const ProductShowcase = ({ product }) => {
    const { madeFor, runsOn, flow } = productDetails[product.id];
    return (
        <section id={product.id} className="scroll-mt-32 pt-16 sm:pt-28">
            <div className="grid gap-x-14 gap-y-7 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{product.name}</h2>
                    <p className="mt-3"><b className="font-semibold text-ex-accent-text">{product.status}.</b> <span className="text-ex-muted">{statusNotes[product.status]}</span></p>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-ex-muted">{product.summary}</p>
                </div>
                <dl className="border-t border-ex-line max-sm:hidden lg:col-span-5">
                    {[['Made for', madeFor], ['Runs on', runsOn]].map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ex-line py-3"><dt className="text-ex-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
                    ))}
                </dl>
            </div>
            <div className="mt-8 sm:mt-10">{flow ? <BusinessBoard /> : <ProductStage product={product} wide />}</div>
            <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                <CheckList items={product.points} className="lg:flex lg:flex-wrap lg:gap-x-8 lg:gap-y-2 lg:space-y-0" />
                <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
                    <Btn to={product.primary.to} arrow>{product.primary.label}</Btn>
                    {product.secondary ? <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn> : null}
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
