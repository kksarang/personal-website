import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { SectionHead } from '../../components/KkSystems/kit';
import TechStack from '../../components/KkSystems/TechStack';
import { mobilePlatforms, serviceCatalog, serviceCount } from '../../data/enitexaServices';

const deliveryWorkflow = [
    {
        title: 'Discovery and Scope Definition',
        detail: 'Business goals, constraints, target outcomes, and stakeholder expectations are documented into a scoped delivery plan.',
    },
    {
        title: 'Solution Blueprint and Milestones',
        detail: 'Architecture, UX direction, delivery timeline, and communication cadence are finalized before execution starts.',
    },
    {
        title: 'Build and Iteration Cycles',
        detail: 'Engineering and design move in milestone sprints with weekly reviews, risk logs, and progress visibility.',
    },
    {
        title: 'Quality Assurance and Sign-off',
        detail: 'Functional QA, performance checks, and acceptance criteria validation are completed with client-side confirmation.',
    },
    {
        title: 'Launch, Transfer, and Governance',
        detail: 'Deployments, handover documentation, access transition, and support governance are completed in a structured rollout.',
    },
];

const transferMethod = [
    {
        title: 'Operational handover package',
        detail: 'Source code structure, deployment runbooks, credential matrix, and maintenance checklists are delivered.',
    },
    {
        title: 'Knowledge transfer sessions',
        detail: 'Live walkthroughs with your internal team cover architecture, release process, and incident handling.',
    },
    {
        title: 'Transition governance',
        detail: 'Role ownership, escalation paths, and post-launch SLA/support model are established for continuity.',
    },
];

const ServicesPage = () => {
    const navigate = useNavigate();

    return (
        <EnitexaPageShell
            title="Product, design and growth under one roof"
            subtitle={`${serviceCount} services across software, design and marketing. Take one, or hand us the whole product. Our team has more than 10 years of programming experience.`}
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <nav aria-label="Service areas" className="flex flex-wrap gap-x-6 gap-y-3 border-y border-ex-line py-5">
                {serviceCatalog.map((group) => (
                    <Link key={group.id} to={`/enitexa.ai/services#${group.id}`} className="font-semibold text-ex-muted hover:text-ex-ink">{group.title}</Link>
                ))}
            </nav>

            {serviceCatalog.map((group) => (
                <section key={group.id} id={group.id} className="grid scroll-mt-28 gap-8 border-b border-ex-line py-12 sm:py-16 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-28">
                            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">{group.title}</h2>
                            <p className="mt-3 max-w-md text-lg leading-relaxed text-ex-muted">{group.text}</p>
                            <Link to={group.link[1]} className="ex-link mt-5 inline-block">{group.link[0]}</Link>
                        </div>
                    </div>
                    <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
                        {group.items.map(([name, detail, to]) => (
                            <li key={name} className="border-t border-ex-line first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                                <Link to={to || group.link[1]} className="group flex h-full items-start justify-between gap-4 py-5">
                                    <span>
                                        <span className="block text-lg font-semibold group-hover:text-ex-accent-text">{name}</span>
                                        <span className="mt-1 block text-ex-muted">{detail}</span>
                                    </span>
                                    <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-ex-faint transition-transform group-hover:translate-x-1 group-hover:text-ex-accent-text" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Native or cross-platform?" text="All four routes lead to a real app in the stores. This is how we choose between them." />
                <div className="mt-10 grid border-t-2 border-ex-ink sm:grid-cols-2 lg:grid-cols-4">
                    {mobilePlatforms.map((p) => (
                        <div key={p.name} className="border-b border-ex-line py-6 pr-6 lg:border-b-0">
                            <h3 className="text-2xl font-bold">{p.name}</h3>
                            <p className="mt-1 font-semibold text-ex-accent-text">{p.stack}</p>
                            <p className="mt-4 text-ex-ink">{p.best}</p>
                            <p className="mt-2 text-ex-muted">{p.code}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Technologies we work with" text="We pick from this list to suit your budget, your team and how long the product has to last." />
                <TechStack className="mt-10" />
            </section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="How a project runs" />
                <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {deliveryWorkflow.map((step, index) => (
                        <li key={step.title} className="border-t-2 border-ex-ink pt-5">
                            <h3 className="text-xl font-bold">{index + 1}. {step.title}</h3>
                            <p className="mt-2 leading-relaxed text-ex-muted">{step.detail}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mt-24 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12">
                <SectionHead
                    title="You own it when we are done"
                    text="Handover is part of the job, so your team can run the product without us."
                />
                <div className="mt-10 grid gap-8 md:grid-cols-3">
                    {transferMethod.map((item) => (
                        <div key={item.title}>
                            <h3 className="text-lg font-bold">{item.title}</h3>
                            <p className="mt-2 leading-relaxed text-ex-muted">{item.detail}</p>
                        </div>
                    ))}
                </div>
            </section>
        </EnitexaPageShell>
    );
};

export default ServicesPage;
