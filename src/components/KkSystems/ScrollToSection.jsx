import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the #section in the address, or to the top on a new page. */
const ScrollToSection = () => {
    const { pathname, hash, key } = useLocation();
    const again = hash ? key : ''; // the same #link clicked twice scrolls again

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
    }, [pathname, hash, again]);

    return null;
};

export default ScrollToSection;
