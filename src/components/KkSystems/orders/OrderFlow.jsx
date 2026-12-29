import React, { useState } from 'react';
import { flow } from '../../../data/ordersProduct';
import { PhoneFrame } from '../kit';

const INK = '#17212b';

const Side = ({ name, text, src, alt }) => (
    <div className="grid content-start gap-5 lg:grid-cols-[15.5rem_1fr] lg:items-center lg:gap-8">
        <PhoneFrame src={src} alt={alt} className="mx-auto w-full max-w-[15.5rem]" />
        <div>
            <h3 className="text-xl font-bold sm:text-2xl" style={{ color: '#ffb48a' }}>{name}</h3>
            <p className="mt-2 leading-snug sm:text-lg" style={{ color: '#fff' }}>{text}</p>
        </div>
    </div>
);

/** One order seen in both apps at the same moment. */
const OrderFlow = () => {
    const [at, setAt] = useState(0);
    const step = flow[at];
    return (
        <div className="overflow-hidden rounded-2xl p-4 sm:p-8" style={{ backgroundColor: INK }}>
            <div role="group" aria-label="Stages of an order" className="grid grid-cols-4 gap-1 sm:gap-2">
                {flow.map((s, i) => (
                    <button key={s.title} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="min-h-12 rounded-lg px-1 font-semibold max-sm:text-[0.9375rem]" style={i === at ? { background: '#fff', color: INK } : { background: '#24313d', color: '#dbe3ea' }}>
                        <span className="max-sm:hidden">{i + 1}. </span>{s.title}
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="mt-6 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-10">
                <Side name="Shop app" text={step.shop} src={step.shopShot} alt={`Shop app: ${step.title}`} />
                <Side name="Admin app" text={step.admin} src={step.adminShot} alt={`Admin app: ${step.title}`} />
            </div>
        </div>
    );
};

export default OrderFlow;
