import React from 'react';
import { statusNotes } from '../../../data/enitexaProducts';
import { Btn, CheckList } from '../kit';
import ProductStage from './ProductStage';

/** One product as a card. `row` puts the screens beside the text on large screens. */
const ProductCard = ({ product, row = false }) => {
    return (
        <article id={product.id} className={`flex scroll-mt-36 flex-col overflow-hidden rounded-[1.75rem] border border-ex-line bg-ex-surface ${row ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.5fr_1fr]' : ''}`}>
            <ProductStage product={product} fill={row} />
            <div className="flex flex-1 flex-col p-5 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-tight">{product.name}</h3><p className="font-semibold text-ex-accent-text" title={statusNotes[product.status]}>{product.status}</p></div>
                <p className="mt-3 text-lg leading-relaxed text-ex-muted">{product.summary}</p>
                <CheckList items={product.points} className="mb-8 mt-5" />
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Btn to={product.primary.to} arrow>{product.primary.label}</Btn>
                    {product.secondary ? <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn> : null}
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
