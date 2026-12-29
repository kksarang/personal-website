import React from 'react';
import { Check, Minus } from 'lucide-react';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import PhoneRow from '../../components/MultiStore/PhoneRow';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { adminGroups, M, roleNames, roles } from '../../data/multistore';

const tabs = [...adminGroups.map(({ id, name }) => ({ id, label: name })), { id: 'access', label: 'Who sees what' }];

const Mark = ({ on }) => (on
    ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" />
    : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);

export default function AdminApp() {
    return (
        <>
            <PageTop title="The Admin app: the whole business in your hand" text="Orders from every shop, what to prepare, products, prices, sales and profit. On your phone, wherever you are.">
                <Btn to={`${M}/demo`} arrow>Open it in the demo</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn>
            </PageTop>
            <Container className="contents"><div className="sticky top-[4.5rem] z-30 mx-auto w-full max-w-[82rem] px-5 sm:px-8"><SectionTabs items={tabs} base={`${M}/admin-app`} label="Parts of the Admin app" className="" /></div></Container>
            {adminGroups.map((g, i) => (
                <Section key={g.id} id={g.id} tint={i % 2 === 1}>
                    <SectionHead title={g.name} text={g.text} />
                    <div className="mt-12"><PhoneRow app="Admin app" screens={g.screens} /></div>
                </Section>
            ))}
            <Section id="access">
                <SectionHead title="Everyone sees only their own work" text="The owner login and one login for each shop are in every plan. These detailed staff roles are an optional module." />
                <div className="mt-10 overflow-x-auto">
                    <table className="w-full min-w-[42rem] border-t-2 border-ex-ink text-left">
                        <thead><tr className="border-b border-ex-line"><th scope="col" className="py-4 pr-4 font-semibold">Can they…</th>{roleNames.map((r) => <th key={r} scope="col" className="px-2 py-4 text-center font-semibold">{r}</th>)}</tr></thead>
                        <tbody>{roles.map(([name, marks]) => <tr key={name} className="border-b border-ex-line"><th scope="row" className="py-3.5 pr-4 text-lg font-normal">{name}</th>{marks.map((on, i) => <td key={roleNames[i]}><Mark on={on} /></td>)}</tr>)}</tbody>
                    </table>
                </div>
            </Section>
        </>
    );
}
