import React from 'react';
import AppScreens from '../../components/KkSystems/cleanso/AppScreens';
import ConsoleDemo from '../../components/KkSystems/cleanso/ConsoleDemo';
import SectionTabs from '../../components/KkSystems/SectionTabs';
import Payoff from '../../components/MultiStore/Payoff';
import { PageTop, Section } from '../../components/MultiStore/parts';
import { payoff } from '../../data/cleanso';
import { Btn, CheckList } from '../../components/KkSystems/kit';
import { appGains, C, customerScreens, modules, riderScreens } from '../../data/cleanso';

const TABS = [{ id: 'customer', label: 'Customer app' }, { id: 'rider', label: 'Rider app' }, { id: 'store', label: 'Store console' }];
const TITLES = { customer: 'Customers book from home', rider: 'Riders know the next stop', store: 'The store sees every order' };
const VIEWS = { customer: <AppScreens screens={customerScreens} />, rider: <AppScreens screens={riderScreens} />, store: <ConsoleDemo /> };

export default function Apps() {
    return (
        <>
            <PageTop title="Three apps. One order between them." text="Look at every screen of the customer and rider apps, then click through the store console.">
                <Btn to={`${C}/counter`} arrow>Make a laundry bill</Btn>
            </PageTop>
            <SectionTabs items={TABS} base={`${C}/apps`} label="Apps" className="" />
            {TABS.map(({ id }) => {
                const app = modules.find((m) => m.id === id);
                return (
                    <Section key={id} id={id}>
                        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                            <div><h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">{TITLES[id]}</h2><p className="mt-4 text-lg leading-relaxed text-ex-muted">{app.text}</p><p className="mt-5 border-l-4 border-ex-accent pl-4 text-xl font-semibold leading-snug">{appGains[id]}</p><p className="mt-4 text-xl font-bold text-ex-accent-text">{app.name}, {app.price}</p></div>
                            <CheckList items={app.features} className="text-lg sm:columns-2 sm:gap-8 [&>li]:break-inside-avoid" />
                        </div>
                        <div className="mt-10">{VIEWS[id]}</div>
                    </Section>
                );
            })}
            <Payoff title="What connected apps earn for you" items={payoff.apps} link={[`${C}/pricing`, 'See what it costs']} note="All three apps work together in the full bundle, ₹30,000 a year." />
        </>
    );
}
