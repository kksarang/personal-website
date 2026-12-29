import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { heroShowcase } from '../../data/enitexaShowcase';
import { BrowserFrame, PhoneFrame } from './kit';

const ROTATE_MS = 6000;

/** The home hero. The whole panel takes the colour of the project on show. */
const HeroShowcase = ({ title, children }) => {
    const [active, setActive] = useState(0);
    const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const item = heroShowcase[active];
    const ink = item.ink || '#ffffff';

    useEffect(() => {
        if (!auto) return undefined;
        const timer = setTimeout(() => setActive((i) => (i + 1) % heroShowcase.length), ROTATE_MS);
        return () => clearTimeout(timer);
    }, [auto, active]);

    return (
        <div className="ex-stage overflow-hidden rounded-2xl sm:rounded-3xl" style={{ backgroundColor: item.color, color: ink, '--stage': item.color, '--stage-ink': ink }}>
            <div className="mx-auto max-w-[82rem] px-5 pt-10 sm:px-10 sm:pt-14 lg:px-12">
                <div className="grid items-end gap-7 lg:grid-cols-12 lg:gap-12">
                    <h1 className="text-[clamp(2.6rem,6.6vw,6rem)] font-extrabold leading-[0.94] lg:col-span-8" style={{ color: 'inherit' }}>{title}</h1>
                    <div className="lg:col-span-4 lg:pb-2">
                        {children}
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link to="/enitexa.ai/contact" className="ex-btn ex-stage-btn">Start a project</Link>
                            <Link to="/enitexa.ai/work" className="ex-btn ex-stage-btn ex-stage-btn--line">See our work</Link>
                        </div>
                    </div>
                </div>

                <div className="relative mt-10 h-[14rem] sm:mt-12 sm:h-[22rem] lg:h-[27rem]" key={item.id}>
                    <div className="ex-screen mr-10 sm:mr-24 lg:mx-24">
                        <BrowserFrame src={item.desktop} alt={`${item.name} on desktop`} url={item.url} eager />
                    </div>
                    <div className="ex-screen ex-screen--late absolute right-0 top-10 w-[6.5rem] sm:top-16 sm:w-44 lg:top-14 lg:w-56">
                        <PhoneFrame src={item.mobile} alt={`${item.name} on a phone`} />
                    </div>
                </div>
            </div>

            <div className="relative" style={{ backgroundColor: '#111315', color: '#f3f4f5' }}>
                <div className="mx-auto flex max-w-[82rem] items-center gap-3 px-3 sm:px-10 lg:px-12">
                    <div className="flex min-w-0 flex-1 overflow-x-auto" role="group" aria-label="Choose a project to preview">
                        {heroShowcase.map((product, i) => {
                            const on = i === active;
                            return (
                                <button key={product.id} type="button" aria-pressed={on} onClick={() => { setAuto(false); setActive(i); }} className="relative min-h-14 shrink-0 px-4 text-left font-semibold lg:flex-1" style={{ color: on ? '#ffffff' : '#aab0b7' }}>
                                    {on ? <span key={`${product.id}-${auto}`} className={`absolute inset-x-0 top-0 h-[3px] ${auto ? 'ex-progress' : ''}`} style={{ animationDuration: `${ROTATE_MS}ms`, backgroundColor: '#ff6532' }} /> : null}
                                    {product.name}
                                </button>
                            );
                        })}
                    </div>
                    <button type="button" onClick={() => setAuto((a) => !a)} aria-label={auto ? 'Pause the slideshow' : 'Play the slideshow'} className="grid h-11 w-11 shrink-0 place-items-center">
                        {auto ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <Link to={item.to} aria-label={`View ${item.name}`} className="grid h-11 w-11 shrink-0 place-items-center"><ArrowUpRight className="h-5 w-5" /></Link>
                </div>
            </div>
        </div>
    );
};

export default HeroShowcase;
