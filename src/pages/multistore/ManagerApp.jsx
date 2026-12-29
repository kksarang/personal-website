import React from 'react';
import { Check, Minus } from 'lucide-react';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import { Web } from '../../components/MultiStore/Devices';
import PhoneRow from '../../components/MultiStore/PhoneRow';
import Payoff from '../../components/MultiStore/Payoff';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/multistoreSaas';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import TotalsDemo from '../../components/MultiStore/TotalsDemo';
import { adminGroups, M, roleNames, roles } from '../../data/multistore';

const tabs = [{ id: 'gains', label: 'What you gain' }, ...adminGroups.map(({ id, name }) => ({ id, label: name })), { id: 'access', label: 'Who sees what' }];

const Mark = ({ on }) => (on
    ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" />
    : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);

export default function ManagerApp() {
    return (
        <>
            <PageTop title="The Manager app, for running it all" text="Every branch, request, price and sale in one place. On your phone when you are out, on the web when you are at a desk." picture={<Web src="/assets/multistore/web-dashboard.webp" alt="Manager app on the web: today’s sales, orders, trend and best sellers" />}>
                <Btn to={`${M}/demo`} arrow>Open it in the demo</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn>
            </PageTop>
            <SectionTabs items={tabs} base={`${M}/manager-app`} label="Parts of the Manager app" className="" />
            <Payoff title="What the Manager app gives you" items={payoff.manager} link={[`${M}/pricing`, 'See what it costs']} />
            {adminGroups.map((g) => (
                <Section key={g.id} id={g.id}>
                    <SectionHead title={g.name} text={g.text} />
                    <div className="mt-12"><PhoneRow app="Manager app" screens={g.screens} /></div>
                </Section>
            ))}
            <Section>
                <SectionHead title="No more adding up orders by hand" text="Change what each branch orders. The app does this for every product, every day." />
                <div className="mt-12"><TotalsDemo /></div>
            </Section>
            <Section id="access">
                <SectionHead title="Everyone sees only their own work" text="The owner login and one login for each shop are in every plan. These staff roles are included too, and switched on if you need them." />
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
