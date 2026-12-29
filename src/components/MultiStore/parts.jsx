import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '../KkSystems/kit';

/** Opening of an inner page. */
export const PageTop = ({ title, text, picture, children }) => (
    <header className="ms-dark">
        <Container className={`pb-12 pt-12 sm:pb-20 sm:pt-20 ${picture ? 'grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]' : ''}`}>
            <div>
            <h1 className="max-w-4xl text-[clamp(2.25rem,5.6vw,4.25rem)] leading-[1.02]">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ex-muted sm:text-xl">{text}</p>
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
            </div>
            {picture}
        </Container>
    </header>
);

/** Sections alternate white and pale blue by themselves; `dark` makes one navy. */
export const Section = ({ id, dark = false, children }) => (
    <section id={id} className={`ms-sec scroll-mt-[4.5rem] py-14 sm:py-20 ${dark ? 'ms-dark' : ''}`}><Container>{children}</Container></section>
);

export const Faqs = ({ items }) => (
    <div className="border-t-2 border-ex-ink">
        {items.map(([q, a]) => (
            <details key={q} className="group border-b border-ex-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 shrink-0 text-ex-muted transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
                <p className="max-w-2xl pb-6 text-lg leading-relaxed text-ex-muted">{a}</p>
            </details>
        ))}
    </div>
);

export const Choice = ({ on, onClick, children, className = '' }) => (
    <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-12 rounded-lg px-4 font-semibold ${on ? 'bg-ex-ink text-ex-bg' : 'text-ex-muted hover:text-ex-ink'} ${className}`}>{children}</button>
);
