import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { SectionHead } from '../../components/KkSystems/kit';
import { servicesData } from '../../data/servicesData';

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
    const services = Object.entries(servicesData).map(([slug, service]) => ({ slug, ...service }));

    return (
        <EnitexaPageShell
            title="Product, design and growth under one roof"
            subtitle="Seven services you can take on their own or together. Each one runs on the same milestones, reviews and handover."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <ul className="border-t border-ex-line">
                {services.map((service) => (
                    <li key={service.slug}>
                        <Link
                            to={`/enitexa.ai/services/${service.slug}`}
                            className="group grid gap-x-10 gap-y-3 border-b border-ex-line py-8 sm:py-10 lg:grid-cols-[1fr_1.35fr_auto]"
                        >
                            <h2 className="text-[clamp(1.6rem,2.8vw,2.25rem)] leading-tight transition-colors group-hover:text-ex-accent-text">{service.title}</h2>
                            <span>
                                <span className="block max-w-2xl text-lg leading-relaxed text-ex-muted">{service.overview}</span>
                                <span className="mt-3 block text-ex-faint">{service.techStack.slice(0, 4).join(', ')}</span>
                            </span>
                            <ArrowRight className="mt-2 hidden h-6 w-6 text-ex-faint transition-transform group-hover:translate-x-1 group-hover:text-ex-accent-text lg:block" aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>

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
