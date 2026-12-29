import React from 'react';
import { productDetails, statusNotes } from '../../../data/enitexaProducts';
import { Btn, CheckList } from '../kit';
import ProductStage from './ProductStage';

/** One product across the page: its screens beside what the buyer gains. `flip` puts the screens on the right. */
const ProductCard = ({ product, flip = false }) => {
    const { gain, madeFor, runsOn } = productDetails[product.id];
    return (
        <article id={product.id} className={`scroll-mt-36 overflow-hidden rounded-[1.75rem] border border-ex-line bg-ex-surface lg:grid ${flip ? 'lg:grid-cols-[1fr_1.4fr]' : 'lg:grid-cols-[1.4fr_1fr]'}`}>
            <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}><ProductStage product={product} fill /></div>
            <div className="flex flex-col p-6 sm:p-10">
                <p className="flex flex-wrap justify-between gap-x-4 text-lg"><b>{product.name}</b><span className="font-semibold text-ex-accent-text" title={statusNotes[product.status]}>{product.status}</span></p>
                <h3 className="mt-4 text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.05]">{gain}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ex-muted">{product.summary}</p>
                <CheckList items={product.points} className="mt-5 text-lg" />
                <dl className="mb-8 mt-6">{[['Made for', madeFor], ['Runs on', runsOn]].map(([k, v]) => <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-t border-ex-line py-2.5"><dt className="text-ex-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Btn to={product.primary.to} arrow>{product.primary.label}</Btn>
                    {product.secondary ? <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn> : null}
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
