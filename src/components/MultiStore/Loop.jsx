import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/** One closed figure of eight. Left ring: the customer. Right ring: the business. */
const PATH = 'M500 210C590 90 690 50 770 50A160 160 0 0 1 770 370C690 370 590 330 500 210C410 90 310 50 230 50A160 160 0 0 0 230 370C310 370 410 330 500 210Z';
const STOPS = [
    { x: 230, y: 370, name: 'Order', text: 'A customer orders from the app, or at the counter.' },
    { x: 770, y: 50, name: 'Accept', text: 'It rings on the POS on a tablet, the web or Windows. One tap accepts it.' },
    { x: 930, y: 210, name: 'Prepare', text: 'The team sees what to make or pack, in the right order.' },
    { x: 770, y: 370, name: 'Pick up', text: 'The delivery partner gets the address and the amount to collect.' },
    { x: 230, y: 50, name: 'Deliver', text: 'The customer follows the ride and gives a code at the door.' },
    { x: 70, y: 210, name: 'Order again', text: 'The sale is in your reports, and the customer orders again.' },
];
const LAP = 15000;
const TAIL = 150;

const Loop = () => {
    const box = useRef(null);
    const line = useRef(null);
    const tail = useRef(null);
    const token = useRef(null);
    const done = useRef(0); // part of the lap already travelled
    const marks = useRef([]);
    const [at, setAt] = useState(0);
    const [play, setPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [seen, setSeen] = useState(false);

    const place = (part) => {
        const size = line.current.getTotalLength();
        const p = line.current.getPointAtLength(part * size);
        token.current.setAttribute('transform', `translate(${p.x} ${p.y})`);
        tail.current.setAttribute('stroke-dasharray', `${TAIL} ${size - TAIL}`);
        tail.current.setAttribute('stroke-dashoffset', String(TAIL - part * size));
    };

    useEffect(() => {
        const size = line.current.getTotalLength();
        marks.current = STOPS.map((s) => {
            let best = [Infinity, 0];
            for (let i = 0; i < 400; i += 1) { const p = line.current.getPointAtLength((i / 400) * size); const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2; if (d < best[0]) best = [d, i / 400]; }
            return best[1];
        });
        [done.current] = marks.current;
        place(done.current);
        const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
        watch.observe(box.current);
        return () => watch.disconnect();
    }, []);

    useEffect(() => {
        if (!play || !seen) return undefined;
        let last = performance.now();
        let id = requestAnimationFrame(function step(now) {
            done.current = (done.current + Math.min(now - last, 100) / LAP) % 1;
            last = now;
            place(done.current);
            // The latest stop the token has passed.
            const passed = marks.current.map((m, i) => [(done.current - m + 1) % 1, i]).sort((a, b) => a[0] - b[0])[0][1];
            setAt(passed);
            id = requestAnimationFrame(step);
        });
        return () => cancelAnimationFrame(id);
    }, [play, seen]);

    const go = (i) => { setPlay(false); setAt(i); done.current = marks.current[i]; place(done.current); };

    return (
        <div ref={box}>
            <svg viewBox="0 0 1000 420" className="mx-auto mt-10 block w-full max-w-5xl overflow-visible" aria-hidden="true">
                <path ref={line} d={PATH} fill="none" stroke="var(--ex-surface-2)" strokeWidth="44" />
                <path d={PATH} fill="none" stroke="var(--ex-line)" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />
                <path ref={tail} d={PATH} fill="none" stroke="var(--ex-accent)" strokeWidth="10" />
                {STOPS.map((s, i) => <circle key={s.name} cx={s.x} cy={s.y} r={i === at ? 15 : 10} fill={i === at ? 'var(--ex-accent-text)' : 'var(--ex-bg)'} stroke="var(--ex-accent-text)" strokeWidth="3" />)}
                <g className="ex-display" fill="var(--ex-ink)" fontWeight="700" fontSize="44" textAnchor="middle"><text x="238" y="200">Your</text><text x="238" y="248">customer</text><text x="762" y="200">Your</text><text x="762" y="248">business</text></g>
                <g ref={token}><circle r="25" fill="var(--ex-accent)" stroke="#fff" strokeWidth="4" /><path d="M-9 -4H9L7.500 10H-7.500ZM-5 -4a5 5 0 0 1 10 0" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinejoin="round" /></g>
            </svg>
            <div className="mt-10 flex items-center gap-4">
                <button type="button" onClick={() => setPlay(!play)} aria-label={play ? 'Pause the loop' : 'Play the loop'} className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ex-line hover:border-ex-ink">{play ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
                <p className="min-h-[3.5rem] text-lg leading-snug sm:min-h-0 sm:text-xl"><b>{STOPS[at].name}.</b> <span className="text-ex-muted">{STOPS[at].text}</span></p>
            </div>
            <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {STOPS.map((s, i) => <li key={s.name}><button type="button" aria-pressed={i === at} onClick={() => go(i)} className={`min-h-12 w-full rounded-full border px-4 font-semibold ${i === at ? 'border-ex-ink bg-ex-ink text-ex-bg' : 'border-ex-line hover:border-ex-ink'}`}>{s.name}</button></li>)}
            </ol>
        </div>
    );
};

export default Loop;
