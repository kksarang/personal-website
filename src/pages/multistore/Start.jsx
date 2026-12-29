import React from 'react';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { M, timeline, weNeed, youGet } from '../../data/multistore';

const CARE = [
    ['Where your data lives', 'In a separate database for your business. No other customer shares it.'],
    ['Updates', 'We send new versions of both apps. You install them from a link, or from Google Play if you chose that.'],
    ['Help', 'Message or call us on WhatsApp. The person who set up your system answers.'],
    ['A new shop', 'Add it from the Manager app in one form. If you pass your plan’s limit, you move to the next plan.'],
    ['Changes later', 'Ask for a new report, a new step or another language. We tell you the price before we start.'],
    ['If you stop', 'Tell us before the period ends. We send you a copy of your data and close the logins.'],
];

export default function Start() {
    return (
        <>
            <PageTop title="From first call to every shop" text="We set it up, you check it, and one shop tries it first. You do not need a technical person.">
                <Btn to={`${M}/order`} arrow>Start now</Btn><Btn to={`${M}/demo`} variant="ghost">Try the demo first</Btn>
            </PageTop>
            <Section>
                <SectionHead title="A usual plan: about three weeks" text="Your own dates are in the written plan. A business with a ready product list can be faster." />
                <ol className="mt-10 border-t-2 border-ex-ink">{timeline.map(([when, name, text, result]) => <li key={name} className="grid gap-x-8 gap-y-1 border-b border-ex-line py-6 md:grid-cols-[8rem_15rem_1fr_14rem] md:items-baseline"><p className="ex-display text-xl font-bold text-ex-accent-text">{when}</p><h3 className="text-2xl font-bold">{name}</h3><p className="text-lg text-ex-muted">{text}</p><p className="font-semibold">{result}</p></li>)}</ol>
            </Section>
            <Section tint>
                <div className="grid gap-6 lg:grid-cols-2">
                    {[['What we need from you', weNeed], ['What you receive', youGet]].map(([title, items]) => <div key={title} className="rounded-2xl bg-ex-bg p-6 sm:p-10"><h2 className="text-3xl sm:text-4xl">{title}</h2><CheckList items={items} className="mt-6 text-lg" /></div>)}
                </div>
            </Section>
            <Section>
                <SectionHead title="After you start" />
                <dl className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-2 md:gap-x-14">{CARE.map(([name, text]) => <div key={name} className="border-b border-ex-line py-6"><dt className="text-2xl font-bold">{name}</dt><dd className="mt-1.5 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
        </>
    );
}
