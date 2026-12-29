import React, { useState } from 'react';
import { productDetails } from '../../../data/enitexaProducts';
import { BrowserFrame } from '../kit';

/** A product's real screens on its own colour, with buttons to switch between them.
 *  `fill` stretches the colour to the height of the row; use it for a product with one screen. */
const ProductStage = ({ product, wide = false, fill = false }) => {
    const { color, screens } = productDetails[product.id];
    const [at, setAt] = useState(0);
    const screen = screens[at];
    return (
        <div className={fill ? 'lg:h-full' : ''}>
            <div className={`relative aspect-[4/3] overflow-hidden ${fill ? 'lg:aspect-auto lg:h-full' : ''} ${wide ? 'rounded-2xl sm:aspect-[16/9]' : 'sm:aspect-[16/10]'}`} style={{ backgroundColor: color }}>
                <div className="absolute inset-0 flex items-center justify-center gap-5 sm:gap-10">
                    {screen.phones ? screen.phones.map(([src, alt]) => (
                        <img key={src} src={src} alt={alt} loading="lazy" className="block w-auto rounded-[1.1rem] border-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:rounded-[1.8rem] sm:border-[6px]" style={{ borderColor: '#1b1d1f', height: '86%' }} />
                    )) : <BrowserFrame src={screen.image} alt={`${product.name}: ${screen.label}`} url={screen.url} className={wide ? 'w-[90%] sm:w-[78%]' : 'w-[86%] sm:w-[80%]'} />}
                </div>
            </div>
            {screens.length > 1 ? (
                <div role="group" aria-label={`${product.name} screens`} className={`flex gap-x-1 overflow-x-auto [scrollbar-width:none] ${wide ? 'mt-3' : 'border-b border-ex-line px-3 py-2 sm:px-5'}`}>
                    {screens.map((s, i) => (
                        <button key={s.label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-11 shrink-0 rounded-lg px-3.5 font-semibold ${i === at ? 'bg-ex-ink text-ex-bg' : 'text-ex-muted hover:text-ex-ink'}`}>{s.label}</button>
                    ))}
                </div>
            ) : null}
        </div>
    );
};

export default ProductStage;
