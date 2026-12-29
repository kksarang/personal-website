import React, { useState } from 'react';
import { productDetails, statusNotes } from '../../../data/enitexaProducts';
import BusinessBoard from '../../MultiStore/BusinessBoard';
import { BrowserFrame, Btn, CheckList } from '../kit';

const Screen = ({ screen, name, wide }) => (screen.phones ? (
    screen.phones.map(([src, alt]) => (
        <img key={src} src={src} alt={alt} loading="lazy" className="block w-auto rounded-[1.1rem] border-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:rounded-[1.8rem] sm:border-[6px]" style={{ borderColor: '#1b1d1f', height: '86%' }} />
    ))
) : (
    <BrowserFrame src={screen.image} alt={`${name}: ${screen.label}`} url={screen.url} className={wide ? 'w-[90%] sm:w-[78%]' : 'w-[90%]'} />
));

/** One product with its real screens to switch between. `wide` gives the screens the full width. */
const ProductShowcase = ({ product, wide = false, flip = false }) => {
    const { color, madeFor, runsOn, flow, screens } = productDetails[product.id];
    const [at, setAt] = useState(0);

    const visual = flow ? <BusinessBoard /> : (
        <div>
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${wide ? 'sm:aspect-[16/9]' : ''}`} style={{ backgroundColor: color }}>
                <div className="absolute inset-0 flex items-center justify-center gap-5 sm:gap-10"><Screen screen={screens[at]} name={product.name} wide={wide} /></div>
            </div>
            {screens.length > 1 ? (
                <div role="group" aria-label={`${product.name} screens`} className="mt-3 flex gap-x-1 overflow-x-auto [scrollbar-width:none]">
                    {screens.map((s, i) => (
                        <button key={s.label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-11 shrink-0 rounded-lg px-4 font-semibold ${i === at ? 'bg-ex-ink text-ex-bg' : 'text-ex-muted hover:text-ex-ink'}`}>{s.label}</button>
                    ))}
                </div>
            ) : null}
        </div>
    );
    const intro = (
        <>
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{product.name}</h2>
            <p className="mt-3"><b className="font-semibold text-ex-accent-text">{product.status}.</b> <span className="text-ex-muted">{statusNotes[product.status]}</span></p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ex-muted">{product.summary}</p>
        </>
    );
    const facts = (
        <dl className="border-t border-ex-line max-sm:hidden">
            {[['Made for', madeFor], ['Runs on', runsOn]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ex-line py-3"><dt className="text-ex-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
        </dl>
    );
    const actions = (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Btn to={product.primary.to} arrow>{product.primary.label}</Btn>
            {product.secondary ? <Btn to={product.secondary.to} variant="plain" className="!px-0 text-ex-muted hover:text-ex-ink">{product.secondary.label}</Btn> : null}
        </div>
    );

    if (wide) {
        return (
            <section id={product.id} className="scroll-mt-32 pt-16 sm:pt-28">
                <div className="grid gap-x-14 gap-y-7 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7">{intro}</div>
                    <div className="lg:col-span-5">{facts}</div>
                </div>
                <div className="mt-8 sm:mt-10">{visual}</div>
                <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                    <CheckList items={product.points} className="lg:flex lg:flex-wrap lg:gap-x-8 lg:gap-y-2 lg:space-y-0" />
                    <div className="shrink-0">{actions}</div>
                </div>
            </section>
        );
    }
    return (
        <section id={product.id} className="grid scroll-mt-32 items-center gap-8 pt-16 sm:pt-28 lg:grid-cols-12 lg:gap-14">
            <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                {intro}
                <CheckList items={product.points} className="mt-6" />
                <div className="mt-6">{facts}</div>
                <div className="mt-7">{actions}</div>
            </div>
            <div className="min-w-0 lg:col-span-7">{visual}</div>
        </section>
    );
};

export default ProductShowcase;
