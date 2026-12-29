import React from 'react';
import { useNavigate } from 'react-router-dom';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import FounderList from '../../components/KkSystems/FounderList';
import { SectionHead } from '../../components/KkSystems/kit';

const coreCapabilities = [
    { title: 'Mobile product engineering', detail: 'High-performance apps for iOS, Android, and cross-platform deployments.' },
    { title: 'Web platform development', detail: 'Scalable product experiences for growth-stage and enterprise businesses.' },
    { title: 'ERP and operations systems', detail: 'Workflow automation and centralized control for business-critical operations.' },
    { title: 'Architecture and reliability', detail: 'Structured technical planning with security, stability, and maintainability focus.' },
];

export default function About() {
    const navigate = useNavigate();

    return (
        <EnitexaPageShell
            title="A small team that owns the outcome"
            subtitle="Enitexa.Ai closes the gap between fast-moving business decisions and solid engineering. We work from Kochi with clients in India, the Middle East, Canada and the United States."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <FounderList detailed />

            <section className="grid gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-5">What we are good at</h2>
                <dl className="border-t border-ex-line lg:col-span-7">
                    {coreCapabilities.map((item) => (
                        <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-ex-line py-6 sm:grid-cols-2">
                            <dt className="text-lg font-semibold">{item.title}</dt>
                            <dd className="text-ex-muted">{item.detail}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="mt-24 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12">
                <SectionHead title="How we like to work" />
                <div className="mt-8 grid gap-8 text-lg leading-relaxed text-ex-muted md:grid-cols-2 md:gap-14">
                    <p>
                        We support founders, operational leaders and enterprise teams with practical architecture, accountable
                        delivery and long-term product stability.
                    </p>
                    <p>
                        That means open communication, milestones you can measure, and senior engineers looking after every
                        engagement from start to finish.
                    </p>
                </div>
            </section>
        </EnitexaPageShell>
    );
}
