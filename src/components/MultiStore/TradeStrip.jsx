import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { M } from '../../data/multistore';
import { businessTypes } from '../../data/multistoreActivities';

const list = businessTypes.filter((b) => b.name !== 'Something else');

/** Business names moving past. The second copy only fills the gap, so it is hidden from keyboards and readers. */
const TradeStrip = () => {
    const [stopped, setStopped] = useState(false);
    return (
        <div className="flex items-center gap-3 py-8">
            <div className="ms-strip min-w-0 flex-1" data-stopped={stopped || undefined}>
                <div className="ms-strip__row">
                    {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy ? true : undefined} className="flex shrink-0">{list.map((b) => <li key={b.id}><Link tabIndex={copy ? -1 : undefined} to={`${M}/activities?for=${b.id}#plan`} className="ex-display flex min-h-11 items-center whitespace-nowrap px-6 text-xl font-bold hover:text-ex-accent-text">{b.name}</Link></li>)}</ul>)}
                </div>
            </div>
            <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? 'Move the list' : 'Stop the list'} className="mr-5 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ex-line hover:border-ex-ink motion-reduce:hidden">{stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
        </div>
    );
};

export default TradeStrip;
