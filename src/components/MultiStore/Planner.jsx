import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';
import { M } from '../../data/multistore';
import { activities, activityGroups, businessTypes, sectors } from '../../data/multistoreActivities';
import { Btn } from '../KkSystems/kit';

/** Pick a business, switch activities on or off, and take the list to the order form. */
const Planner = () => {
    const [params] = useSearchParams();
    const [type, setType] = useState(() => businessTypes.find((b) => b.id === params.get('for')) || businessTypes[0]);
    const [picked, setPicked] = useState(type.picks);
    const choose = (b) => { setType(b); setPicked(b.picks); };
    const toggle = (id) => setPicked((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));
    const chosen = activities.filter((a) => picked.includes(a.id));
    const build = chosen.filter((a) => a.status === 'order');

    return (
        <div>
            <div role="group" aria-label="Sector" className="-mx-5 flex gap-x-6 overflow-x-auto border-b border-ex-line px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                {sectors.map((g) => <button key={g.name} type="button" aria-pressed={g.name === type.sector} onClick={() => choose(g.list[0])} className="min-h-12 shrink-0 border-b-2 border-transparent text-lg font-semibold text-ex-muted hover:text-ex-ink aria-pressed:border-ex-accent aria-pressed:text-ex-ink">{g.name}</button>)}
            </div>
            <div role="group" aria-label="Kind of business" className="mt-4 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                {sectors.find((g) => g.name === type.sector).list.map((b) => <button key={b.id} type="button" aria-pressed={b.id === type.id} onClick={() => choose(b)} className={`min-h-12 shrink-0 rounded-lg px-4 font-semibold ${b.id === type.id ? 'bg-ex-ink text-ex-bg' : 'bg-ex-surface-2 text-ex-ink'}`}>{b.name}</button>)}
            </div>
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem] lg:gap-8">
                <div className="grid gap-x-8 gap-y-8 rounded-2xl bg-ex-bg p-5 sm:p-8 md:grid-cols-2">
                    {activityGroups.map((g) => (
                        <fieldset key={g.name} className="min-w-0">
                            <legend className="text-xl font-bold">{g.name}</legend>
                            <div className="mt-3 grid gap-2">
                                {g.items.map((a) => {
                                    const on = picked.includes(a.id);
                                    return (
                                        <button key={a.id} type="button" aria-pressed={on} onClick={() => toggle(a.id)} className={`flex min-h-12 items-center gap-3 rounded-lg border px-3 text-left ${on ? 'border-ex-accent font-semibold' : 'border-ex-line text-ex-muted hover:text-ex-ink'}`}>
                                            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${on ? 'bg-ex-accent text-ex-on-accent' : 'bg-ex-surface-2'}`}>{on ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}</span>
                                            <span className="flex-1">{a.name}</span>
                                            {a.status === 'order' ? <span className="text-sm font-normal text-ex-faint">We build it</span> : null}
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    ))}
                </div>
                <aside className="ms-dark rounded-2xl border border-ex-line p-6 sm:p-8 lg:sticky lg:top-24" aria-live="polite">
                    <h3 className="text-2xl font-bold">How it works for you</h3>
                    <div className="mt-5 space-y-3">
                        <div className="mr-8 rounded-xl rounded-bl-none bg-ex-surface-2 p-4"><p className="flex items-center gap-2 text-ex-muted">{type.team}<ArrowRight className="h-4 w-4" aria-hidden="true" /></p><p className="mt-1 text-lg font-semibold">{type.says[0]}</p></div>
                        <div className="ml-8 rounded-xl rounded-br-none p-4" style={{ background: '#ff6a2b', color: '#1a0800' }}><p className="flex items-center gap-2"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{type.manager}</p><p className="mt-1 text-lg font-semibold">{type.says[1]}</p></div>
                    </div>
                    <dl className="mt-6 border-t border-ex-line text-lg">
                        <div className="flex justify-between border-b border-ex-line py-3"><dt>Ready now</dt><dd className="font-bold tabular-nums">{chosen.length - build.length}</dd></div>
                        <div className="flex justify-between border-b border-ex-line py-3"><dt>Built for you</dt><dd className="font-bold tabular-nums">{build.length}</dd></div>
                    </dl>
                    <p className="mt-4 text-ex-muted">{build.length ? 'One POS counter is included. For the other parts we build, you get a fixed price and a date before you pay.' : 'Everything here is ready and included in every plan.'}</p>
                    <Btn to={`${M}/order?for=${type.id}&with=${chosen.map((a) => a.id).join(',')}`} arrow className="mt-6 w-full">Send this plan</Btn>
                </aside>
            </div>
        </div>
    );
};

export default Planner;
