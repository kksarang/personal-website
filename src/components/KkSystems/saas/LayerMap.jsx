import React, { useState } from 'react';
import { layers } from '../../../data/saasGuide';

/** Clickable architecture diagram. */
const LayerMap = () => {
    const [at, setAt] = useState(0);
    const layer = layers[at];
    return (
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <ol className="space-y-2">
                {layers.map((l, i) => (
                    <li key={l.id}>
                        <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`grid w-full gap-x-6 gap-y-2 rounded-xl border p-4 text-left sm:grid-cols-[12rem_1fr] sm:items-center sm:px-6 ${i === at ? 'border-ex-accent bg-ex-accent-dim' : 'border-ex-line bg-ex-surface hover:border-ex-ink'}`}>
                            <span className="ex-display text-xl font-bold">{l.name}</span>
                            <span className="flex flex-wrap gap-x-5 gap-y-1 text-ex-muted">{l.parts.map((p) => <span key={p}>{p}</span>)}</span>
                        </button>
                    </li>
                ))}
            </ol>
            <div aria-live="polite" className="self-start lg:sticky lg:top-28">
                <h3 className="text-3xl font-bold">{layer.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-ex-muted">{layer.text}</p>
                <dl className="mt-6 border-t border-ex-line">
                    <div className="border-b border-ex-line py-4"><dt className="text-ex-muted">In a restaurant, this is</dt><dd className="mt-1 text-lg font-semibold">{layer.like}</dd></div>
                    <div className="border-b border-ex-line py-4"><dt className="text-ex-muted">What we often use</dt><dd className="mt-1 text-lg font-semibold">{layer.tools}</dd></div>
                </dl>
            </div>
        </div>
    );
};

export default LayerMap;
