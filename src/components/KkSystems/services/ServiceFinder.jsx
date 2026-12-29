import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { serviceGoals } from '../../../data/enitexaServices';
import { Btn } from '../kit';

/** Pick a situation, get a short route through the services. */
const ServiceFinder = () => {
    const [at, setAt] = useState(0);
    const goal = serviceGoals[at];
    return (
        <div className="grid gap-10 rounded-2xl bg-ex-surface p-5 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div>
                <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Not sure what to ask for?</h2>
                <p className="mt-3 text-lg text-ex-muted">Pick what sounds like you.</p>
                <div className="mt-6 grid gap-2">
                    {serviceGoals.map((g, i) => (
                        <button key={g.label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-12 rounded-lg border px-4 py-2.5 text-left text-lg font-semibold ${i === at ? 'border-ex-ink bg-ex-ink text-ex-bg' : 'border-ex-line hover:border-ex-ink'}`}>{g.label}</button>
                    ))}
                </div>
            </div>
            <div aria-live="polite" className="flex flex-col">
                <p className="text-lg text-ex-muted">We would suggest</p>
                <ol className="mt-3 border-t-2 border-ex-ink">
                    {goal.steps.map(([name, why, to], i) => (
                        <li key={name} className="grid grid-cols-[2.5rem_1fr] border-b border-ex-line py-5">
                            <span className="ex-display text-2xl font-bold text-ex-accent-text">{i + 1}</span>
                            <div>
                                <Link to={to} className="text-xl font-bold hover:text-ex-accent-text">{name}</Link>
                                <p className="mt-1 text-lg text-ex-muted">{why}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <div className="mt-8"><Btn to={`/enitexa.ai/contact?type=${encodeURIComponent(goal.type)}&brief=${encodeURIComponent(goal.brief)}`} arrow>Ask about this</Btn></div>
            </div>
        </div>
    );
};

export default ServiceFinder;
