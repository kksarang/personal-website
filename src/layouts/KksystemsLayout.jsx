import React, { useEffect } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import Lenis from 'lenis';
import KksystemsNavbar from '../components/KkSystems/KksystemsNavbar';
import EnitexaMark from '../components/KkSystems/EnitexaMark';
import { Btn, Container } from '../components/KkSystems/kit';

const ScrollToSection = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const raw = hash.replace('#', '').trim();
            if (!raw) return;
            const element = document.getElementById(raw);
            const apply = () => {
                if (!element) return;
                const headerReserve =
                    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches ? 104 : 96;
                const y = element.getBoundingClientRect().top + window.scrollY - headerReserve;
                if (window.__lenis) {
                    window.__lenis.scrollTo(Math.max(0, y), { immediate: true });
                } else {
                    window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
                }
            };
            requestAnimationFrame(() => requestAnimationFrame(apply));
        } else if (window.__lenis) {
            window.__lenis.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
    }, [pathname, hash]);

    return null;
};

/* App-like routes (dashboards/demos) keep native scrolling for nested panes */
const isAppRoute = (pathname) =>
    pathname.startsWith('/enitexa.ai/erp') || pathname.includes('/saas/demo') || pathname.includes('/learning/practice');

const useSmoothScroll = (enabled) => {
    useEffect(() => {
        if (!enabled) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        window.__lenis = lenis;

        let raf;
        const loop = (time) => {
            lenis.raf(time);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            delete window.__lenis;
        };
    }, [enabled]);
};

const FOOTER_LINKS = [
    {
        title: 'Company',
        links: [
            { label: 'About', to: '/enitexa.ai/about' },
            { label: 'How we work', to: '/enitexa.ai/core-enitexa' },
            { label: 'Work', to: '/enitexa.ai/work' },
            { label: 'Learning', to: '/enitexa.ai/learning' },
        ],
    },
    {
        title: 'Products',
        links: [
            { label: 'Shop and Admin apps', to: '/enitexa.ai/products/orders' },
            { label: 'ERP', to: '/enitexa.ai/solutions/erp' },
            { label: 'Cleanso', to: '/enitexa.ai/cleanso' },
            { label: 'Bakery system', to: '/enitexa.ai/products/bakery' },
            { label: 'SaaS platform', to: '/enitexa.ai/saas' },
            { label: 'All products', to: '/enitexa.ai/products' },
        ],
    },
    {
        title: 'Services',
        links: [
            { label: 'SaaS development', to: '/enitexa.ai/services/saas-product-development' },
            { label: 'Mobile apps', to: '/enitexa.ai/services/mobile-app-development' },
            { label: 'Websites', to: '/enitexa.ai/services/website-development' },
            { label: 'UI and UX design', to: '/enitexa.ai/services/ui-ux-design' },
            { label: 'SEO', to: '/enitexa.ai/services/seo-services' },
            { label: 'All services', to: '/enitexa.ai/services' },
        ],
    },
];

const EnitexaFooter = ({ showCta }) => (
    <footer className="enitexa-saas-shell-dark relative z-10">
        <Container className="pb-8 pt-16 sm:pt-20">
            {showCta ? (
                <div className="flex flex-col items-start gap-8 pb-16 sm:pb-20 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="max-w-3xl text-[clamp(2.25rem,6vw,4.75rem)] leading-none">Tell us what you need built.</h2>
                    <Btn to="/enitexa.ai/contact" arrow>Start a project</Btn>
                </div>
            ) : null}
            <div className={`grid grid-cols-2 gap-10 pb-12 md:grid-cols-5 ${showCta ? 'border-t border-ex-line pt-12' : ''}`}>
                <div className="col-span-2">
                    <EnitexaMark height={28} tone="light" />
                    <address className="mt-5 space-y-1.5 not-italic text-ex-muted">
                        <a className="block w-fit hover:text-ex-ink" href="mailto:info.enitexa@gmail.com">info.enitexa@gmail.com</a>
                        <a className="block w-fit hover:text-ex-ink" href="tel:+919995254290">+91 99952 54290</a>
                        <a className="block w-fit hover:text-ex-ink" href="https://wa.me/919995254290" target="_blank" rel="noreferrer">WhatsApp</a>
                        <span className="block">Kakkanad, Kochi, India</span>
                    </address>
                </div>
                {FOOTER_LINKS.map((col) => (
                    <nav key={col.title} aria-label={col.title}>
                        <p className="font-semibold">{col.title}</p>
                        <ul className="mt-4 space-y-2.5">
                            {col.links.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-ex-muted hover:text-ex-ink">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <p className="border-t border-ex-line pt-6 text-sm text-ex-faint">© {new Date().getFullYear()} Enitexa.Ai</p>
        </Container>
    </footer>
);

const KksystemsLayout = () => {
    const { pathname } = useLocation();
    const appRoute = isAppRoute(pathname);
    useSmoothScroll(!appRoute);

    useEffect(() => {
        document.documentElement.classList.add('enitexa-site-scroll');
        return () => document.documentElement.classList.remove('enitexa-site-scroll');
    }, []);

    return (
        <div className="enitexa-root relative flex min-h-screen flex-col">
            {!appRoute && <KksystemsNavbar />}
            {!appRoute && <ScrollToSection />}
            <main className="relative min-h-0 w-full min-w-0 flex-1">
                <Outlet />
            </main>
            {!appRoute && pathname !== '/enitexa.ai/ai' && (
                <EnitexaFooter showCta={!pathname.startsWith('/enitexa.ai/contact')} />
            )}
        </div>
    );
};

export default KksystemsLayout;
