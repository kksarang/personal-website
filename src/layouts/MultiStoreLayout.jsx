import React, { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Store, X } from 'lucide-react';
import EnitexaMark from '../components/KkSystems/EnitexaMark';
import ScrollToSection from '../components/KkSystems/ScrollToSection';
import { Btn, Container } from '../components/KkSystems/kit';
import { M } from '../data/multistore';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

const APPS = [['POS', 'pos', 'Bill on a tablet, web or Windows'], ['Billing and reports', 'billing', 'Invoices, dues, expenses'], ['Team app', 'team-app', 'Branches send orders'], ['Manager app', 'manager-app', 'The owner sees everything'], ['Customer app', 'demo?app=customer', 'Try a working sample'], ['Delivery partner app', 'demo?app=partner', 'Try a working sample']];
const NAV = [['Why SaaS', 'saas'], ['Activities', 'activities'], ['Businesses', 'businesses'], ['Growth', 'growth'], ['Pricing', 'pricing'], ['Getting started', 'start']];
const FOOT = [
    ['Product', [['Why SaaS', 'saas'], ['POS billing', 'pos'], ['Billing and reports', 'billing'], ['Activities', 'activities'], ['Team app', 'team-app'], ['Manager app', 'manager-app'], ['Growth', 'growth'], ['All features', 'features'], ['Live demo', 'demo']]],
    ['Buying', [['Pricing', 'pricing'], ['Getting started', 'start'], ['Questions', 'questions'], ['Order MultiStore', 'order']]],
];

const Brand = () => (
    <span className="ex-display inline-flex items-center gap-2.5 text-[1.375rem] font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: '#ff6108', color: '#fff' }}><Store className="h-5 w-5" aria-hidden="true" /></span>
        MultiStore
    </span>
);

const AppsMenu = () => {
    const box = useRef(null);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        if (!open) return undefined;
        const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
        const key = (e) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector('button').focus(); } };
        document.addEventListener('pointerdown', away);
        document.addEventListener('focusin', away);
        document.addEventListener('keydown', key);
        return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', key); };
    }, [open]);
    return (
        <div ref={box} className="relative">
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-medium hover:bg-ex-surface">Apps<ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" /></button>
            {open ? <ul className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-ex-line p-2 shadow-xl" style={{ background: '#fff' }}>{APPS.map(([label, path, text]) => <li key={path}><Link to={`${M}/${path}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 hover:bg-ex-surface"><b className="block">{label}</b><span className="text-ex-muted">{text}</span></Link></li>)}</ul> : null}
        </div>
    );
};

const Header = () => {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    useLockBodyScroll(open);
    const here = (path) => (pathname.replace(/\/$/, '') === `${M}/${path}` ? 'page' : undefined);

    return (
        <header className="ms-light fixed inset-x-0 top-0 z-50 border-b border-ex-line" style={{ background: '#fff' }}>
            <nav aria-label="MultiStore" className="mx-auto flex h-[4.5rem] max-w-[82rem] items-center gap-2 px-5 sm:px-8">
                <Link to={M} onClick={() => setOpen(false)} aria-label="Enitexa MultiStore home"><Brand /></Link>
                <div className="ml-auto hidden items-center lg:flex">
                    <AppsMenu />
                    {NAV.map(([label, path]) => <Link key={path} to={`${M}/${path}`} aria-current={here(path)} className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 font-medium hover:bg-ex-surface aria-[current]:bg-ex-surface-2 xl:px-3.5 ${path === 'growth' ? 'max-xl:hidden' : ''}`}>{label}</Link>)}
                </div>
                <div className="ml-auto flex items-center gap-1 lg:ml-3">
                    <Btn to={`${M}/demo`} size="sm">Live demo</Btn>
                    <button type="button" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
                </div>
            </nav>
            {open ? (
                <div className="enitexa-contained-scroll h-[calc(100dvh-4.5rem)] overflow-y-auto px-5 pb-10 pt-3 sm:px-8 lg:hidden">
                    {[...APPS, ...NAV, ['Features', 'features'], ['Questions', 'questions'], ['Order MultiStore', 'order']].map(([label, path]) => <Link key={path} to={`${M}/${path}`} onClick={() => setOpen(false)} className="ex-display block border-b border-ex-line py-3 text-xl font-bold">{label}</Link>)}
                </div>
            ) : null}
        </header>
    );
};

const NEXT = [['demo', 'Use the live demo', 'Four apps, one order. No sign-up.'], ['order', 'Order MultiStore', 'Choose a plan and send it to us.']];

const NextStep = () => (
    <div className="pb-20 pt-6 sm:pb-28">
        <Container>
            <div className="ms-card grid gap-10 p-6 sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-16">
                <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.02]">Start with one branch. Add the rest when you are ready.</h2>
                <ul>{NEXT.map(([path, title, text]) => <li key={path} className="border-b border-ex-line last:border-0"><Link to={`${M}/${path}`} className="group flex items-center gap-5 py-6"><span className="flex-1"><b className="ex-display block text-2xl group-hover:text-ex-accent-text sm:text-3xl">{title}</b><span className="text-lg text-ex-muted">{text}</span></span><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ex-faint group-hover:border-ex-accent group-hover:bg-ex-accent group-hover:text-ex-on-accent"><ArrowRight className="h-5 w-5" aria-hidden="true" /></span></Link></li>)}</ul>
            </div>
        </Container>
    </div>
);

const Footer = () => (
    <footer>
        <div className="overflow-hidden" style={{ background: '#070c1d' }}>
            <Container className="pt-16">
                <div className="grid grid-cols-2 gap-10 pb-12 md:grid-cols-4">
                    <div className="col-span-2">
                        <p className="text-ex-muted">Business management platform by</p>
                        <Link to="/enitexa.ai" className="mt-2 inline-block"><EnitexaMark height={22} tone="light" /></Link>
                        <address className="mt-5 space-y-1.5 not-italic text-ex-muted">
                            <a className="block w-fit hover:text-ex-ink" href="https://wa.me/919995254290" target="_blank" rel="noreferrer">WhatsApp +91 99952 54290</a>
                            <a className="block w-fit hover:text-ex-ink" href="mailto:info.enitexa@gmail.com">info.enitexa@gmail.com</a>
                            <span className="block">Kakkanad, Kochi, India</span>
                        </address>
                    </div>
                    {FOOT.map(([title, links]) => (
                        <nav key={title} aria-label={title}>
                            <p className="font-semibold">{title}</p>
                            <ul className="mt-4 space-y-2.5">{links.map(([label, path]) => <li key={path}><Link to={`${M}/${path}`} className="text-ex-muted hover:text-ex-ink">{label}</Link></li>)}</ul>
                        </nav>
                    ))}
                </div>
                <p className="border-t border-ex-line pt-6 text-sm text-ex-faint">© {new Date().getFullYear()} Enitexa.Ai. All screens show sample data.</p>
            </Container>
            <p aria-hidden="true" className="ex-display mt-8 select-none whitespace-nowrap text-center font-bold" style={{ fontSize: '21vw', lineHeight: 0.74, letterSpacing: '-0.05em', color: '#ff6a2b' }}>MultiStore</p>
        </div>
    </footer>
);

const MultiStoreLayout = () => {
    const path = useLocation().pathname.replace(/\/$/, '');
    useEffect(() => {
        document.documentElement.classList.add('enitexa-site-scroll');
        // This site has one dark look. The visitor's own choice comes back when they leave it.
        const root = document.documentElement;
        const before = root.classList.contains('dark');
        root.classList.add('dark');
        return () => {
            root.classList.remove('enitexa-site-scroll');
            root.classList.toggle('dark', before);
        };
    }, []);
    return (
        <div className="enitexa-root ms-site relative flex min-h-screen flex-col">
            <Header />
            <ScrollToSection />
            <div className="ms-ground flex-1">
                <main className="w-full min-w-0 pt-[4.5rem]"><Outlet /></main>
                {path.endsWith('/order') ? null : <NextStep />}
            </div>
            <Footer />
        </div>
    );
};

export default MultiStoreLayout;
