import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroShowcase from '../../components/KkSystems/HeroShowcase';
import ProductRow from '../../components/KkSystems/ProductRow';
import FounderList from '../../components/KkSystems/FounderList';
import FAQ from '../../components/KkSystems/FAQ';
import { Btn, Container, SectionHead } from '../../components/KkSystems/kit';
import { products } from '../../data/enitexaShowcase';

const SERVICE_GROUPS = [
    {
        title: 'Build',
        text: 'Apps, platforms and internal systems, from first scope to release.',
        links: [
            ['Mobile apps', '/enitexa.ai/services/mobile-app-development'],
            ['Websites and web platforms', '/enitexa.ai/services/website-development'],
            ['ERP systems', '/enitexa.ai/services/erp-development'],
        ],
    },
    {
        title: 'Design',
        text: 'Interfaces people understand and a brand they recognise.',
        links: [
            ['UI and UX design', '/enitexa.ai/services/ui-ux-design'],
            ['Logo and brand identity', '/enitexa.ai/services/logo-design-branding'],
        ],
    },
    {
        title: 'Grow',
        text: 'Marketing run alongside the product, by the same team.',
        links: [
            ['Digital marketing', '/enitexa.ai/services/digital-marketing'],
            ['Social media marketing', '/enitexa.ai/services/social-media-marketing'],
        ],
    },
];

const SHIPPED = [
    ['InfoparkDaily', 'Jobs, news and community for Infopark Kochi', 'Web', '/enitexa.ai/work/infopark-daily'],
    ['KK Traveler', 'Tour booking with availability and a customer dashboard', 'Web', '/enitexa.ai/work/kk-traveler'],
    ['Holy Bro Group', 'Corporate site for an industrial services group in Qatar', 'Web', '/enitexa.ai/work/holybro-qatar'],
    ['Expenser', 'Everyday expense tracking, live on Google Play', 'Android', '/enitexa.ai/work/expenser-app'],
    ['Zaffabit', 'One cross-platform app for two stores', 'iOS and Android', '/enitexa.ai/work/zaffabit'],
];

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
                            systems for clients, and make products of our own.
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
                    action={<Link to="/enitexa.ai/services" className="ex-link">All services</Link>}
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
                    title="Products you can open right now"
                    text="No sales call needed. Click through the demos and see how we think about software."
                    action={<Link to="/enitexa.ai/products" className="ex-link">All products</Link>}
                />
                <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-28">
                    {products.filter((p) => p.id === 'erp' || p.id === 'saas').map((product, i) => (
                        <ProductRow key={product.id} product={product} flip={i % 2 === 1} />
                    ))}
                </div>
            </Container>
        </section>

        <section className="border-t border-ex-line bg-ex-surface py-20 sm:py-28">
            <Container>
                <SectionHead title="Shipped and in use" action={<Link to="/enitexa.ai/work" className="ex-link">All work</Link>} />
                <ul className="mt-10 border-t border-ex-line">
                    {SHIPPED.map(([name, text, platform, to]) => (
                        <li key={name}>
                            <Link to={to} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-ex-line py-6 md:grid-cols-[1fr_1.6fr_0.6fr_auto]">
                                <span className="ex-display text-2xl font-bold group-hover:text-ex-accent-text sm:text-3xl">{name}</span>
                                <span className="text-ex-muted max-md:order-3 max-md:col-span-2">{text}</span>
                                <span className="text-ex-faint max-md:hidden">{platform}</span>
                                <ArrowUpRight className="h-5 w-5 text-ex-faint group-hover:text-ex-accent-text" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>

        <section id="process" className="border-t border-ex-line py-20 sm:py-28">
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

        <section className="border-t border-ex-line bg-ex-surface py-20 sm:py-28">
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
