import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { BrowserFrame, Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import TenantDemo from '../../components/KkSystems/saas/TenantDemo';
import LayerMap from '../../components/KkSystems/saas/LayerMap';
import RevenueSketch from '../../components/KkSystems/saas/RevenueSketch';
import { buildStages, costFactors, demos, firstVersion, glossary, goodFit, laterVersion, planSteps, poorFit, pricingModels, requestTrace, saasFaqs, saasVsOwned, safeguards, tenancy, wireframes } from '../../data/saasGuide';

const CONTACT = '/enitexa.ai/contact?type=SaaS product';
const SECTIONS = [['What SaaS is', 'what'], ['Planning', 'plan'], ['Architecture', 'architecture'], ['Design', 'design'], ['Pricing', 'pricing'], ['Security', 'security'], ['How we build', 'process'], ['Demos', 'demos'], ['Glossary', 'glossary'], ['Questions', 'faq']];
const TONES = { l: 'var(--ex-line)', s: 'var(--ex-surface-2)', a: 'var(--ex-accent)', i: 'var(--ex-ink)' };

const Section = ({ id, children }) => <section id={id} className="scroll-mt-28 pt-24 sm:pt-32">{children}</section>;
const Sub = ({ children }) => <h3 className="mt-16 text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-tight">{children}</h3>;

const Table = ({ head, rows, min = 'min-w-[44rem]' }) => (
    <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label={`Table: ${head.filter(Boolean).join(', ')}`}>
        <table className={`w-full border-t-2 border-ex-ink text-left text-lg ${min}`}>
            <thead><tr className="border-b border-ex-line text-ex-muted">{head.map((h, i) => <th key={i} scope="col" className="py-4 pr-6 font-semibold">{h || <span className="sr-only">Topic</span>}</th>)}</tr></thead>
            <tbody>{rows.map(([first, ...rest]) => <tr key={first} className="border-b border-ex-line align-top"><th scope="row" className="py-4 pr-6 font-bold">{first}</th>{rest.map((c, i) => <td key={i} className="py-4 pr-6">{c}</td>)}</tr>)}</tbody>
        </table>
    </div>
);

const Pairs = ({ rows }) => (
    <dl className="mt-10 grid gap-x-14 border-t border-ex-line md:grid-cols-2">
        {rows.map(([t, d]) => <div key={t} className="border-b border-ex-line py-5"><dt className="text-xl font-bold">{t}</dt><dd className="mt-1 text-lg text-ex-muted">{d}</dd></div>)}
    </dl>
);

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: saasFaqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
};

export default function SaaSDevelopment() {
    const navigate = useNavigate();
    return (
        <EnitexaPageShell
            title="SaaS product development, from idea to paying customers"
            subtitle="New to SaaS? Start here. This page explains what it is, how we plan it, what sits behind the screens and how it earns. Then try a few we have built."
            backLabel="Services"
            onBack={() => navigate('/enitexa.ai/services')}
            actions={<Btn to={CONTACT} size="sm" arrow>Discuss your idea</Btn>}
        >
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <nav aria-label="On this page" className="flex flex-wrap gap-x-7 gap-y-3 border-y border-ex-line py-5">
                {SECTIONS.map(([label, id]) => <Link key={id} to={`#${id}`} className="font-semibold text-ex-muted hover:text-ex-ink">{label}</Link>)}
            </nav>

            <Section id="what">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-5">What is SaaS?</h2>
                    <div className="space-y-5 text-lg leading-relaxed lg:col-span-7">
                        <p><b>SaaS means software as a service.</b> You open it in a browser or an app, pay by the month or year, and somebody else looks after the servers, updates and backups. Gmail, Zoho and Canva all work this way.</p>
                        <p className="text-ex-muted">Think of an apartment building. There is one building, one lift and one security desk. Each family has its own flat and its own key. In SaaS the building is your software, and each flat is a customer company with private data.</p>
                    </div>
                </div>
                <Sub>See it: one product, three customers</Sub>
                <div className="mt-8"><TenantDemo /></div>
                <Sub>SaaS and one-time software compared</Sub>
                <Table head={['', 'One-time software', 'SaaS']} rows={saasVsOwned} min="max-sm:text-base max-sm:[&_:is(td,th)]:pr-3" />
                <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-14">
                    <div><h3 className="text-2xl font-bold">Your idea suits SaaS if</h3><CheckList items={goodFit} className="mt-5 text-lg" /></div>
                    <div><h3 className="text-2xl font-bold">Choose something else if</h3><ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg text-ex-muted">{poorFit.map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
            </Section>

            <Section id="plan">
                <SectionHead title="How we plan a SaaS product" text="Five questions come before any design or code. Here they are with a worked example: a booking product for clinics." />
                <ol className="mt-10 border-t-2 border-ex-ink">
                    {planSteps.map(([q, why, example]) => (
                        <li key={q} className="grid gap-x-10 gap-y-2 border-b border-ex-line py-6 md:grid-cols-[1fr_1.4fr_1.2fr]">
                            <h3 className="text-xl font-bold">{q}</h3>
                            <p className="text-lg text-ex-muted">{why}</p>
                            <p className="text-lg"><span className="text-ex-muted">Example: </span><b className="font-semibold">{example}</b></p>
                        </li>
                    ))}
                </ol>
                <Sub>Decide what waits</Sub>
                <p className="mt-3 max-w-2xl text-lg text-ex-muted">The first version is called an MVP. It is small on purpose, so real customers can correct you early.</p>
                <div className="mt-8 grid gap-10 rounded-2xl bg-ex-surface p-6 sm:p-10 md:grid-cols-2 md:gap-14">
                    <div><h4 className="text-xl font-bold">In the first version</h4><CheckList items={firstVersion} className="mt-5 text-lg" /></div>
                    <div><h4 className="text-xl font-bold">Later, if customers ask</h4><ul className="mt-5 space-y-2.5 text-lg text-ex-muted">{laterVersion.map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
            </Section>

            <Section id="architecture">
                <SectionHead title="SaaS architecture in plain words" text="Six layers work together. Choose one to see what it does." />
                <div className="mt-10"><LayerMap /></div>
                <Sub>What happens in one tap</Sub>
                <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {requestTrace.map(([t, d], i) => <li key={t} className="border-t-2 border-ex-ink pt-4"><p className="text-xl font-bold">{i + 1}. {t}</p><p className="mt-1 text-lg text-ex-muted">{d}</p></li>)}
                </ol>
                <Sub>Three ways to keep customers’ data apart</Sub>
                <p className="mt-3 max-w-2xl text-lg text-ex-muted">This is the main decision in multi-tenant architecture. We usually start with the first and move a customer to their own database when a contract requires it.</p>
                <Table head={['Model', 'How it works', 'Running cost', 'Suits']} rows={tenancy} />
            </Section>

            <Section id="design">
                <SectionHead title="The screens every SaaS needs" text="We design these eight first. If they are clear, the rest of the product follows the same pattern." />
                <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {wireframes.map(({ name, text, shapes }) => (
                        <li key={name}>
                            <svg viewBox="0 0 160 100" role="img" aria-label={`Wireframe: ${name}`} className="w-full rounded-lg border border-ex-line bg-ex-surface">
                                {shapes.map(([x, y, w, h, tone], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={h >= 90 ? 0 : 1.5} fill={TONES[tone]} />)}
                            </svg>
                            <h3 className="mt-4 text-xl font-bold">{name}</h3>
                            <p className="mt-1 text-ex-muted">{text}</p>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section id="pricing">
                <SectionHead title="How a SaaS product earns" text="Pick the price model that grows when your customer grows." />
                <Table head={['Model', 'How it works', 'Suits', 'Watch out for']} rows={pricingModels} />
                <div className="mt-14"><RevenueSketch /></div>
            </Section>

            <Section id="security">
                <SectionHead title="Keeping customer data safe" text="These are part of the first version, not an extra." />
                <Pairs rows={safeguards} />
            </Section>

            <Section id="process">
                <SectionHead title="How we build it with you" text="Seven stages. Each one ends with something you can open and check." />
                <Table head={['Stage', 'What happens', 'What you receive']} rows={buildStages} />
                <Sub>What changes the cost</Sub>
                <Pairs rows={costFactors} />
                <div className="mt-10"><Btn to={CONTACT} arrow>Get a costed plan</Btn></div>
            </Section>

            <Section id="demos">
                <SectionHead title="Try SaaS we have built" text="These demos open in your browser and use sample data. No sign-up." />
                <article className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <Link to={demos[0].to} className="lg:col-span-7" aria-label={`Open the ${demos[0].title} demo`}><BrowserFrame src={demos[0].image} alt={`${demos[0].title} demo`} url={demos[0].url} /></Link>
                    <div className="lg:col-span-5">
                        <h3 className="text-3xl font-bold">{demos[0].title}</h3>
                        <p className="mt-3 text-lg text-ex-muted">{demos[0].text}</p>
                        <ul className="mt-6 border-t border-ex-line">
                            {demos[0].links.map(([label, view]) => <li key={view} className="border-b border-ex-line"><Link to={`${demos[0].to}?view=${view}`} className="flex min-h-12 items-center justify-between text-lg font-semibold hover:text-ex-accent-text">{label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>)}
                        </ul>
                        <div className="mt-7"><Btn to={demos[0].to} arrow>Open the demo</Btn></div>
                    </div>
                </article>
                <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
                    {demos.slice(1).map((d) => (
                        <Link key={d.title} to={d.to} className="group">
                            <BrowserFrame src={d.image} alt={`${d.title} demo`} url={d.url} />
                            <h3 className="mt-5 text-2xl font-bold group-hover:text-ex-accent-text">{d.title}</h3>
                            <p className="mt-1 text-lg text-ex-muted">{d.text}</p>
                        </Link>
                    ))}
                </div>
            </Section>

            <Section id="glossary">
                <SectionHead title="SaaS words you will hear" />
                <Pairs rows={glossary} />
            </Section>

            <section id="faq" className="grid scroll-mt-28 gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">Questions about SaaS development</h2>
                <div className="border-t border-ex-line lg:col-span-8">
                    {saasFaqs.map(([q, a]) => (
                        <details key={q} className="group border-b border-ex-line">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<Plus className="h-5 w-5 shrink-0 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" /></summary>
                            <p className="max-w-2xl pb-6 leading-relaxed text-ex-muted">{a}</p>
                        </details>
                    ))}
                    <p className="pt-8 text-lg text-ex-muted">Related: <Link className="ex-link" to="/enitexa.ai/services/mobile-app-development">mobile app development</Link>, <Link className="ex-link" to="/enitexa.ai/services/backend-development">backend development</Link>, <Link className="ex-link" to="/enitexa.ai/services/ui-ux-design">UI/UX design</Link> and <Link className="ex-link" to="/enitexa.ai/services/erp-development">ERP development</Link>.</p>
                </div>
            </section>
        </EnitexaPageShell>
    );
}
