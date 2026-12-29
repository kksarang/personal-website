import React from 'react';
import BillingDemo from '../../components/MultiStore/billing/BillingDemo';
import PhoneRow from '../../components/MultiStore/PhoneRow';
import Payoff from '../../components/MultiStore/Payoff';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/multistoreSaas';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';

const shot = (name) => `/assets/multistore/${name}.webp`;
const SCREENS = [
    [shot('admin-invoice'), 'Invoice', 'Made from the order. Share it as a PDF, print it or download it.'],
    [shot('admin-payments'), 'Payments', 'Cash and UPI for the day, what is owed, and refunds.'],
    [shot('admin-reports'), 'Reports', 'Sales, shops, products and cancelled orders for the dates you choose.'],
    [shot('admin-report'), 'Sales report', 'Day by day, with a chart. Save it as a PDF or open it in Excel.'],
];
const REPORTS = [
    ['Sales by day', 'Is this week better than last week?', true],
    ['Sales by branch', 'Which branch needs help?', true],
    ['Sales by product', 'What should I order more of?', true],
    ['Cancelled orders', 'Why are we losing orders?', true],
    ['Payments received', 'Does the cash match?', 'ask'],
    ['Profit by product', 'What earns, and what only sells?', true],
    ['Dues by customer', 'Who do I call today?', false],
    ['Expenses', 'What is left after costs?', false],
    ['GST by rate', 'What does my accountant need?', false],
    ['Counter and staff', 'Who billed how much?', false],
];
const FAQS = [
    ['Can I use my own bill format?', 'Yes. Your logo, name, address and the text at the end of the bill are yours. For a POS we also match the paper width of your printer.'],
    ['Is the bill a GST invoice?', 'Not in the apps that are ready today. They make a plain invoice. GST on bills is built to order, with rates and rules confirmed by your accountant before it is switched on.'],
    ['Can a customer pay part of a bill?', 'Yes. Part payments against an order can be switched on. The list of dues by customer is built to order.'],
    ['Can my accountant use the reports?', 'Reports open in Excel or as a PDF. Tell us which columns your accountant needs, and we check them before you start.'],
    ['Does it file my tax returns?', 'No. It prepares the numbers. Filing stays with you or your accountant.'],
];

export default function Billing() {
    return (
        <>
            <PageTop title="From the bill to the report, without adding up" text="Make a bill, share the invoice, follow what is owed and see what is left. Every report comes from the same bills.">
                <a href="#try" className="ex-btn ex-btn--primary">Make a bill</a><Btn to={`${M}/order?for=restaurant&with=pos,orders,approvals,branches,sales,invoices,payments,expenses`} variant="ghost">Order with billing</Btn>
            </PageTop>
            <Section id="try">
                <SectionHead title="Try the office" text="Create a bill with a part payment. Then open Reports and look at Dues." />
                <div className="mt-10"><BillingDemo /></div>
            </Section>
            <Payoff title="What you gain from connected billing" items={payoff.billing} link={[`${M}/pricing`, 'See what it costs']} note="All three are ready today and included in every plan." />
            <Section>
                <SectionHead title="In the Manager app today" text="Real screens with sample data. These are in every plan, or switched on when you ask." />
                <div className="mt-12"><PhoneRow app="Manager app" screens={SCREENS} /></div>
            </Section>
            <Section>
                <SectionHead title="Reports, and the question each one answers" />
                <ul className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-14">{REPORTS.map(([name, ask, ready]) => <li key={name} className="flex items-baseline justify-between gap-5 border-b border-ex-line py-5"><span><b className="block text-xl">{name}</b><span className="text-lg text-ex-muted">{ask}</span></span><span className={`shrink-0 ${ready ? 'font-semibold text-ex-accent-text' : 'text-ex-muted'}`}>{{ true: 'Ready', ask: 'Ready, on request', false: 'Built to order' }[ready]}</span></li>)}</ul>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About billing</h2><div className="lg:col-span-8"><Faqs items={FAQS} /></div></div>
            </Section>
        </>
    );
}
