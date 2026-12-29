import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { portfolio } from '../../data/enitexaPortfolio';
import EnitexaPageShell from './EnitexaPageShell';
import ProjectVisual from './ProjectVisual';
import ServiceVisual from './services/ServiceVisual';
import { Btn, CheckList } from './kit';

const S = '/enitexa.ai/services';
/** Per service: projects to show, services that go with it, and the contact form's project type. */
const CONTEXT = {
    'mobile-app-development': { work: ['infopark-daily-app', 'activity-tracker'], next: ['ui-ux-design', 'backend-development', 'saas-product-development'], type: 'Mobile app' },
    'website-development': { work: ['new-scotland-tours', 'holybro-qatar'], next: ['seo-services', 'ui-ux-design', 'backend-development'], type: 'Web platform' },
    'backend-development': { work: ['kkcars', 'infopark-daily'], next: ['mobile-app-development', 'erp-development', 'saas-product-development'], type: 'Web platform' },
    'ui-development': { work: ['hn-perfumes', 'nexus-playzone'], next: ['ui-ux-design', 'website-development', 'backend-development'], type: 'Web platform' },
    'ui-ux-design': { work: ['duotrack', 'resumex'], next: ['ui-development', 'mobile-app-development', 'logo-design-branding'], type: 'Design or branding' },
    'logo-design-branding': { next: ['ui-ux-design', 'social-media-marketing', 'website-development'], type: 'Design or branding' },
    'erp-development': { work: ['kkcars', 'kk-traveler'], next: ['backend-development', 'saas-product-development', 'mobile-app-development'], type: 'ERP or operations system' },
    'seo-services': { work: ['new-scotland-tours', 'infopark-daily'], next: ['website-development', 'digital-marketing', 'social-media-marketing'], type: 'Marketing' },
    'digital-marketing': { next: ['seo-services', 'social-media-marketing', 'website-development'], type: 'Marketing' },
    'social-media-marketing': { next: ['digital-marketing', 'logo-design-branding', 'seo-services'], type: 'Marketing' },
};
const H2 = 'text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]';

const ServiceDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const service = servicesData[slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!service) {
        return (
            <EnitexaPageShell title="We could not find that service" subtitle="The address may have changed. All our services are listed on one page." backLabel="Services" onBack={() => navigate(S)}>
                <Btn to={S} arrow>See all services</Btn>
            </EnitexaPageShell>
        );
    }

    const context = CONTEXT[slug] || { next: [] };
    const related = (context.work || []).map((id) => portfolio.find((p) => p.slug === id)).filter(Boolean);
    const contact = `/enitexa.ai/contact?type=${encodeURIComponent(context.type || '')}&brief=${encodeURIComponent(`I am interested in ${service.title}.`)}`;
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    };

    return (
        <EnitexaPageShell shellHeader="toolbar" backLabel="Services" onBack={() => navigate(S)}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <header className="grid items-center gap-10 pt-4 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                    <h1 className="text-[clamp(2.4rem,5.2vw,4.25rem)] leading-[1.02]">{service.title}</h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-ex-muted sm:text-xl">{service.overview}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Btn to={contact} arrow>Get a quote</Btn>
                        {service.demo ? <Btn to={service.demo[1]} variant="ghost">{service.demo[0]}</Btn> : <Btn to="/enitexa.ai/work" variant="ghost">See our work</Btn>}
                    </div>
                </div>
                <div className="lg:col-span-6"><ServiceVisual id={slug} /></div>
            </header>

            <section className="grid gap-8 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <h2 className={`${H2} lg:col-span-4`}>{service.typesTitle}</h2>
                <ul className="grid gap-x-10 border-t-2 border-ex-ink sm:grid-cols-2 lg:col-span-8">
                    {service.types.map((type) => <li key={type} className="border-b border-ex-line py-4 text-lg font-semibold">{type}</li>)}
                </ul>
            </section>

            {service.options ? (
                <section className="pt-24 sm:pt-32">
                    <h2 className={H2}>{service.optionsTitle}</h2>
                    <div className="mt-10 grid border-t-2 border-ex-ink md:grid-cols-3">
                        {service.options.map(([name, when, tools]) => (
                            <div key={name} className="border-b border-ex-line py-6 pr-8 md:border-b-0">
                                <h3 className="text-2xl font-bold">{name}</h3>
                                <p className="mt-3 text-lg text-ex-muted">{when}</p>
                                <p className="mt-3 font-semibold text-ex-accent-text">{tools}</p>
                            </div>
                        ))}
                    </div>
                </section>
            ) : null}

            <section className="pt-24 sm:pt-32">
                <h2 className={H2}>How we work</h2>
                <ol className={`mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 ${{ 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-3' }[service.process.length] || 'lg:grid-cols-4'}`}>
                    {service.process.map(({ step, desc }, i) => (
                        <li key={step} className="border-t-2 border-ex-ink pt-4 max-sm:grid max-sm:grid-cols-[2.5rem_1fr]">
                            <span className="ex-display row-span-2 text-4xl font-bold leading-none text-ex-accent-text">{i + 1}</span>
                            <h3 className="text-xl font-bold sm:mt-3">{step}</h3>
                            <p className="mt-1.5 text-lg leading-snug text-ex-muted">{desc}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="mt-24 grid gap-12 rounded-2xl bg-ex-surface p-6 sm:mt-32 sm:p-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <h2 className="text-3xl leading-tight sm:text-4xl">What you receive</h2>
                    <CheckList items={service.whatYouGet} className="mt-6 text-lg" />
                </div>
                <div>
                    <h2 className="text-3xl leading-tight sm:text-4xl">How long it takes</h2>
                    <ol className="mt-6 border-t border-ex-line">
                        {service.timeline.map((entry, i) => {
                            const [name, time] = Array.isArray(entry) ? entry : [`${i + 1}. ${entry}`];
                            return <li key={name} className="flex justify-between gap-6 border-b border-ex-line py-3 text-lg"><span className="font-semibold">{name}</span>{time ? <span className="text-right text-ex-muted">{time}</span> : null}</li>;
                        })}
                    </ol>
                    <p className="mt-4 text-ex-muted">{service.timelineNote}</p>
                </div>
            </section>

            <section className="grid gap-14 pt-24 sm:pt-32 lg:grid-cols-2 lg:gap-20">
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Why work with us</h2>
                    <ul className="mt-6 border-t border-ex-line">
                        {service.clientBenefits.map((b) => <li key={b} className="border-b border-ex-line py-4 text-lg">{b}</li>)}
                    </ul>
                </div>
                <div>
                    <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">Tools we use</h2>
                    <ul className="ex-display mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-ex-line pt-5 text-2xl font-bold">
                        {service.techStack.map((tech) => <li key={tech}>{tech}</li>)}
                    </ul>
                </div>
            </section>

            {related.length ? (
                <section className="pt-24 sm:pt-32">
                    <h2 className={H2}>From our portfolio</h2>
                    <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
                        {related.map((project) => (
                            <Link key={project.slug} to={`/enitexa.ai/work/${project.slug}`} className="group">
                                <ProjectVisual slug={project.slug} title={project.title} />
                                <h3 className="mt-4 text-2xl font-bold group-hover:text-ex-accent-text">{project.title}</h3>
                                <p className="mt-1 text-lg text-ex-muted">{project.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            ) : null}

            <section className="grid gap-10 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14">
                <h2 className={`${H2} lg:col-span-4`}>Common questions</h2>
                <div className="border-t border-ex-line lg:col-span-8">
                    {service.faqs.map(({ q, a }) => (
                        <details key={q} className="group border-b border-ex-line">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<Plus className="h-5 w-5 shrink-0 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" /></summary>
                            <p className="max-w-2xl pb-6 text-lg leading-relaxed text-ex-muted">{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="pt-24 sm:pt-32">
                <h2 className={H2}>Goes well with</h2>
                <ul className="mt-8 border-t-2 border-ex-ink">
                    {context.next.map((id) => (
                        <li key={id} className="border-b border-ex-line">
                            <Link to={`${S}/${id}`} className="group grid items-center gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_1.4fr_auto]">
                                <span className="ex-display text-2xl font-bold group-hover:text-ex-accent-text">{servicesData[id].title}</span>
                                <span className="text-lg text-ex-muted">{servicesData[id].overview}</span>
                                <ArrowRight className="hidden h-5 w-5 text-ex-accent-text transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </EnitexaPageShell>
    );
};

export default ServiceDetail;
