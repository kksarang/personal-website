import React, { useEffect, useState } from 'react';
import { Phone, Web } from '../../components/MultiStore/Devices';
import { Section } from '../../components/MultiStore/parts';
import { Btn, Container } from '../../components/KkSystems/kit';
import { M } from '../../data/multistore';

const TRY = [
    ['Send an order', 'In the Team app, tap New order. Add a few products, then Checkout and Place order.'],
    ['See it arrive', 'The Manager app shows an alert, and the order is under Pending.'],
    ['Start it', 'Tap Start order. The Team app now says In progress.'],
    ['See what to prepare', 'In the Manager app, open Total to prepare at the top of Orders.'],
    ['Look at your money', 'In the Manager app, open Dashboard, then Analytics. Costs and profit are only here, never in the Team app.'],
];

export default function Demo() {
    const [state, setState] = useState('idle');
    useEffect(() => {
        const ready = (e) => { if (e.origin === window.location.origin && e.data === 'multistore-demo-ready') setState('ready'); };
        window.addEventListener('message', ready);
        return () => window.removeEventListener('message', ready);
    }, []);

    return (
        <>
            <section className="ms-dark">
                <Container className="pb-16 pt-12 sm:pt-16">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                        <h1 className="max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">Use both apps right here</h1>
                        <p className="max-w-md text-lg text-ex-muted">These are the real apps with sample data for a grocery business. Send an order from the Team app and watch it arrive with the manager.</p>
                    </div>
                    <div className="mt-10 grid gap-12">
                        <div className="relative -mx-5 h-[min(52rem,calc(100svh-5rem))] min-h-[36rem] overflow-hidden sm:mx-0 sm:rounded-2xl" style={{ background: '#17212b' }}>
                            {state === 'idle' ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 px-5">
                                    <div className="flex w-full max-w-3xl items-end justify-center gap-5" aria-hidden="true"><div className="w-28 sm:w-44"><Phone src="/assets/multistore/flow-team-1.webp" alt="" /></div><div className="flex-1 max-sm:hidden"><Web src="/assets/multistore/web-orders.webp" alt="" /></div></div>
                                    <div className="text-center"><button type="button" onClick={() => setState('loading')} className="ex-btn ex-btn--primary">Open the two apps</button><p className="mt-3 text-ex-muted">Downloads about 7 MB. No sign-up.</p></div>
                                </div>
                            ) : <iframe src="/multistore-demo/index.html" title="Team app and Manager app, working demo with sample data" className="absolute inset-0 h-full w-full border-0" />}
                            {state === 'loading' ? <p role="status" className="absolute inset-x-0 bottom-6 text-center font-semibold">Opening. The first time can take a few seconds.</p> : null}
                        </div>
                        <div>
                            <h2 className="text-2xl">Try this</h2>
                            <ol className="mt-4 grid gap-x-6 md:grid-cols-5">{TRY.map(([name, text], i) => <li key={name} className="border-t border-ex-line py-4"><h3 className="text-lg font-bold">{i + 1}. {name}</h3><p className="mt-0.5 text-ex-muted">{text}</p></li>)}</ol>
                        </div>
                    </div>
                </Container>
            </section>
            <Section>
                <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div><h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-tight">See it with your own products</h2><p className="mt-2 max-w-2xl text-lg text-ex-muted">Send us ten products and your logo. We will show you the apps with your name on a call.</p></div>
                    <div className="flex shrink-0 flex-wrap gap-3"><a className="ex-btn ex-btn--primary" href={`https://wa.me/919995254290?text=${encodeURIComponent('I tried the MultiStore demo and would like to see it with my own products.')}`} target="_blank" rel="noreferrer">Ask on WhatsApp</a><Btn to={`${M}/pricing`} variant="ghost">See prices</Btn></div>
                </div>
            </Section>
        </>
    );
}
