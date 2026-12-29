import React from 'react';
import { Link } from 'react-router-dom';
import { M } from '../../data/multistore';
import { sectors } from '../../data/multistoreActivities';

const list = sectors.map((s) => ({ ...s, list: s.list.filter((b) => b.id !== 'other') })).filter((s) => s.list.length);

/** Every business with a sample counter. A name opens the POS page with that counter ready. */
const PosTrades = () => (
    <div className="gap-x-10 sm:columns-2 lg:columns-4">
        {list.map((s) => (
            <section key={s.name} className="mb-9 break-inside-avoid">
                <h3 className="border-b-2 border-ex-ink pb-3 text-2xl font-bold">{s.name}</h3>
                <ul>{s.list.map((b) => <li key={b.id} className="border-b border-ex-line"><Link to={`${M}/pos?for=${b.id}#try`} className="flex min-h-12 items-center py-2 text-lg leading-snug hover:text-ex-accent-text">{b.name}</Link></li>)}</ul>
            </section>
        ))}
    </div>
);

export default PosTrades;
