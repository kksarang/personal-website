import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';

const EMAIL = 'info.enitexa@gmail.com';
const PROJECT_TYPES = ['Mobile app', 'Web platform', 'SaaS product', 'ERP or operations system', 'Design or branding', 'Marketing', 'Something else'];

const Field = ({ label, optional = false, children }) => (
    <label className="block font-semibold">
        {label} {optional ? <span className="font-normal text-ex-faint">(optional)</span> : null}
        {children}
    </label>
);

export default function Contact() {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const type0 = PROJECT_TYPES.includes(params.get('type')) ? params.get('type') : PROJECT_TYPES[0];
    const [draft, setDraft] = useState(null);
    const [copied, setCopied] = useState(false);

    // The site is static, so the enquiry is handed to the visitor's own email app.
    const onSubmit = (event) => {
        event.preventDefault();
        const form = Object.fromEntries(new FormData(event.currentTarget));
        const body = [
            `Name: ${form.name}`,
            `Email: ${form.email}`,
            `Project type: ${form.type}`,
            form.budget ? `Budget: ${form.budget}` : undefined,
            form.timeline ? `Timeline: ${form.timeline}` : undefined,
            '',
            form.brief,
        ].filter((line) => line !== undefined).join('\n');
        setDraft(body);
        setCopied(false);
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`;
    };

    const copyDraft = async () => {
        try {
            await navigator.clipboard.writeText(draft);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <EnitexaPageShell
            title="Tell us what you need built"
            subtitle="A few lines is plenty. We will reply with questions, a rough plan and a timeline."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <form onSubmit={onSubmit} className="space-y-6 rounded-2xl bg-ex-surface p-5 sm:p-10 lg:col-span-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <Field label="Your name"><input className="ex-field font-normal" name="name" autoComplete="name" required /></Field>
                        <Field label="Email"><input className="ex-field font-normal" name="email" type="email" autoComplete="email" required /></Field>
                    </div>
                    <fieldset>
                        <legend className="font-semibold">What is it?</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {PROJECT_TYPES.map((type) => (
                                <label key={type} className="cursor-pointer">
                                    <input type="radio" name="type" value={type} defaultChecked={type === type0} className="peer sr-only" />
                                    <span className="block rounded-lg border border-ex-line px-4 py-2.5 peer-checked:border-ex-ink peer-checked:bg-ex-ink peer-checked:text-ex-bg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ex-accent">
                                        {type}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <div className="grid gap-6 sm:grid-cols-2">
                        <Field label="Budget" optional><input className="ex-field font-normal" name="budget" placeholder="$5k to $20k" /></Field>
                        <Field label="Timeline" optional><input className="ex-field font-normal" name="timeline" placeholder="8 weeks" /></Field>
                    </div>
                    <Field label="About the project">
                        <textarea className="ex-field font-normal" name="brief" rows={6} defaultValue={(params.get('brief') || '').slice(0, 1000)} required placeholder="What should it do, and who will use it?" />
                    </Field>
                    <div>
                        <button type="submit" className="ex-btn ex-btn--primary max-sm:w-full">Write the email</button>
                        <p className="mt-3 text-ex-muted">Opens your email app with everything filled in, ready to send.</p>
                    </div>
                    {draft ? (
                        <div role="status" className="rounded-xl bg-ex-surface-2 p-5">
                            <p className="font-semibold">Now press send in your email app.</p>
                            <p className="mt-1 text-ex-muted">
                                Nothing opened? Copy your message and send it to {EMAIL}.
                            </p>
                            <button type="button" onClick={copyDraft} className="ex-btn ex-btn--ghost ex-btn--sm mt-4">
                                {copied ? 'Copied' : 'Copy message'}
                            </button>
                        </div>
                    ) : null}
                </form>

                <aside className="space-y-8 lg:col-span-4">
                    <div>
                        <h2 className="text-xl">Email</h2>
                        <a href={`mailto:${EMAIL}`} className="ex-link mt-2 inline-block break-all text-lg">{EMAIL}</a>
                    </div>
                    <div>
                        <h2 className="text-xl">Phone</h2>
                        <a href="tel:+919995254290" className="ex-link mt-2 inline-block text-lg">+91 99952 54290</a>
                        <br />
                        <a href="https://wa.me/919995254290" target="_blank" rel="noreferrer" className="ex-link mt-3 inline-block text-lg">Chat on WhatsApp</a>
                    </div>
                    <div>
                        <h2 className="text-xl">Office</h2>
                        <p className="mt-2 text-lg text-ex-muted">Kakkanad, Kochi, India</p>
                    </div>
                </aside>
            </div>
        </EnitexaPageShell>
    );
}
