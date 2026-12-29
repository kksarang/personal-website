import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { Btn, CheckList, SectionHead } from '../../components/KkSystems/kit';
import TechStack from '../../components/KkSystems/TechStack';
import ServiceFinder from '../../components/KkSystems/services/ServiceFinder';
import ServiceVisual from '../../components/KkSystems/services/ServiceVisual';
import { mobilePlatforms, serviceCatalog, serviceCount } from '../../data/enitexaServices';

const steps = [
    ['Scope', 'We agree what to build, what to leave out, the price and the dates.', 'Feature list and quote'],
    ['Design', 'You click through the main screens and change them while it is cheap.', 'Prototype'],
    ['Build', 'We work in short rounds and show you progress every week.', 'Weekly demo'],
    ['Test', 'We check it on real devices, and you approve it before launch.', 'Sign-off list'],
    ['Launch', 'We release it, watch it closely and fix what early users find.', 'Live product'],
];
const handover = ['Source code and design files', 'Accounts in your business name', 'Setup and release guide', 'Walkthrough with your team', 'Support after launch, if you want it'];

const everyService = serviceCatalog.flatMap((group) => group.items.map(([name, detail, to]) => ({ name, detail, to: to || group.link[1], area: group.title })));

/** Every word typed must appear in the service name, its detail or its area. */
const findServices = (query) => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return words.length ? everyService.filter((s) => words.every((w) => `${s.name} ${s.detail} ${s.area}`.toLowerCase().includes(w))) : null;
};

/** Id of the service area currently under the sticky bar. */
const useCurrentArea = () => {
    const [current, setCurrent] = useState(null);
    useEffect(() => {
        const seen = new IntersectionObserver((entries) => entries.forEach((e) => setCurrent((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now))), { rootMargin: '-30% 0px -65% 0px' });
        serviceCatalog.forEach((g) => { const el = document.getElementById(g.id); if (el) seen.observe(el); });
        return () => seen.disconnect();
    }, []);
    return current;
};

const ServicesPage = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const results = findServices(query);
    const current = useCurrentArea();

    useEffect(() => {
        const bar = document.getElementById('service-areas');
        const link = bar?.querySelector('[aria-current]');
        bar?.scrollTo({ left: link ? link.offsetLeft - 24 : 0, behavior: 'smooth' });
    }, [current]);

    return (
        <EnitexaPageShell
            title="Product, design and growth under one roof"
            subtitle="Take one service, or hand us the whole product. Our team has more than 10 years of programming experience."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
            actions={<Btn to="/enitexa.ai/contact" size="sm" arrow>Get a quote</Btn>}
        >
            <div className="relative max-w-2xl">
                <label htmlFor="service-search" className="sr-only">Search services</label>
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-muted" aria-hidden="true" />
                <input id="service-search" type="text" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${serviceCount} services`} className="h-16 w-full rounded-xl border border-ex-line bg-ex-surface pl-14 pr-14 text-lg text-ex-ink placeholder:text-ex-muted focus:border-ex-accent focus:outline-none focus:ring-2 focus:ring-ex-accent" />
                {query ? <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-2 grid h-12 w-12 place-items-center rounded-lg text-ex-muted hover:text-ex-ink"><X className="h-5 w-5" /></button> : null}
            </div>
            <p role="status" className={results ? 'mt-5 font-semibold' : 'sr-only'}>{results ? `${results.length} ${results.length === 1 ? 'service' : 'services'} found` : ''}</p>
            {results?.length ? (
                <ul className="mt-3 grid gap-x-10 border-t border-ex-line sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((s) => (
                        <li key={s.area + s.name} className="border-b border-ex-line"><Link to={s.to} className="group block py-4"><span className="block text-lg font-bold group-hover:text-ex-accent-text">{s.name}</span><span className="mt-0.5 block text-ex-muted">{s.detail}</span></Link></li>
                    ))}
                </ul>
            ) : null}
            {results && !results.length ? <p className="mt-2 text-lg text-ex-muted">Nothing matches that word. <Link className="ex-link" to={`/enitexa.ai/contact?brief=${encodeURIComponent(`Do you offer: ${query}?`)}`}>Ask us about it</Link>, we may still do it.</p> : null}

            <nav id="service-areas" aria-label="Service areas" className="sticky top-[4.5rem] z-30 -mx-5 mt-12 flex gap-x-7 overflow-x-auto border-b border-ex-line bg-ex-bg px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8">
                {serviceCatalog.map((group) => (
                    <Link key={group.id} to={`/enitexa.ai/services#${group.id}`} aria-current={current === group.id ? 'true' : undefined} className="flex min-h-14 shrink-0 items-center border-b-2 border-transparent font-semibold text-ex-muted hover:text-ex-ink aria-[current]:border-ex-accent aria-[current]:text-ex-ink">{group.short}</Link>
                ))}
            </nav>

            {serviceCatalog.map((group, index) => (
                <section key={group.id} id={group.id} className="grid scroll-mt-32 items-center gap-8 pt-16 sm:pt-24 lg:grid-cols-12 lg:gap-14">
                    <div className={`lg:col-span-6 ${index % 2 ? 'lg:order-2' : ''}`}><ServiceVisual id={group.visual} /></div>
                    <div className="lg:col-span-6">
                        <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.05]">{group.title}</h2>
                        <p className="mt-3 max-w-xl text-lg leading-relaxed text-ex-muted">{group.text}</p>
                        <ul className="mt-6 grid grid-cols-2 gap-x-5 border-t border-ex-line sm:gap-x-8">
                            {group.items.map(([name, detail, to]) => (
                                <li key={name} className="border-b border-ex-line">
                                    <Link to={to || group.link[1]} className="group flex h-full min-h-14 flex-col justify-center py-3 sm:justify-start">
                                        <span className="block font-semibold leading-snug sm:text-lg group-hover:text-ex-accent-text">{name}</span>
                                        <span className="block text-ex-muted max-sm:hidden">{detail}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Btn to={group.link[1]} variant="ghost" arrow className="mt-7">{group.link[0]}</Btn>
                    </div>
                </section>
            ))}

            <section className="pt-24 sm:pt-32"><ServiceFinder /></section>

            <section className="pt-24 sm:pt-32">
                <SectionHead title="Native or cross-platform?" text="All four routes lead to a real app in the stores. This is how we choose between them." action={<Link to="/enitexa.ai/services/mobile-app-development" className="ex-link inline-flex items-center gap-2">More on mobile apps <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>} />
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

            <section className="grid gap-14 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-8">
                    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">How a project runs</h2>
                    <ol className="mt-8 border-t-2 border-ex-ink">
                        {steps.map(([name, text, output], i) => (
                            <li key={name} className="grid gap-x-6 gap-y-1 border-b border-ex-line py-5 sm:grid-cols-[9rem_1fr_10rem] sm:items-baseline">
                                <h3 className="text-xl font-bold">{i + 1}. {name}</h3>
                                <p className="text-lg text-ex-muted">{text}</p>
                                <p className="font-semibold text-ex-accent-text">{output}</p>
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="self-start rounded-2xl bg-ex-surface p-6 sm:p-8 lg:col-span-4">
                    <h2 className="text-3xl leading-tight">You own it when we are done</h2>
                    <CheckList items={handover} className="mt-6 text-lg" />
                </div>
            </section>
        </EnitexaPageShell>
    );
};

export default ServicesPage;
