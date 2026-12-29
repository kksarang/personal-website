import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, Moon, Store, Sun, X } from 'lucide-react';
import EnitexaMark from '../components/KkSystems/EnitexaMark';
import ScrollToSection from '../components/KkSystems/ScrollToSection';
import { Btn, Container } from '../components/KkSystems/kit';
import { M } from '../data/multistore';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

const NAV = [['POS', 'pos'], ['Activities', 'activities'], ['Team app', 'team-app'], ['Manager app', 'manager-app'], ['Businesses', 'businesses'], ['Pricing', 'pricing'], ['Getting started', 'start']];
const FOOT = [
    ['Product', [['POS billing', 'pos'], ['Activities', 'activities'], ['Team app', 'team-app'], ['Manager app', 'manager-app'], ['All features', 'features'], ['Live demo', 'demo']]],
    ['Buying', [['Pricing', 'pricing'], ['Getting started', 'start'], ['Questions', 'questions'], ['Order MultiStore', 'order']]],
];

const Brand = () => (
    <span className="ex-display inline-flex items-center gap-2.5 text-[1.375rem] font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: '#ff6108', color: '#fff' }}><Store className="h-5 w-5" aria-hidden="true" /></span>
        MultiStore
    </span>
);

const startsDark = () => {
    const saved = localStorage.getItem('enitexa-theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const Header = () => {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(startsDark);
    useLockBodyScroll(open);
    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('enitexa-theme', dark ? 'dark' : 'light');
    }, [dark]);
    const here = (path) => (pathname.replace(/\/$/, '') === `${M}/${path}` ? 'page' : undefined);
    const icon = 'grid h-11 w-11 place-items-center rounded-lg text-ex-muted hover:text-ex-ink';

    return (
        <header className="ms-dark fixed inset-x-0 top-0 z-50 border-b border-ex-line">
            <nav aria-label="MultiStore" className="mx-auto flex h-[4.5rem] max-w-[82rem] items-center gap-4 px-5 sm:px-8">
                <Link to={M} onClick={() => setOpen(false)} aria-label="Enitexa MultiStore home"><Brand /></Link>
                <div className="ml-6 hidden items-center gap-6 xl:flex">
                    {NAV.map(([label, path]) => <Link key={path} to={`${M}/${path}`} aria-current={here(path)} className="border-b-2 border-transparent py-1 font-medium text-ex-muted hover:text-ex-ink aria-[current]:border-ex-accent aria-[current]:text-ex-ink">{label}</Link>)}
                </div>
                <div className="ml-auto flex items-center gap-2">
                    <button type="button" onClick={() => setDark(!dark)} className={`${icon} max-sm:hidden`} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
                    <span className="max-md:hidden"><Btn to={`${M}/order`} variant="ghost" size="sm">Order</Btn></span>
                    <Btn to={`${M}/demo`} size="sm">Live demo</Btn>
                    <button type="button" onClick={() => setOpen(!open)} className={`${icon} xl:hidden`} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
                </div>
            </nav>
            {open ? (
                <div className="enitexa-contained-scroll h-[calc(100dvh-4.5rem)] overflow-y-auto px-5 pb-10 pt-3 sm:px-8 xl:hidden">
                    {[...NAV, ['Features', 'features'], ['Questions', 'questions'], ['Order MultiStore', 'order']].map(([label, path]) => <Link key={path} to={`${M}/${path}`} onClick={() => setOpen(false)} className="ex-display block border-b border-ex-line py-3.5 text-2xl font-bold">{label}</Link>)}
                    <button type="button" onClick={() => setDark(!dark)} className="mt-5 inline-flex min-h-11 items-center gap-3 font-medium text-ex-muted sm:hidden">{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}{dark ? 'Use light theme' : 'Use dark theme'}</button>
                </div>
            ) : null}
        </header>
    );
};

const Footer = ({ cta }) => (
    <footer className="ms-dark">
        <Container className="pb-8 pt-16 sm:pt-24">
            {cta ? (
                <div className="flex flex-col items-start gap-8 pb-16 sm:pb-24 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="max-w-3xl text-[clamp(2.25rem,6vw,4.75rem)] leading-none">Start with one branch. Add the rest when you are ready.</h2>
                    <div className="flex flex-wrap gap-3"><Btn to={`${M}/order`} arrow>Order MultiStore</Btn><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn></div>
                </div>
            ) : null}
            <div className="grid grid-cols-2 gap-10 border-t border-ex-line pb-12 pt-12 md:grid-cols-4">
                <div className="col-span-2">
                    <Brand />
                    <p className="mt-4 text-ex-muted">Business management platform by</p>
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
    </footer>
);

const MultiStoreLayout = () => {
    const path = useLocation().pathname.replace(/\/$/, '');
    useEffect(() => {
        document.documentElement.classList.add('enitexa-site-scroll');
        return () => document.documentElement.classList.remove('enitexa-site-scroll');
    }, []);
    return (
        <div className="enitexa-root ms-site relative flex min-h-screen flex-col">
            <Header />
            <ScrollToSection />
            <main className="w-full min-w-0 flex-1 pt-[4.5rem]"><Outlet /></main>
            <Footer cta={!path.endsWith('/order')} />
        </div>
    );
};

export default MultiStoreLayout;
