import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import EnitexaMark from './EnitexaMark';
import { Btn } from './kit';

const NAV_LINKS = [
    { title: 'Services', href: '/enitexa.ai/services' },
    { title: 'Products', href: '/enitexa.ai/products' },
    { title: 'Work', href: '/enitexa.ai/work' },
    { title: 'About', href: '/enitexa.ai/about' },
    { title: 'Learning', href: '/enitexa.ai/learning' },
];

const KksystemsNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const scrollTickingRef = useRef(false);
    const [isDark, setIsDark] = useState(() => {
        if (localStorage.getItem('enitexa-theme')) {
            return localStorage.getItem('enitexa-theme') === 'dark';
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });
    const location = useLocation();

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('enitexa-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('enitexa-theme', 'light');
        }
    }, [isDark]);

    useEffect(() => {
        const onScroll = () => {
            if (scrollTickingRef.current) return;
            scrollTickingRef.current = true;
            requestAnimationFrame(() => {
                setIsScrolled(window.scrollY > 18);
                scrollTickingRef.current = false;
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useLockBodyScroll(isOpen);

    useEffect(() => {
        const onResize = () => {
            if (window.matchMedia('(min-width: 1024px)').matches) setIsOpen(false);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const isActive = (href) => location.pathname === href || location.pathname.startsWith(`${href}/`);
    const close = () => setIsOpen(false);
    const iconBtn = 'flex h-11 w-11 items-center justify-center rounded-lg text-ex-muted hover:text-ex-ink';

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b bg-ex-bg pt-[env(safe-area-inset-top,0px)] transition-colors duration-200 ${
                isScrolled || isOpen ? 'border-ex-line' : 'border-transparent'
            }`}
        >
            <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-[82rem] items-center gap-4 px-5 lg:gap-10 sm:px-8">
                <Link to="/enitexa.ai" onClick={close} aria-label="Enitexa.Ai home" className="shrink-0">
                    <EnitexaMark height={26} />
                </Link>

                <div className="hidden items-center gap-8 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            aria-current={isActive(link.href) ? 'page' : undefined}
                            className={`border-b-2 py-1 font-medium ${
                                isActive(link.href) ? 'border-ex-accent text-ex-ink' : 'border-transparent text-ex-muted hover:text-ex-ink'
                            }`}
                        >
                            {link.title}
                        </Link>
                    ))}
                </div>

                <div className="ml-auto flex items-center gap-1 sm:gap-2">
                    <button type="button" onClick={() => setIsDark(!isDark)} className={`${iconBtn} max-sm:hidden`} aria-label={isDark ? 'Use light theme' : 'Use dark theme'}>
                        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>
                    <Btn to="/enitexa.ai/contact" size="sm">Start a project</Btn>
                    <button type="button" onClick={() => setIsOpen(!isOpen)} className={`${iconBtn} lg:hidden`} aria-expanded={isOpen} aria-label={isOpen ? 'Close menu' : 'Open menu'}>
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </nav>

            {isOpen && (
                <div className="enitexa-contained-scroll h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ex-bg px-5 pb-10 pt-4 sm:px-8 lg:hidden">
                    {NAV_LINKS.map((link) => (
                        <Link key={link.href} to={link.href} onClick={close} className="ex-display block border-b border-ex-line py-4 text-3xl font-bold">
                            {link.title}
                        </Link>
                    ))}
                    <button type="button" onClick={() => setIsDark(!isDark)} className="mt-6 inline-flex min-h-11 items-center gap-3 font-medium text-ex-muted sm:hidden">
                        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        {isDark ? 'Use light theme' : 'Use dark theme'}
                    </button>
                </div>
            )}
        </header>
    );
};

export default KksystemsNavbar;
