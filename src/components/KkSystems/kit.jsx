import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export const Container = ({ className = '', children }) => (
    <div className={`mx-auto w-full max-w-[82rem] px-5 sm:px-8 ${className}`}>{children}</div>
);

export const Btn = ({ to, variant = 'primary', size, arrow = false, className = '', children }) => (
    <Link to={to} className={`ex-btn ex-btn--${variant} ${size === 'sm' ? 'ex-btn--sm' : ''} ${className}`}>
        {children}
        {arrow ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
    </Link>
);

export const SectionHead = ({ title, text, action, className = '' }) => (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12 ${className}`}>
        <div className="max-w-2xl">
            <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{title}</h2>
            {text ? <p className="mt-4 text-lg leading-relaxed text-ex-muted">{text}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
    </div>
);

export const CheckList = ({ items, className = '' }) => (
    <ul className={`space-y-2.5 ${className}`}>
        {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-ex-ink">
                <Check className="mt-1 h-4 w-4 shrink-0 text-ex-accent-text" aria-hidden="true" />
                <span>{item}</span>
            </li>
        ))}
    </ul>
);

export const BrowserFrame = ({ src, alt, url, eager = false, className = '' }) => (
    <div className={`overflow-hidden rounded-xl ring-1 ring-ex-line shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] ${className}`} style={{ backgroundColor: '#1b1d1f' }}>
        <div className="flex h-8 items-center px-4 text-xs sm:h-9" style={{ color: '#b4babf' }}>
            <span className="truncate">{url}</span>
        </div>
        <img src={src} alt={alt} width="1440" height="900" loading={eager ? 'eager' : 'lazy'} className="block aspect-[16/10] h-auto w-full object-cover object-top" />
    </div>
);

export const PhoneFrame = ({ src, alt, className = '' }) => (
    <div className={`overflow-hidden rounded-[1.6rem] border-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${className}`} style={{ borderColor: '#1b1d1f' }}>
        <img src={src} alt={alt} width="390" height="800" className="block aspect-[39/80] h-auto w-full object-cover object-top" />
    </div>
);
