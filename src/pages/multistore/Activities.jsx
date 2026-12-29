import React from 'react';
import Planner from '../../components/MultiStore/Planner';
import Payoff from '../../components/MultiStore/Payoff';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/multistoreSaas';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { featureStatus, M } from '../../data/multistore';
import { activityGroups } from '../../data/multistoreActivities';

export default function Activities() {
    return (
        <>
            <PageTop title="Choose what your business runs on it" text="Start with the activities you need today. Switch on more when you grow. Your team and your managers always work on the same information.">
                <Btn to={`${M}/demo`} arrow>Try the live demo</Btn><Btn to={`${M}/features`} variant="ghost">Every feature</Btn>
            </PageTop>
            <Section id="plan">
                <SectionHead title="Plan your own platform" text="Pick the nearest business. We suggest a start, and you change it." />
                <div className="mt-10"><Planner /></div>
            </Section>
            <Payoff title="Why run it all in one place" items={payoff.activities} link={[`${M}/pricing`, 'See what it costs']} />
            <Section>
                <SectionHead title="What each side does" text="Every activity has two ends. One person does the work, another keeps it moving." />
                {activityGroups.map((g) => (
                    <section key={g.name} className="mt-14">
                        <h3 className="text-3xl font-bold">{g.name}</h3>
                        <table className="mt-5 block w-full border-t-2 border-ex-ink text-left text-lg md:table md:table-fixed">
                            <thead className="hidden md:table-header-group"><tr className="border-b border-ex-line text-ex-muted">{['Activity', 'In the Team app', 'In the Manager app', 'Today'].map((h, i) => <th key={h} scope="col" className={`py-3 pr-6 font-medium ${i === 3 ? 'w-[10rem]' : ''}`}>{h}</th>)}</tr></thead>
                            <tbody className="block md:table-row-group">{g.items.map((a) => <tr key={a.id} className="block border-b border-ex-line py-4 align-top md:table-row md:py-0"><th scope="row" className="block text-xl font-bold md:table-cell md:py-4 md:pr-6">{a.name}</th><td className="block md:table-cell md:py-4 md:pr-6"><span className="text-ex-muted md:hidden">Team: </span>{a.team}</td><td className="block md:table-cell md:py-4 md:pr-6"><span className="text-ex-muted md:hidden">Manager: </span>{a.manager}</td><td className={`block md:table-cell md:py-4 ${a.status === 'order' ? 'text-ex-muted' : 'font-semibold text-ex-accent-text'}`}>{featureStatus[a.status]}</td></tr>)}</tbody>
                        </table>
                    </section>
                ))}
            </Section>
        </>
    );
}
