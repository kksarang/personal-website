import React from 'react';
import { PhoneFrame } from '../KkSystems/kit';

/** Phone screens with captions: a swipe row on small screens, four across on large ones. */
const PhoneRow = ({ app, screens }) => (
    <ul className="-mx-5 flex snap-x scroll-px-5 gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:px-0">
        {screens.map(([src, title, text]) => (
            <li key={title} className="w-[15rem] shrink-0 snap-start lg:w-auto">
                <PhoneFrame src={src} alt={`${app}: ${title}`} className="max-w-[17rem]" />
                <h4 className="mt-5 text-xl font-bold">{title}</h4>
                <p className="mt-1 text-ex-muted">{text}</p>
            </li>
        ))}
    </ul>
);

export default PhoneRow;
