import React from 'react';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { faqGroups } from '../../data/multistore';

const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((g) => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export default function Questions() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <PageTop title="Questions before you buy" text="Straight answers, including what MultiStore does not do yet.">
                <a className="ex-btn ex-btn--primary" href="https://wa.me/919995254290" target="_blank" rel="noreferrer">Ask on WhatsApp</a>
            </PageTop>
            <Section>
                <div className="space-y-20">{faqGroups.map((g) => <section key={g.title} className="grid gap-8 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05] lg:col-span-4">{g.title}</h2><div className="lg:col-span-8"><Faqs items={g.items} /></div></section>)}</div>
            </Section>
        </>
    );
}
