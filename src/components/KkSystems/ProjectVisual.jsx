import React from 'react';
import { workShots } from '../../data/enitexaShowcase';
import { BrowserFrame, PhoneFrame } from './kit';

/** Coloured panel holding a project's real screens. Renders nothing without captures. */
const ProjectVisual = ({ slug, title, wide = false }) => {
    const shot = workShots[slug];
    if (!shot) return null;
    const height = wide ? 'h-[15rem] sm:h-[26rem] lg:h-[34rem]' : 'h-[15rem] sm:h-[22rem]';

    if (shot.phones) {
        return (
            <div className={`flex justify-center gap-5 overflow-hidden rounded-2xl px-6 pt-8 sm:gap-8 sm:pt-12 ${height}`} style={{ backgroundColor: shot.color }}>
                {shot.phones.map((src, i) => (
                    <div key={src} className={`w-32 shrink-0 sm:w-48 ${i ? 'mt-8 sm:mt-14' : ''}`}>
                        <PhoneFrame src={src} alt={`${title} app, screen ${i + 1}`} />
                    </div>
                ))}
            </div>
        );
    }
    if (shot.image) {
        return (
            <div className={`overflow-hidden rounded-2xl ${height}`}>
                <img src={shot.image} alt={`${title} screen`} loading="lazy" className="h-full w-full object-cover object-right" />
            </div>
        );
    }
    return (
        <div className={`relative overflow-hidden rounded-2xl px-6 pt-8 sm:px-10 sm:pt-12 ${height}`} style={{ backgroundColor: shot.color }}>
            <BrowserFrame src={shot.desktop} alt={`${title} on desktop`} url={title} className={wide ? 'mr-12 sm:mr-40' : 'mr-10 sm:mr-20'} />
            <div className={`absolute right-5 top-16 sm:right-8 sm:top-24 ${wide ? 'w-24 sm:w-56' : 'w-24 sm:w-36'}`}>
                <PhoneFrame src={shot.mobile} alt={`${title} on a phone`} />
            </div>
        </div>
    );
};

export default ProjectVisual;
