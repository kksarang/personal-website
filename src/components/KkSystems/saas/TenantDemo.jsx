import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { tenants } from '../../../data/saasGuide';

const Choice = ({ on, onClick, children }) => (
    <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-11 rounded-lg border px-4 text-left font-semibold ${on ? 'border-ex-ink bg-ex-ink text-ex-bg' : 'border-ex-line text-ex-ink hover:border-ex-ink'}`}>{children}</button>
);

/** Shows what multi-tenant means: one product, with name, data and plan changing per customer. */
const TenantDemo = () => {
    const [at, setAt] = useState(0);
    const [pro, setPro] = useState(false);
    const t = tenants[at];
    const line = { borderColor: '#dfe3e6' };

    return (
        <div className="grid gap-8 rounded-2xl bg-ex-surface p-5 sm:p-10 lg:grid-cols-[18rem_1fr] lg:gap-12">
            <div>
                <p className="font-semibold">Sign in as a company</p>
                <div className="mt-3 grid gap-2">{tenants.map((x, i) => <Choice key={x.id} on={i === at} onClick={() => setAt(i)}>{x.name}</Choice>)}</div>
                <p className="mt-7 font-semibold">Change its plan</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <Choice on={!pro} onClick={() => setPro(false)}>Starter</Choice>
                    <Choice on={pro} onClick={() => setPro(true)}>Pro</Choice>
                </div>
                <p className="mt-7 leading-relaxed text-ex-muted" aria-live="polite">
                    You are looking at {t.name} on the {pro ? 'Pro' : 'Starter'} plan. The software is the same for all three. Only the name, colours, data and plan change.
                </p>
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border text-[0.9375rem]" style={{ ...line, background: '#f8f9fa', color: '#17191b' }}>
                <div className="flex items-center justify-between gap-4 px-5 py-4" style={{ background: t.color, color: '#fff' }}>
                    <span className="text-lg font-bold">{t.name}</span><span>{pro ? 'Pro' : 'Starter'}</span>
                </div>
                <div className="space-y-4 p-4 sm:p-5">
                    <dl className="grid grid-cols-3 gap-2 sm:gap-3">{t.stats.map(([l, v]) => <div key={l} className="rounded-lg border p-3" style={{ ...line, background: '#fff' }}><dt style={{ color: '#50565e' }}>{l}</dt><dd className="text-lg font-bold sm:text-2xl">{v}</dd></div>)}</dl>
                    <div className="rounded-lg border" style={{ ...line, background: '#fff' }}>
                        <p className="px-4 py-3 font-bold">{t.noun}</p>
                        <ul>{t.rows.map(([a, b, c]) => <li key={a} className="grid grid-cols-[1.2fr_1.2fr_auto] items-center gap-3 border-t px-4 py-2.5" style={line}><b className="font-semibold">{a}</b><span style={{ color: '#50565e' }}>{b}</span><span className="rounded-md px-2 py-1 font-semibold" style={{ background: t.soft, color: t.color }}>{c}</span></li>)}</ul>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">{['Reports by month', 'More than one branch'].map((f) => (
                        <p key={f} className="flex min-h-14 items-center justify-between gap-3 rounded-lg border px-4 font-semibold" style={pro ? { borderColor: t.color, background: t.soft, color: t.color } : { ...line, color: '#50565e' }}>
                            {f}{pro ? <span>On</span> : <span className="flex items-center gap-1.5"><Lock className="h-4 w-4" aria-hidden="true" />Pro</span>}
                        </p>
                    ))}</div>
                    <p style={{ color: '#50565e' }}>Sample companies and data</p>
                </div>
            </div>
        </div>
    );
};

export default TenantDemo;
