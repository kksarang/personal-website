import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { flow } from '../../data/multistore';

const STATUS = ['46 items picked', 'Pending', 'In progress', 'Completed'];

const Phone = ({ name, side, at, className }) => (
    <figure className={className}>
        <figcaption className="mb-3 text-center text-lg font-bold">{name}</figcaption>
        <div className="relative aspect-[39/80] overflow-hidden rounded-[1.5rem] border-[5px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)] sm:rounded-[2.1rem] sm:border-[7px]" style={{ borderColor: '#05090d', background: '#fff9f5' }}>
            {flow.map((s, i) => <img key={s.title} src={s[side]} alt={i === at ? `${name}: ${s.title}` : ''} width="624" height="1280" className="absolute inset-0 !h-full w-full object-cover object-top transition-opacity duration-500 motion-reduce:transition-none" style={{ opacity: i === at ? 1 : 0 }} />)}
        </div>
    </figure>
);

/** Both apps following one order, moving on by itself until someone takes over. */
const HeroFlow = () => {
    const [at, setAt] = useState(0);
    const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    useEffect(() => {
        if (!playing) return undefined;
        const id = setInterval(() => setAt((n) => (n + 1) % flow.length), 3800);
        return () => clearInterval(id);
    }, [playing]);

    return (
        <div>
            <div className="mx-auto grid max-w-[36rem] grid-cols-2 gap-4 sm:gap-8">
                <Phone name="Shop app" side="shopShot" at={at} />
                <Phone name="Admin app" side="adminShot" at={at} className="mt-8 sm:mt-14" />
            </div>
            <div className="mx-auto mt-8 max-w-[36rem] rounded-xl border border-ex-line bg-ex-surface p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                    <p className="font-bold">Order 0097 <span className="ml-2 font-semibold text-ex-accent-text">{STATUS[at]}</span></p>
                    <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'} className="grid h-11 w-11 place-items-center rounded-lg bg-ex-surface-2">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Stages of the order">
                    {flow.map((s, i) => (
                        <button key={s.title} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setPlaying(false); }} className={`min-h-11 border-t-4 pt-2 text-left font-semibold max-sm:text-[0.9375rem] ${i <= at ? 'border-ex-accent text-ex-ink' : 'border-ex-line text-ex-muted'}`}>{s.title}</button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroFlow;
