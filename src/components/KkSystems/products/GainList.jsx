import React from 'react';

/** One line for each person who gains. people: [who, gain] */
const GainList = ({ title, people }) => (
    <div className="mt-4 rounded-[1.75rem] border border-ex-line bg-ex-surface p-6 sm:p-10">
        <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.05]">{title}</h3>
        <dl className="mt-7 grid gap-x-12 border-t-2 border-ex-ink md:grid-cols-2 lg:grid-cols-3">{people.map(([who, gain]) => <div key={who} className="border-b border-ex-line py-5"><dt className="text-ex-muted">{who}</dt><dd className="mt-1 text-xl font-bold leading-snug">{gain}</dd></div>)}</dl>
    </div>
);

export default GainList;
