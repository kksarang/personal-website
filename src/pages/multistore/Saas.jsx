import React from 'react';
import { Link } from 'react-router-dom';
import Gains from '../../components/MultiStore/Gains';
import { Phone } from '../../components/MultiStore/Devices';
import PriceTable from '../../components/MultiStore/PriceTable';
import SaasProof from '../../components/MultiStore/SaasProof';
import { Faqs, PageTop, Section } from '../../components/MultiStore/parts';
import { Btn, SectionHead } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';
import { afterBuying, FROM_DAY, gains, saasClean, saasCompare, saasFaqs, saasIncluded } from '../../data/multistoreSaas';

export default function Saas() {
    return (
        <>
            <PageTop title={`Run the whole business on one SaaS, from ${FROM_DAY} a day`} text="MultiStore is software you subscribe to, not software you install and look after. Sign in on a phone, a tablet or the web. We host it, update it and help your team use it.">
                <Btn to={`${M}/demo`} arrow>Use the live demo</Btn><Btn to={`${M}/pricing`} variant="ghost">See the prices</Btn>
            </PageTop>
            <Section id="gains">
                <SectionHead title="What your business gains" text="One subscription changes the day for everyone, not only for the owner." />
                <div className="mt-10"><Gains people={gains} /></div>
                <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{afterBuying.map(([when, what]) => <li key={when} className="border-t-2 border-ex-ink pt-5"><h3 className="text-2xl font-bold">{when}</h3><p className="mt-2 text-lg text-ex-muted">{what}</p></li>)}</ol>
            </Section>

            <Section id="proof">
                <SectionHead title="Low cost and fast. Check both." text="Move the slider for your branches, then time yourself at the counter." />
                <div className="mt-10"><SaasProof /></div>
            </Section>
            <Section>
                <SectionHead title="Clean screens, one job on each" text="Every person opens only what they need." />
                <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-3">{saasClean.map(([shot, name, text]) => <li key={shot}><div className="mx-auto max-w-[17rem]"><Phone src={`/assets/multistore/${shot}.webp`} alt={`${name}. ${text}`} /></div><h3 className="mt-7 text-2xl font-bold leading-tight">{name}</h3><p className="mt-2 text-lg text-ex-muted">{text}</p></li>)}</ul>
            </Section>
            <Section>
                <SectionHead title="Why SaaS suits a growing business" text="The usual software on one computer, beside MultiStore." />
                <dl className="mt-10 border-t-2 border-ex-ink">
                    {saasCompare.map(([topic, old, ours]) => (
                        <div key={topic} className="grid gap-x-10 gap-y-2 border-b border-ex-line py-6 md:grid-cols-[13rem_1fr_1.2fr] md:items-baseline">
                            <dt className="text-xl font-bold">{topic}</dt>
                            <dd className="text-lg text-ex-muted"><span className="font-semibold">On one computer: </span>{old}</dd>
                            <dd className="text-xl font-semibold"><span className="text-ex-accent-text">MultiStore: </span>{ours}</dd>
                        </div>
                    ))}
                </dl>
            </Section>
            <Section>
                <SectionHead title="All of this is in the subscription" action={<Link to={`${M}/features`} className="ex-link">Every feature and its status</Link>} />
                <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{saasIncluded.map(([name, text]) => <div key={name} className="ms-card p-6 sm:p-8"><dt className="text-2xl font-bold">{name}</dt><dd className="mt-2 text-lg text-ex-muted">{text}</dd></div>)}</dl>
            </Section>
            <Section id="prices">
                <SectionHead title="Choose by the number of branches" text="No charge for each user, product or order." />
                <div className="mt-10"><PriceTable /></div>
            </Section>
            <Section>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">About the subscription</h2><div className="lg:col-span-8"><Faqs items={saasFaqs} /></div></div>
            </Section>
        </>
    );
}
