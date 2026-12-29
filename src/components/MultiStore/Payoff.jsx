import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SectionHead } from '../KkSystems/kit';
import { Section } from './parts';

/** Why a page's features are worth paying for. items: [gain, how, what it replaces]. link: [to, label] */
const Payoff = ({ title, text, items, link, note }) => (
    <Section id="gains">
        <SectionHead title={title} text={text} action={link ? <Link to={link[0]} className="ex-link">{link[1]}</Link> : null} />
        <ul className={`mt-10 grid gap-4 md:grid-cols-2 ${items.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {items.map(([gain, how, before], i) => (
                <li key={gain} className={`flex flex-col rounded-[1.25rem] p-6 sm:p-7 ${i === 0 ? 'ms-dark' : 'ms-card'}`}>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-ex-accent text-ex-on-accent" aria-hidden="true"><Check className="h-5 w-5" strokeWidth={3} /></span>
                    <h3 className="mt-5 text-2xl font-bold leading-[1.15]">{gain}</h3>
                    <p className="mb-6 mt-2 text-lg leading-snug text-ex-muted">{how}</p>
                    <p className="mt-auto border-t border-ex-line pt-4 leading-snug text-ex-muted"><b className="font-semibold text-ex-ink">Instead of: </b>{before}</p>
                </li>
            ))}
        </ul>
        {note ? <p className="mt-5 max-w-3xl text-ex-muted">{note}</p> : null}
    </Section>
);

export default Payoff;
