import React from 'react';
import { Phone, Web } from './Devices';

const OURS = { color: '#ff6a2b', web: ['/assets/multistore/web-dashboard.webp', 'Manager app on the web: sales, orders and best sellers'], phone: ['/assets/multistore/flow-team-1.webp', 'Team app on a phone: choosing products for an order'] };

/** A wide screen and a phone over the product's own colour. MultiStore's screens unless others are given.
 *  The parent is `relative overflow-hidden`; the colour runs to its right edge. */
const HeroScreens = ({ color = OURS.color, web = OURS.web, phone = OURS.phone }) => (
    <>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[15rem] sm:h-[22rem] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[34%]" style={{ background: color }} />
        <div className="relative pb-10 pl-[20%] lg:-mr-24 lg:pb-0 xl:-mr-32">
            <Web src={web[0]} alt={web[1]} />
            <Phone src={phone[0]} alt={phone[1]} className="absolute -bottom-2 left-0 w-[23%] lg:-bottom-12" />
        </div>
    </>
);

export default HeroScreens;
