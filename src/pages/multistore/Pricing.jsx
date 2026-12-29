import React from 'react';
import { Link } from 'react-router-dom';
import PriceTable from '../../components/MultiStore/PriceTable';
import Payoff from '../../components/MultiStore/Payoff';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/multistoreSaas';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { cmsFeatures, faqGroups, M } from '../../data/multistore';
import { billings, inEveryPlan, waysToPay } from '../../data/multistorePricing';

const STEPS = [['Send the order form', 'Tell us the plan, your business and how to reach you. Nothing is paid yet.'], ['Get the plan in writing', 'We confirm features, price and dates, and answer your questions.'], ['Pay the invoice', 'The invoice has the payment details. Setup starts when it is paid.']];

export default function Pricing() {
    return (
        <>
            <PageTop title="Everything included, from ₹999 a month" text="The same features in every plan. The price depends on the number of branches, not on how many orders you take." />
            <Section><PriceTable calculator /><p className="mt-8 max-w-3xl text-lg text-ex-muted"><b className="text-ex-ink">No extra charge for modules.</b> Everything that is ready is in every plan, and so is one POS counter. The installed POS is still being built, so we agree its date with you before you pay. <Link to={`${M}/pos`} className="ex-link">See the POS</Link></p></Section>
            <Payoff title="What you get for your money" items={payoff.price} link={[`${M}/saas`, 'Why SaaS']} />
            <Section>
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="min-w-0 lg:col-span-8">
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Which way to pay suits you?</h2>
                        <div className="mt-10 overflow-x-auto">
                            <table className="w-full min-w-[44rem] border-t-2 border-ex-ink text-left">
                                <thead><tr className="border-b border-ex-line"><th scope="col" className="py-4 pr-5"><span className="sr-only">Point</span></th>{billings.map((b) => <th key={b.id} scope="col" className="ex-display w-[27%] py-4 pr-5 text-xl font-bold">{b.label}</th>)}</tr></thead>
                                <tbody>{waysToPay.map(([point, ...cells]) => <tr key={point} className="border-b border-ex-line align-top"><th scope="row" className="py-4 pr-5 font-semibold">{point}</th>{cells.map((c, i) => <td key={billings[i].id} className="py-4 pr-5 text-ex-muted">{c}</td>)}</tr>)}</tbody>
                            </table>
                        </div>
                    </div>
                    <div className="self-start rounded-2xl bg-ex-surface p-6 sm:p-8 lg:col-span-4"><h2 className="text-3xl leading-tight">In every plan</h2><CheckList items={inEveryPlan} className="mt-6 text-lg" /></div>
                </div>
            </Section>
            <Section id="website">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Add a website and CMS if you want one</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ex-muted">The apps run the business inside. A website shows it to customers. With the CMS you edit that website yourself. It is optional and built to order.</p>
                        <Btn to={`${M}/order?plan=starter&pay=year&cms=1`} variant="ghost" arrow className="mt-7">Order with a website</Btn>
                    </div>
                    <dl className="border-t-2 border-ex-ink lg:col-span-7">{cmsFeatures.map(([name, text]) => <div key={name} className="grid gap-x-6 border-b border-ex-line py-4 sm:grid-cols-[12rem_1fr]"><dt className="text-lg font-bold">{name}</dt><dd className="text-lg text-ex-muted">{text}</dd></div>)}</dl>
                </div>
            </Section>
            <Section>
                <SectionHead title="How payment works" />
                <ol className="mt-12 grid gap-8 md:grid-cols-3">{STEPS.map(([name, text], i) => <li key={name} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{i + 1}. {name}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p></li>)}</ol>
                <Btn to={`${M}/order`} arrow className="mt-10">Open the order form</Btn>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About payment</h2><div className="lg:col-span-8"><Faqs items={faqGroups[2].items} /></div></div>
            </Section>
        </>
    );
}
