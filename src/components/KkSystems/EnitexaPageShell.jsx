import React from 'react';
import { ArrowLeft } from 'lucide-react';

/** @param {'standard' | 'toolbar'} props.shellHeader — toolbar = back/actions only for full-page marketing heroes */
/** @param {'default' | 'saas-dark'} props.variant — saas-dark keeps correct dark backdrop in site light theme */
const EnitexaPageShell = ({
    title,
    subtitle,
    backLabel = 'Back',
    onBack,
    actions,
    children,
    shellHeader = 'standard',
    /** Use dark SaaS chrome that survives Enitexa.Ai light-mode background overrides */
    variant = 'default',
}) => {
    const toolbarRow = (
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-10 items-center gap-2 text-[0.9375rem] font-medium text-ex-muted hover:text-ex-ink"
            >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {backLabel}
            </button>
            {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
    );
    const surface = variant === 'saas-dark' ? 'enitexa-saas-shell-dark' : 'enitexa-page';

    return (
        <div className={`relative min-h-screen overflow-x-clip pb-20 pt-24 text-ex-ink sm:pb-28 sm:pt-28 ${surface}`}>
            <div className="mx-auto w-full min-w-0 max-w-[82rem] px-5 sm:px-8">
                {toolbarRow}
                {shellHeader === 'standard' ? (
                    <header className="pb-12 pt-10 sm:pb-16 sm:pt-14">
                        <h1 className="max-w-4xl text-[clamp(2.25rem,5.6vw,4.25rem)] leading-[1.02]">{title}</h1>
                        {subtitle ? (
                            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ex-muted sm:text-xl">{subtitle}</p>
                        ) : null}
                    </header>
                ) : null}
                <div className={shellHeader === 'standard' ? 'min-w-0' : 'mt-6 min-w-0'}>{children}</div>
            </div>
        </div>
    );
};

export default EnitexaPageShell;
