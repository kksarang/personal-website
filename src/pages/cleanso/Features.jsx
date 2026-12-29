import React from 'react';
import { Check, Minus } from 'lucide-react';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { C, connections, featureGains, featureGroups, featureTotal, messages, roles } from '../../data/cleanso';

const TABS = [...featureGroups.map(([id, label]) => ({ id, label })), { id: 'messages', label: 'Messages' }, { id: 'roles', label: 'Staff roles' }, { id: 'connections', label: 'Connections' }];
const Mark = ({ on }) => (on ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" /> : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);

export default function Features() {
    return (
        <>
            <PageTop title={`${featureTotal} features, sorted by who uses them`} text="For the counter, the wash floor, the road and the owner. All of them work on the same order.">
                <Btn to={`${C}/apps`} arrow>See the screens</Btn>
            </PageTop>
            <SectionTabs items={TABS} base={`${C}/features`} label="Features" className="" />
            {featureGroups.map(([id, name, list]) => (
                <Section key={id} id={id}>
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{name}</h2>
                    <p className="mt-3 text-xl font-semibold text-ex-accent-text">{featureGains[id]}</p>
                    <ul className={`mt-10 grid gap-4 md:grid-cols-2 ${list.length === 3 ? 'lg:grid-cols-3' : ''}`}>{list.map(([title, text, points]) => <li key={title} className="ms-card p-6 sm:p-8"><h3 className="text-2xl font-bold">{title}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p><CheckList items={points} className="mt-5 text-lg" /></li>)}</ul>
                </Section>
            ))}
            <Section id="messages">
                <SectionHead title="Everyone hears what they need to" text="One change of status updates three people, each in their own words." />
                <div className="mt-10 overflow-x-auto"><table className="!table w-full min-w-[46rem] border-t-2 border-ex-ink text-left text-lg">
                    <thead><tr className="border-b border-ex-line text-ex-muted">{['Stage', 'Customer', 'Store', 'Rider'].map((h) => <th key={h} scope="col" className="py-4 pr-6 font-semibold">{h}</th>)}</tr></thead>
                    <tbody>{messages.map(([stage, ...rest]) => <tr key={stage} className="border-b border-ex-line align-top"><th scope="row" className="py-4 pr-6 font-bold">{stage}</th>{rest.map((t, i) => <td key={i} className="py-4 pr-6">{t}</td>)}</tr>)}</tbody>
                </table></div>
            </Section>
            <Section id="roles">
                <SectionHead title="Staff see only their own work" text="A usual starting setup. You can change what each role may do." />
                <div className="mt-10 overflow-x-auto"><table className="!table w-full min-w-[42rem] border-t-2 border-ex-ink text-left text-lg">
                    <thead><tr className="border-b border-ex-line text-ex-muted"><th scope="col" className="py-4 font-semibold">Can they</th>{roles.names.map((n) => <th key={n} scope="col" className="px-2 py-4 text-center font-semibold">{n}</th>)}</tr></thead>
                    <tbody>{roles.rows.map(([label, cells]) => <tr key={label} className="border-b border-ex-line"><th scope="row" className="py-3.5 font-semibold">{label}</th>{cells.map((on, i) => <td key={roles.names[i]} className="px-2 py-3.5"><Mark on={on} /></td>)}</tr>)}</tbody>
                </table></div>
            </Section>
            <Section id="connections">
                <SectionHead title="Connects to what you already use" text="We set up the ones you need, with accounts in your name. Message and gateway charges go to the provider." />
                <dl className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-14">{connections.map(([name, text]) => <div key={name} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{name}</dt><dd className="mt-1 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
        </>
    );
}
