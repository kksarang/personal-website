import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { heroShowcase } from '../../data/enitexaShowcase';
import { BrowserFrame, PhoneFrame } from './kit';

const ROTATE_MS = 6000;

/** Product switcher: the panel takes on the colour of the product being shown. */
const HeroShowcase = () => {
    const [active, setActive] = useState(0);
    // Rotation stops for good once the visitor chooses a product.
    const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const item = heroShowcase[active];

    useEffect(() => {
        if (!auto) return undefined;
        const timer = setTimeout(() => setActive((i) => (i + 1) % heroShowcase.length), ROTATE_MS);
        return () => clearTimeout(timer);
    }, [auto, active]);

    return (
        <div>
            <div className="ex-stage relative overflow-hidden rounded-2xl px-4 pt-6 sm:rounded-3xl sm:px-12 sm:pt-12 lg:px-24 lg:pt-16" style={{ backgroundColor: item.color }}>
                <div className="relative h-[15rem] sm:h-[24rem] lg:h-[34rem]" key={item.id}>
                    <div className="ex-screen mr-10 sm:mr-24 lg:mr-32">
                        <BrowserFrame src={item.desktop} alt={`${item.name} on desktop`} url={item.url} eager />
                    </div>
                    <div className="ex-screen ex-screen--late absolute right-0 top-10 w-[6.5rem] sm:top-20 sm:w-48 lg:top-24 lg:w-60">
                        <PhoneFrame src={item.mobile} alt={`${item.name} on a phone`} />
                    </div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-x-4 lg:grid-cols-4 lg:gap-x-6" role="group" aria-label="Choose a product to preview">
                {heroShowcase.map((product, i) => {
                    const on = i === active;
                    return (
                        <button
                            key={product.id}
                            type="button"
                            aria-pressed={on}
                            onClick={() => { setAuto(false); setActive(i); }}
                            className="group relative self-start border-t-2 border-ex-line py-4 text-left"
                        >
                            {on ? (
                                <span
                                    key={`${product.id}-${auto}`}
                                    className={`absolute -top-0.5 left-0 h-0.5 w-full bg-ex-accent ${auto ? 'ex-progress' : ''}`}
                                    style={{ animationDuration: `${ROTATE_MS}ms` }}
                                />
                            ) : null}
                            <span className={`block font-semibold ${on ? 'text-ex-ink' : 'text-ex-muted group-hover:text-ex-ink'}`}>{product.name}</span>
                            <span className="mt-0.5 block text-sm text-ex-faint">{product.kind}</span>
                        </button>
                    );
                })}
            </div>
            <Link to={item.to} className="ex-link mt-2 inline-flex items-center gap-1.5">
                View {item.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
        </div>
    );
};

export default HeroShowcase;
