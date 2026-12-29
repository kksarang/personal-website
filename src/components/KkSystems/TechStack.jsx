import React from 'react';
import { techStack } from '../../data/enitexaServices';

/** Every technology we work with, one ruled row per area. */
const TechStack = ({ className = '' }) => (
    <dl className={`border-t border-ex-line ${className}`}>
        {techStack.map(([area, items]) => (
            <div key={area} className="grid gap-x-10 gap-y-3 border-b border-ex-line py-6 md:grid-cols-[11rem_1fr]">
                <dt className="text-lg font-semibold text-ex-accent-text">{area}</dt>
                <dd>
                    <ul className="ex-display flex flex-wrap gap-x-7 gap-y-1.5 text-xl font-bold sm:text-2xl">
                        {items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </dd>
            </div>
        ))}
    </dl>
);

export default TechStack;
