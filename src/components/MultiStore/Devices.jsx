import React from 'react';

const BODY = '#0b1015';
const shadow = '0 24px 50px -22px rgba(20,32,43,0.55)';

export const Phone = ({ src, alt, className = '', children }) => (
    <div className={`overflow-hidden rounded-[1.1rem] border-4 sm:rounded-[1.6rem] sm:border-[6px] ${className}`} style={{ borderColor: BODY, boxShadow: shadow }}>
        {children || <img src={src} alt={alt} width="582" height="1188" loading="lazy" className="block h-auto w-full" />}
    </div>
);

export const Tablet = ({ src, alt, className = '' }) => (
    <div className={`overflow-hidden rounded-xl border-[6px] sm:rounded-2xl sm:border-[9px] ${className}`} style={{ borderColor: BODY, boxShadow: shadow }}>
        <img src={src} alt={alt} width="1400" height="1012" loading="lazy" className="block h-auto w-full" />
    </div>
);

export const Web = ({ src, alt, className = '', children }) => (
    <div className={`overflow-hidden rounded-lg sm:rounded-xl ${className}`} style={{ background: BODY, boxShadow: shadow }}>
        <div className="flex h-6 items-center gap-1.5 px-3 sm:h-8" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full" style={{ background: '#46525d' }} />)}</div>
        {children || <img src={src} alt={alt} width="1600" height="1000" loading="lazy" className="block h-auto w-full" />}
    </div>
);
