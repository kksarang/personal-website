import React from 'react';
import { founders } from '../../data/enitexaShowcase';

const FounderList = ({ detailed = false }) => (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
        {founders.map((person) => (
            <article key={person.name}>
                <img src={person.image} alt={person.name} loading="lazy" className="aspect-[4/5] w-full rounded-xl bg-ex-surface-2 object-cover object-top" />
                <h3 className="mt-4 text-xl font-bold">{person.name}</h3>
                <p className="text-ex-muted">{person.role}</p>
                {detailed ? <p className="mt-3 leading-relaxed text-ex-muted">{person.bio}</p> : null}
                <p className="mt-3 flex gap-5">
                    {person.links.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="ex-link text-sm">{link.label}</a>
                    ))}
                </p>
            </article>
        ))}
    </div>
);

export default FounderList;
