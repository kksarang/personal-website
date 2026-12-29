import React from 'react';
import LinenCount from '../../components/KkSystems/cleanso/LinenCount';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { C, laundries, laundryGains } from '../../data/cleanso';

export default function Laundries() {
    return (
        <>
            <PageTop title="One shop, ten branches or a hotel’s linen" text="Laundries work in different ways. Find yours, see how the day runs and which parts to start with.">
                <Btn to={`${C}/pricing`} arrow>Work out your price</Btn>
            </PageTop>
            <Section>
                <ul className="grid gap-4 md:grid-cols-2">{laundries.map(([id, name, text, day, start]) => (
                    <li key={id} id={id} className="ms-card flex scroll-mt-28 flex-col p-6 target:!border-ex-accent sm:p-9">
                        <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">{name}</h2><p className="mt-2 text-lg text-ex-muted">{text}</p>
                        <p className="mt-4 border-l-4 border-ex-accent pl-4 text-lg font-semibold leading-snug">{laundryGains[id]}</p>
                        <ol className="mb-6 mt-5">{day.map((d, i) => <li key={d} className="flex gap-4 border-t border-ex-line py-3 text-lg"><b className="text-ex-accent-text">{i + 1}</b>{d}</li>)}</ol>
                        <p className="mt-auto text-lg"><span className="text-ex-muted">Start with: </span><b>{start}</b></p>
                    </li>
                ))}</ul>
            </Section>
            <Section id="linen">
                <SectionHead title="Hotel linen, counted both ways" text="Count what comes back from the wash. Anything short shows before the van leaves." />
                <div className="mt-10"><LinenCount /></div>
                <p className="mt-4 text-ex-muted">Sample hotel and rates.</p>
            </Section>
        </>
    );
}
