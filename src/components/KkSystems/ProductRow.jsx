import React from 'react';
import { BrowserFrame, Btn, CheckList } from './kit';

/** One product: copy on one side, its real screen on the other. */
const ProductRow = ({ product, flip = false, detailed = false }) => (
    <article id={product.id} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
            <h3 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-tight">{product.name}</h3>
            {product.status ? <p className="mt-2 font-semibold text-ex-accent-text">{product.status}</p> : null}
            <p className="mt-4 text-lg leading-relaxed text-ex-muted">{product.summary}</p>
            {detailed ? <CheckList items={product.points} className="mt-6" /> : null}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Btn to={product.primary.to} variant="ghost" arrow>{product.primary.label}</Btn>
                {product.secondary ? (
                    <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn>
                ) : null}
            </div>
        </div>
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
            <BrowserFrame src={product.image} alt={`${product.name} screen`} url={product.url} />
        </div>
    </article>
);

export default ProductRow;
