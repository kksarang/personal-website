import React, { useState } from 'react';
import TimeSaved from '../../components/MultiStore/TimeSaved';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';
import { ownerDay, signals, simple, stages } from '../../data/multistoreGrowth';

export default function Growth() {
    const [at, setAt] = useState(0);
    const stage = stages[at];
    return (
        <>
            <PageTop title="Grow the business. Keep the work simple." text="More branches usually mean more calls, more paper and more guessing. Here is how to add the first without the rest.">
                <Btn to={`${M}/activities`} arrow>Plan yours</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn>
            </PageTop>
            <Section>
                <SectionHead title="Where are you now?" text="Pick your stage. Start with that, and switch on the next part when you reach it." />
                <ol className="mt-10 grid grid-cols-4 items-end gap-2 sm:gap-4">
                    {stages.map((s, i) => <li key={s.name}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="block w-full text-left"><span className={`block rounded-t-xl transition-colors ${i <= at ? 'bg-ex-accent' : 'bg-ex-surface-2'}`} style={{ height: `${3 + i * 2.6}rem` }} aria-hidden="true" /><span className={`block pt-3 font-bold leading-tight sm:text-xl ${i === at ? 'text-ex-accent-text' : ''}`}>{s.name}</span><span className="block text-ex-muted max-sm:text-sm">{s.size}</span></button></li>)}
                </ol>
                <div className="mt-8 grid gap-8 rounded-2xl bg-ex-bg p-6 sm:p-10 md:grid-cols-2" aria-live="polite">
                    <div><p className="text-lg text-ex-muted">{stage.feel}</p><h3 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">{stage.next}</h3></div>
                    <div><p className="text-lg text-ex-muted">Switch on</p><CheckList items={stage.on} className="mt-3 text-xl font-semibold" /></div>
                </div>
            </Section>
            <Section>
                <SectionHead title="How much time goes into calls and paper?" text="Put in your own numbers." />
                <div className="mt-10"><TimeSaved /></div>
            </Section>
            <Section>
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-4"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">An owner’s day</h2><p className="mt-4 text-lg text-ex-muted">An example of a normal day. You look a few times, and the team keeps working.</p></div>
                    <ol className="border-t-2 border-ex-ink lg:col-span-8">{ownerDay.map(([time, text, effort]) => <li key={time} className="grid gap-x-6 border-b border-ex-line py-5 sm:grid-cols-[7rem_1fr_7rem] sm:items-baseline"><span className="ex-display text-xl font-bold text-ex-accent-text">{time}</span><span className="text-xl">{text}</span><span className="text-ex-muted sm:text-right">{effort}</span></li>)}</ol>
                </div>
            </Section>
            <Section>
                <SectionHead title="Numbers that tell you what to do" />
                <table className="mt-10 w-full border-t-2 border-ex-ink text-left text-lg sm:text-xl">
                    <thead><tr className="border-b border-ex-line"><th scope="col" className="w-1/2 py-4 pr-5 font-semibold text-ex-muted">When you see this</th><th scope="col" className="py-4 font-semibold text-ex-accent-text">Try this</th></tr></thead>
                    <tbody>{signals.map(([see, act]) => <tr key={see} className="border-b border-ex-line align-top"><td className="py-5 pr-5">{see}</td><td className="py-5 font-semibold">{act}</td></tr>)}</tbody>
                </table>
            </Section>
            <Section>
                <SectionHead title="Simple on purpose" />
                <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{simple.map(([name, text]) => <div key={name} className="border-t-2 border-ex-ink pt-4"><dt className="text-2xl font-bold">{name}</dt><dd className="mt-2 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
        </>
    );
}
