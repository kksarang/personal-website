import React from 'react';
import { Phone, Web } from './Devices';

/** The Manager app on the web and the Team app on a phone, over the product's orange.
 *  The parent is `relative overflow-hidden`; the colour runs to its right edge. */
const HeroScreens = () => (
    <>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[15rem] sm:h-[22rem] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[34%]" style={{ background: '#ff6a2b' }} />
        <div className="relative pb-10 pl-[9%] lg:-mr-24 lg:pb-0 xl:-mr-32">
            <Web src="/assets/multistore/web-dashboard.webp" alt="Manager app on the web: sales, orders and best sellers" />
            <Phone src="/assets/multistore/flow-team-1.webp" alt="Team app on a phone: choosing products for an order" className="absolute -bottom-2 left-0 w-[25%] lg:-bottom-12" />
        </div>
    </>
);

export default HeroScreens;
