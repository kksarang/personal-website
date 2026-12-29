import React from 'react';
import { productDetails, statusNotes } from '../../../data/enitexaProducts';
import { Btn, CheckList } from '../kit';
import ProductStage from './ProductStage';

/** One product as a card. `row` puts the screens beside the text on large screens. */
const ProductCard = ({ product, row = false }) => {
    const { madeFor, runsOn } = productDetails[product.id];
    return (
        <article id={product.id} className={`flex scroll-mt-36 flex-col overflow-hidden rounded-2xl border border-ex-line bg-ex-surface ${row ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.2fr_1fr]' : ''}`}>
            <ProductStage product={product} fill={row} />
            <div className="flex flex-1 flex-col p-5 sm:p-8">
                <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-tight">{product.name}</h3>
                <p className="mt-1.5"><b className="font-semibold text-ex-accent-text">{product.status}.</b> <span className="text-ex-muted">{statusNotes[product.status]}</span></p>
                <p className="mt-4 text-lg leading-relaxed text-ex-muted">{product.summary}</p>
                <CheckList items={product.points} className="mt-5" />
                <dl className="mb-7 mt-6 border-t border-ex-line">{[['Made for', madeFor], ['Runs on', runsOn]].map(([k, v]) => <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-ex-line py-2.5"><dt className="text-ex-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Btn to={product.primary.to} arrow>{product.primary.label}</Btn>
                    {product.secondary ? <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn> : null}
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
