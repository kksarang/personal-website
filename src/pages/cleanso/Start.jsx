import React from 'react';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import { afterBuying, faqs, rollout } from '../../data/cleanso';

const NEED = ['Your logo and business name', 'Services with prices', 'Pickup areas and time slots', 'Names and phone numbers of staff and riders', 'A payment gateway account, for online payment'];
const GET = ['Your brand on every app and bill', 'A login for each person', 'Prices, tags and roles set up', 'Practice orders with your staff and riders', 'Help with the App Store and Play Store'];
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

export default function Start() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <PageTop title="From your price list to the first pickup" text="Setup usually takes one to three weeks once your version is ready to install. The dates go into a written plan before you pay.">
                <Btn to="/enitexa.ai/contact" arrow>Talk to us</Btn><a href="https://wa.me/919995254290" target="_blank" rel="noreferrer" className="ex-btn ex-btn--ghost">WhatsApp</a>
            </PageTop>
            <Section>
                <SectionHead title="Four steps" />
                <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{rollout.map(([name, text], i) => <li key={name} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{i + 1}. {name}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p></li>)}</ol>
            </Section>
            <Section>
                <div className="grid gap-4 md:grid-cols-2">{[['What we need from you', NEED], ['What you get', GET]].map(([name, list]) => <div key={name} className="ms-card p-6 sm:p-10"><h2 className="text-3xl leading-tight">{name}</h2><CheckList items={list} className="mt-6 text-lg" /></div>)}</div>
            </Section>
            <Section>
                <SectionHead title="What changes once you start" />
                <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{afterBuying.map(([when, what], i) => <li key={when} className={`rounded-[1.25rem] p-6 ${i === 0 ? 'ms-dark' : 'ms-card'}`}><h3 className="text-2xl font-bold">{when}</h3><p className="mt-2 text-lg text-ex-muted">{what}</p></li>)}</ol>
            </Section>
            <Section id="questions">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">Questions from laundry owners</h2><div className="lg:col-span-8"><Faqs items={faqs} /></div></div>
            </Section>
        </>
    );
}
