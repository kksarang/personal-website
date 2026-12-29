import React from 'react';
import { CheckList } from '../KkSystems/kit';

/** What each person in the business gains. people: [who, gain, points]. The first card is the owner's. */
const Gains = ({ people }) => (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {people.map(([who, gain, points], i) => (
            <li key={who} className={`flex flex-col rounded-[1.25rem] p-6 sm:p-8 ${i === 0 ? 'ms-dark' : i === people.length - 1 ? 'ms-light' : 'ms-card'}`}>
                <p className="text-lg text-ex-muted">{who}</p>
                <h3 className="mt-1 text-[1.75rem] font-bold leading-[1.1]">{gain}</h3>
                <CheckList items={points} className="mt-auto pt-7 text-lg" />
            </li>
        ))}
    </ul>
);

export default Gains;
