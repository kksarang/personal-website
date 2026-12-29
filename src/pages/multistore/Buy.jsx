import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Choice, PageTop, Section } from '../../components/MultiStore/parts';
import { BRAND } from '../../data/multistore';
import { activities, businessTypes, sectors } from '../../data/multistoreActivities';
import { billings, inr, payLinks, plans, quote } from '../../data/multistorePricing';

const EMAIL = 'info.enitexa@gmail.com';
const WHATSAPP = '919995254290';
const Field = ({ label, optional = false, children }) => <label className="block font-semibold">{label} {optional ? <span className="font-normal text-ex-faint">(optional)</span> : null}{children}</label>;

export default function Buy() {
    const [params] = useSearchParams();
    const pick = (list, key, fallback) => (list.some((x) => x.id === params.get(key)) ? params.get(key) : fallback);
    const [planId, setPlan] = useState(() => pick(plans, 'plan', 'starter'));
    const [billing, setBilling] = useState(() => pick(billings, 'pay', 'year'));
    const [withCms, setCms] = useState(params.get('cms') === '1' || (params.get('with') || '').split(',').includes('website'));
    const wanted = activities.filter((a) => (params.get('with') || '').split(',').includes(a.id));
    const kind = (businessTypes.find((k) => k.id === (params.get('for') || params.get('trade'))) || businessTypes[0]).name;
    const [sent, setSent] = useState(null);
    const [copied, setCopied] = useState(false);
    const sum = quote({ planId, billing, withCms });
    const payLink = withCms ? null : payLinks[`${planId}-${billing}`];
    const change = (set) => (value) => { set(value); setSent(null); };

    // The site is static, so the request goes through the visitor's own WhatsApp or email.
    const onSubmit = (event) => {
        event.preventDefault();
        const f = Object.fromEntries(new FormData(event.currentTarget));
        const text = [
            `${BRAND} order request`, '',
            `Plan: ${sum.plan.name}, up to ${sum.plan.shops} branches`,
            wanted.length ? `Activities: ${wanted.map((a) => a.name).join(', ')}` : null,
            `Payment: ${billings.find((b) => b.id === billing).label}`,
            `Website and CMS: ${withCms ? 'Yes' : 'No'}`,
            `${billing === 'once' ? 'Price' : 'First payment'}: ${inr(sum.first)} before tax`,
            sum.next ? `Then: ${inr(sum.next)} ${sum.unit}` : null, '',
            `Name: ${f.name}`, `Business: ${f.business}`, `Type: ${f.trade}`, `Branches now: ${f.shops}`, `Place: ${f.place}`, `Phone: ${f.phone}`,
            f.email ? `Email: ${f.email}` : null, f.note ? `Note: ${f.note}` : null,
        ].filter((l) => l !== null).join('\n');
        setSent(text);
        setCopied(false);
        if (event.nativeEvent.submitter?.value === 'email') window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${BRAND} order: ${f.business}`)}&body=${encodeURIComponent(text)}`;
        else window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    };

    return (
        <>
            <PageTop title="Order MultiStore" text="Choose a plan and tell us about your business. Nothing is paid on this page. We confirm everything in writing first." />
            <Section>
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                    <form onSubmit={onSubmit} className="space-y-10 lg:col-span-7">
                        <fieldset>
                            <legend className="ex-display text-2xl font-bold">1. Your plan</legend>
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                                {plans.map((p) => <button key={p.id} type="button" aria-pressed={p.id === planId} onClick={() => change(setPlan)(p.id)} className={`rounded-xl border-2 p-4 text-left ${p.id === planId ? 'border-ex-accent' : 'border-ex-line hover:border-ex-ink'}`}><b className="block text-xl">{p.name}</b><span className="text-ex-muted">Up to {p.shops} branches</span></button>)}
                            </div>
                            <div role="group" aria-label="How you pay" className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-ex-line p-1">{billings.map((b) => <Choice key={b.id} on={b.id === billing} onClick={() => change(setBilling)(b.id)}>{b.label}</Choice>)}</div>
                            <label className="mt-5 flex cursor-pointer items-center gap-3 text-lg font-semibold"><input type="checkbox" checked={withCms} onChange={(e) => change(setCms)(e.target.checked)} className="h-6 w-6" style={{ accentColor: 'var(--ex-accent)' }} />Add a website and CMS</label>
                        </fieldset>
                        <fieldset>
                            <legend className="ex-display text-2xl font-bold">2. Your business</legend>
                            <div className="mt-4 grid gap-5 sm:grid-cols-2">
                                <Field label="Your name"><input className="ex-field font-normal" name="name" autoComplete="name" required /></Field>
                                <Field label="Business name"><input className="ex-field font-normal" name="business" autoComplete="organization" required /></Field>
                                <Field label="Type of business"><select className="ex-field font-normal" name="trade" defaultValue={kind}>{sectors.map((s) => <optgroup key={s.name} label={s.name}>{s.list.map((b) => <option key={b.id}>{b.name}</option>)}</optgroup>)}</select></Field>
                                <Field label="Branches you have now"><input className="ex-field font-normal" name="shops" type="number" min="1" inputMode="numeric" required /></Field>
                                <Field label="Phone or WhatsApp"><input className="ex-field font-normal" name="phone" type="tel" autoComplete="tel" required /></Field>
                                <Field label="Town and country"><input className="ex-field font-normal" name="place" required /></Field>
                                <Field label="Email" optional><input className="ex-field font-normal" name="email" type="email" autoComplete="email" /></Field>
                            </div>
                            <div className="mt-5"><Field label="Anything we should know" optional><textarea className="ex-field font-normal" name="note" rows={3} placeholder="How do you run this today?" /></Field></div>
                        </fieldset>
                        <div>
                            <div className="flex flex-wrap gap-3"><button type="submit" value="whatsapp" className="ex-btn ex-btn--primary max-sm:w-full">Send on WhatsApp</button><button type="submit" value="email" className="ex-btn ex-btn--ghost max-sm:w-full">Send by email</button></div>
                            <p className="mt-3 text-ex-muted">Opens WhatsApp or your email app with the request filled in. Press send there.</p>
                        </div>
                        {sent ? (
                            <div role="status" className="rounded-xl bg-ex-surface p-5">
                                <p className="text-lg font-bold">One step left: press send in WhatsApp or email.</p>
                                <p className="mt-1 text-ex-muted">Nothing opened? Copy the request and send it to +91 99952 54290.</p>
                                <button type="button" onClick={() => navigator.clipboard.writeText(sent).then(() => setCopied(true), () => setCopied(false))} className="ex-btn ex-btn--ghost ex-btn--sm mt-4">{copied ? 'Copied' : 'Copy the request'}</button>
                            </div>
                        ) : null}
                    </form>
                    <aside className="lg:col-span-5">
                        <div className="ms-dark rounded-2xl p-6 sm:p-8 lg:sticky lg:top-28" aria-live="polite">
                            <h2 className="text-2xl">Your order</h2>
                            <dl className="mt-4 border-t border-ex-line">{sum.lines.map(([label, amount]) => <div key={label} className="flex justify-between gap-6 border-b border-ex-line py-3.5 text-lg"><dt>{label}</dt><dd className="font-semibold tabular-nums">{inr(amount)}</dd></div>)}</dl>
                            <p className="mt-6 text-lg text-ex-muted">{billing === 'once' ? 'You pay once' : 'First payment'}</p>
                            <p className="ex-display text-5xl font-bold tabular-nums">{inr(sum.first)}</p>
                            <p className="mt-2 text-lg text-ex-muted">{sum.next ? `Then ${inr(sum.next)} ${sum.unit}` : 'Hosting is billed to you by the cloud provider'}</p>
                            <p className="mt-1 text-ex-muted">Taxes are extra where they apply.</p>
                            {wanted.length ? <div className="mt-6 border-t border-ex-line pt-5"><h3 className="text-lg font-bold">Activities you chose</h3><p className="mt-1 text-ex-muted">{wanted.map((a) => a.name).join(', ')}</p>{wanted.some((a) => a.status === 'order' && !['website', 'pos'].includes(a.id)) ? <p className="mt-3">Some of these are built for you and are not in this price. We send a fixed price and a date before you pay.</p> : null}</div> : null}
                            {payLink ? <a href={payLink} target="_blank" rel="noreferrer" className="ex-btn ex-btn--primary mt-6 w-full">Pay now</a> : null}
                        </div>
                    </aside>
                </div>
            </Section>
        </>
    );
}
