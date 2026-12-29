import React from 'react';
import { Check, Minus } from 'lucide-react';
import PriceBuilder from '../../components/KkSystems/cleanso/PriceBuilder';
import Gains from '../../components/MultiStore/Gains';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { SectionHead } from '../../components/KkSystems/kit';
import { alternatives, faqs, gains, planMatrix } from '../../data/cleanso';

const PLANS = ['CMS and POS', 'Rider app', 'Customer app', 'Full bundle'];
const Mark = ({ on }) => (on ? <Check className="mx-auto h-5 w-5 text-ex-accent-text" role="img" aria-label="Yes" /> : <Minus className="mx-auto h-4 w-4 text-ex-faint" role="img" aria-label="No" />);
const money = faqs.filter(([q]) => /one-time|only the counter|more than one branch|ready to use/.test(q));

export default function Pricing() {
    return (
        <>
            <PageTop title="From ₹5,000 a year, with no fee on orders" text="Take the counter alone, or connect the customer and the rider too. Updates and support for the year are included." />
            <Section><PriceBuilder /></Section>
            <Section>
                <SectionHead title="What you get for it" />
                <div className="mt-10"><Gains people={gains} /></div>
            </Section>
            <Section id="compare">
                <SectionHead title="What each part includes" />
                <div className="mt-10 overflow-x-auto"><table className="!table w-full min-w-[46rem] border-t-2 border-ex-ink text-left text-lg">
                    <thead><tr className="border-b border-ex-line text-ex-muted"><th scope="col" className="py-4 font-semibold">Feature</th>{PLANS.map((h) => <th key={h} scope="col" className="px-2 py-4 text-center font-semibold">{h}</th>)}</tr></thead>
                    {planMatrix.map(([group, rows]) => <tbody key={group}><tr><th scope="colgroup" colSpan={5} className="pb-3 pt-8 text-xl font-bold">{group}</th></tr>{rows.map(([label, ...cells]) => <tr key={label} className="border-t border-ex-line"><th scope="row" className="py-3 font-normal">{label}</th>{cells.map((on, k) => <td key={PLANS[k]} className="px-2 py-3"><Mark on={on} /></td>)}</tr>)}</tbody>)}
                </table></div>
            </Section>
            <Section>
                <SectionHead title="Beside the other ways" />
                <div className="mt-10 border-t-2 border-ex-ink">{alternatives.map(([name, other, ours]) => <div key={name} className="grid gap-x-10 gap-y-2 border-b border-ex-line py-6 md:grid-cols-[1fr_1.4fr_1.4fr]"><h3 className="text-xl font-bold">{name}</h3><p className="text-lg text-ex-muted">{other}</p><p className="text-lg font-semibold"><span className="text-ex-accent-text">Cleanso: </span>{ours}</p></div>)}</div>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About the price</h2><div className="lg:col-span-8"><Faqs items={money} /></div></div>
            </Section>
        </>
    );
}
