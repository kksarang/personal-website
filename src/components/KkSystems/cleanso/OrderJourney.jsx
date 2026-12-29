import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { journey, ORDER_ID } from '../../../data/cleanso';
import { CustomerPhone, RiderPhone, StoreConsole } from './Screens';

/** One order moving through all three Cleanso surfaces at once. */
const OrderJourney = () => {
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        if (!playing) return undefined;
        const id = setInterval(() => setStep((s) => (s + 1) % journey.length), 4000);
        return () => clearInterval(id);
    }, [playing]);

    /* Keep the active step visible in the phone-width strip without moving the page */
    const strip = useRef(null);
    useEffect(() => {
        const el = strip.current;
        const item = el?.children[step];
        if (item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - 12, behavior: 'smooth' });
    }, [step]);

    const current = journey[step];
    return (
        <div className="overflow-hidden rounded-2xl" style={{ backgroundColor: '#0c5a53' }}>
            <div className="flex items-center gap-2 p-4 sm:p-6">
                <ol ref={strip} className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
                    {journey.map((s, i) => (
                        <li key={s.title} className="shrink-0">
                            <button
                                type="button"
                                aria-current={i === step ? 'step' : undefined}
                                onClick={() => { setStep(i); setPlaying(false); }}
                                className="min-h-11 rounded-lg px-4 font-semibold transition-colors"
                                style={i === step ? { background: '#fff', color: '#0c3b37' } : { color: '#d5eeea' }}
                            >
                                {i + 1}. {s.title}
                            </button>
                        </li>
                    ))}
                </ol>
                <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause the walkthrough' : 'Play the walkthrough'} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg" style={{ color: '#fff', background: '#0a4943' }}>
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 px-4 pb-8 sm:px-6 xl:flex-nowrap">
                <StoreConsole step={step} className="w-full xl:order-2 xl:w-auto xl:min-w-0 xl:flex-1" />
                <CustomerPhone step={step} className="xl:order-1" />
                <RiderPhone step={step} className="xl:order-3" />
            </div>

            <dl className="grid gap-5 px-5 py-7 sm:grid-cols-3 sm:gap-8 sm:px-8" style={{ backgroundColor: '#0a4943', color: '#fff' }}>
                {[['Customer', current.customer], ['Store', current.store], ['Rider', current.rider]].map(([who, text]) => (
                    <div key={who}>
                        <dt className="font-semibold" style={{ color: '#9fdcd4' }}>{who}</dt>
                        <dd className="mt-1 text-lg leading-snug">{text}</dd>
                    </div>
                ))}
            </dl>
            <p className="sr-only">Illustrated screens following order {ORDER_ID} with sample data.</p>
        </div>
    );
};

export default OrderJourney;
