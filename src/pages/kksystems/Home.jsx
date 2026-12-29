import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroShowcase from '../../components/KkSystems/HeroShowcase';
import ProductRow from '../../components/KkSystems/ProductRow';
import FounderList from '../../components/KkSystems/FounderList';
import FAQ from '../../components/KkSystems/FAQ';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import TechStack from '../../components/KkSystems/TechStack';
import ProjectVisual from '../../components/KkSystems/ProjectVisual';
import { buildToOrder, products } from '../../data/enitexaShowcase';
import { portfolio } from '../../data/enitexaPortfolio';
import { serviceCount } from '../../data/enitexaServices';

const S = '/enitexa.ai/services';
const SERVICE_GROUPS = [
    {
        title: 'Build',
        text: 'Apps, platforms and internal systems, from first scope to release.',
        links: [
            ['SaaS products', `${S}/saas-product-development`],
            ['Mobile apps: iOS, Android, Flutter, React Native', `${S}/mobile-app-development`],
            ['Websites and web apps', `${S}/website-development`],
            ['Backend, APIs and databases', `${S}/backend-development`],
            ['ERP and business software', `${S}/erp-development`],
        ],
    },
    {
        title: 'Design',
        text: 'Interfaces people understand and a brand they recognise.',
        links: [
            ['UI and UX design', `${S}/ui-ux-design`],
            ['UI development in React and Angular', `${S}/ui-development`],
            ['Logo and brand identity', `${S}/logo-design-branding`],
        ],
    },
    {
        title: 'Grow',
        text: 'Marketing run alongside the product, by the same team.',
        links: [
            ['SEO services', `${S}/seo-services`],
            ['Digital marketing', `${S}/digital-marketing`],
            ['Social media marketing', `${S}/social-media-marketing`],
        ],
    },
];

const HOME_PRODUCTS = ['cleanso', 'bakery', 'infopark'].map((id) => products.find((p) => p.id === id));
const PICTURED = ['new-scotland-tours', 'nexus-playzone', 'holybro-qatar', 'infopark-daily-app'].map((slug) => portfolio.find((p) => p.slug === slug));
const LISTED = ['kk-traveler', 'resumex', 'kkcars', 'hn-perfumes', 'duotrack', 'expenser-app'].map((slug) => portfolio.find((p) => p.slug === slug));

const STEPS = [
    ['Discover', 'Goals, constraints and how we will measure success.', 'Written scope'],
    ['Design', 'User flows, architecture and a delivery plan.', 'Clickable prototype'],
    ['Build', 'Short sprints with a demo and review each week.', 'Working releases'],
    ['Launch', 'Release, monitoring and handover to your team.', 'Live product'],
    ['Improve', 'Fixes, support and the next round of features.', 'Ongoing roadmap'],
];

const KksystemsHome = () => (
    <div className="enitexa-page">
        <section className="pb-20 pt-32 sm:pb-28 sm:pt-40">
            <Container>
                <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
                    <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-[0.96] lg:col-span-8">
                        We build the software your business runs on.
                    </h1>
                    <div className="lg:col-span-4 lg:pb-2">
                        <p className="text-lg leading-relaxed text-ex-muted">
                            Enitexa.Ai is a product studio in Kochi. We design and engineer apps, web platforms and ERP
                            systems for clients, and make SaaS products of our own. Our team brings more than 10 years of
                            programming experience.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Btn to="/enitexa.ai/contact">Start a project</Btn>
                            <Btn to="/enitexa.ai/work" variant="ghost">See our work</Btn>
                        </div>
                    </div>
                </div>
                <div className="mt-12 sm:mt-14">
                    <HeroShowcase />
                </div>
            </Container>
        </section>

        <section id="services" className="border-t border-ex-line bg-ex-surface py-20 sm:py-28">
            <Container>
                <SectionHead
                    title="One team for the whole product"
                    text="Hire us for a single piece or hand over the lot. You deal with the same people either way."
                    action={<Link to="/enitexa.ai/services" className="ex-link">All {serviceCount} services</Link>}
                />
                <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
                    {SERVICE_GROUPS.map((group) => (
                        <div key={group.title}>
                            <h3 className="text-2xl font-bold">{group.title}</h3>
                            <p className="mt-2 text-ex-muted md:min-h-[3rem]">{group.text}</p>
                            <ul className="mt-5 border-t border-ex-line">
                                {group.links.map(([label, to]) => (
                                    <li key={to}>
                                        <Link to={to} className="group flex items-center justify-between gap-4 border-b border-ex-line py-4 font-semibold hover:text-ex-accent-text">
                                            {label}
                                            <ArrowRight className="h-4 w-4 shrink-0 text-ex-faint transition-transform group-hover:translate-x-1 group-hover:text-ex-accent-text" aria-hidden="true" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>

        <section id="products" className="border-t border-ex-line py-20 sm:py-28">
            <Container>
                <SectionHead
                    title="Our own SaaS products"
                    text="Software we designed and developed ourselves. Look around, or open a demo in your browser."
                    action={<Link to="/enitexa.ai/products" className="ex-link">All products</Link>}
                />
                <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-28">
                    {HOME_PRODUCTS.map((product, i) => (
                        <ProductRow key={product.id} product={product} flip={i % 2 === 1} />
                    ))}
                </div>
                <Link to="/enitexa.ai/products#more" className="group mt-20 flex flex-col gap-3 border-y border-ex-line py-8 sm:mt-28 md:flex-row md:items-center md:justify-between md:gap-10">
                    <span className="ex-display text-3xl font-bold group-hover:text-ex-accent-text sm:text-4xl">+ more products</span>
                    <span className="max-w-xl text-lg text-ex-muted">
                        ERP, an operations console and an assistant to try, plus {buildToOrder.length} systems we build to order for shops, clinics, schools and travel companies.
                    </span>
                    <ArrowRight className="hidden h-6 w-6 shrink-0 text-ex-faint transition-transform group-hover:translate-x-1 group-hover:text-ex-accent-text md:block" aria-hidden="true" />
                </Link>
            </Container>
        </section>

        <section className="border-t border-ex-line bg-ex-surface py-20 sm:py-28">
            <Container>
                <SectionHead
                    title="Our experience, in work we have done"
                    text="Travel companies, a gaming cafe, an industrial group in Qatar and Kerala’s IT community."
                    action={<Link to="/enitexa.ai/work" className="ex-link">All {portfolio.length} projects</Link>}
                />
                <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
                    {PICTURED.map((project) => (
                        <Link key={project.slug} to={`/enitexa.ai/work/${project.slug}`} className="group">
                            <ProjectVisual slug={project.slug} title={project.title} />
                            <h3 className="mt-5 text-2xl font-bold group-hover:text-ex-accent-text sm:text-3xl">{project.title}</h3>
                            <p className="mt-2 text-lg leading-relaxed text-ex-muted">{project.description}</p>
                        </Link>
                    ))}
                </div>
                <ul className="mt-16 border-t border-ex-line">
                    {LISTED.map((project) => (
                        <li key={project.slug}>
                            <Link to={`/enitexa.ai/work/${project.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-ex-line py-5 md:grid-cols-[1fr_2fr_auto]">
                                <span className="ex-display text-2xl font-bold group-hover:text-ex-accent-text">{project.title}</span>
                                <span className="text-ex-muted max-md:order-3 max-md:col-span-2">{project.description}</span>
                                <ArrowUpRight className="h-5 w-5 text-ex-faint group-hover:text-ex-accent-text" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>

        <section id="technology" className="border-t border-ex-line py-20 sm:py-28">
            <Container>
                <SectionHead title="The languages and tools we work in" text="Native or cross-platform, SQL or NoSQL: we choose what suits the product, then explain why." />
                <TechStack className="mt-12" />
            </Container>
        </section>

        <section id="process" className="border-t border-ex-line bg-ex-surface py-20 sm:py-28">
            <Container>
                <SectionHead title="You always know what ships next" text="Five stages, and you leave each one with something you can hold us to." />
                <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
                    {STEPS.map(([title, text, output], i) => (
                        <li key={title} className="flex flex-col border-t-2 border-ex-ink pt-5">
                            <h3 className="text-xl font-bold">{i + 1}. {title}</h3>
                            <p className="mt-2 flex-1 text-ex-muted">{text}</p>
                            <p className="mt-5 font-semibold text-ex-accent-text">{output}</p>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>

        <section className="border-t border-ex-line py-20 sm:py-28">
            <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Work directly with the founders</h2>
                    <p className="mt-4 text-lg leading-relaxed text-ex-muted">
                        The three people who run Enitexa.Ai stay involved from the first call through delivery.
                    </p>
                    <Link to="/enitexa.ai/about" className="ex-link mt-6 inline-block">About the company</Link>
                </div>
                <div className="lg:col-span-8"><FounderList /></div>
            </Container>
        </section>

        <FAQ />
    </div>
);

export default KksystemsHome;
