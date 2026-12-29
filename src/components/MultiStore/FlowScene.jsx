import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { flow } from '../../data/multistore';
import { Phone, Web } from './Devices';

const INK = '#14202b';
const TINT = '#ffd8c2';

const Stack = ({ shots, small, at, label, ratio }) => (
    <div className={`relative ${ratio}`} style={{ background: '#fff9f5' }}>
        {shots.map((src, i) => (
            <picture key={src} className="absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none" style={{ opacity: i === at ? 1 : 0 }}>
                {small ? <source media="(max-width: 639px)" srcSet={small[i]} /> : null}
                <img src={src} alt={i === at ? `${label}: ${flow[i].title}` : ''} className="!h-full w-full object-cover object-top" />
            </picture>
        ))}
    </div>
);

/** One order going from the Team app on a phone to the Manager app on the web, and back. */
const FlowScene = () => {
    const [at, setAt] = useState(0);
    const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    useEffect(() => {
        if (!playing) return undefined;
        const id = setInterval(() => setAt((n) => (n + 1) % flow.length), 4200);
        return () => clearInterval(id);
    }, [playing]);
    const step = flow[at];

    return (
        <div className="overflow-hidden rounded-2xl p-3 sm:p-8 lg:p-10" style={{ background: TINT, color: INK }}>
            <div className="flex items-center gap-2 pb-5 sm:pb-7">
                <div role="group" aria-label="Steps" className="grid flex-1 grid-cols-4 gap-1 sm:flex sm:gap-2">
                    {flow.map((s, i) => (
                        <button key={s.title} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setPlaying(false); }} className="min-h-11 rounded-lg font-semibold max-sm:text-[0.9375rem] sm:px-5" style={i === at ? { background: INK, color: '#fff' } : { color: INK }}>{s.title}</button>
                    ))}
                </div>
                <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg" style={{ background: 'rgba(20,32,43,0.1)' }}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
            </div>
            <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-[23fr_69fr] sm:gap-[4%]">
                <Phone><Stack shots={flow.map((s) => s.team)} at={at} label="Team app on a phone" ratio="aspect-[582/1188]" /></Phone>
                <div className="sm:hidden"><Phone><Stack shots={flow.map((s) => s.adminShot)} at={at} label="Manager app on a phone" ratio="aspect-[582/1188]" /></Phone></div>
                <div className="max-sm:hidden"><Web><Stack shots={flow.map((s) => s.manager)} at={at} label="Manager app on the web" ratio="aspect-[1600/993]" /></Web></div>
                {[['Team app', step.shop, ArrowRight], ['Manager app', step.admin, ArrowLeft]].map(([name, text, icon]) => (
                    <div key={name} className="mt-1 sm:mt-0">
                        <p className="ex-display flex items-center gap-2 text-lg font-bold sm:text-xl">{name}{React.createElement(icon, { className: 'h-4 w-4', 'aria-hidden': true })}</p>
                        <p className="mt-1 min-h-[8.5rem] leading-snug sm:min-h-[6rem] lg:min-h-[4.5rem] lg:text-lg lg:leading-snug">{text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlowScene;
