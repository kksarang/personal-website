import React from 'react';
import { Plus } from 'lucide-react';
import { Container } from './kit';

const faqData = [
    {
        question: "What kind of businesses does Enitexa.Ai work with?",
        answer: "We partner with startups, agencies, non-technical businesses, and enterprise teams that need digital systems, applications, automation, branding, or growth infrastructure."
    },
    {
        question: "Do we need an internal tech team before starting?",
        answer: "No. Enitexa.Ai can act as your external innovation and execution team, handling discovery, design, engineering, launch, and optimization with clear governance."
    },
    {
        question: "Can Enitexa.Ai handle both technology and growth services?",
        answer: "Yes. We support product engineering plus digital growth capabilities including branding, SEO, campaign systems, and conversion-focused optimization."
    },
    {
        question: "How do you keep projects professional and predictable?",
        answer: "Every engagement follows milestone planning, sprint reviews, QA checkpoints, architecture governance, and transparent status reporting."
    },
    {
        question: "Can you modernize an existing product or broken project?",
        answer: "Absolutely. We take over existing codebases, improve architecture and UX, fix performance issues, and move products toward scalable and maintainable standards."
    },
    {
        question: "Do you provide post-launch support and growth planning?",
        answer: "Yes. We provide ongoing support, analytics review, performance optimization, and strategic roadmap guidance after launch."
    }
];

const FAQ = () => {
    // SEO Schema Markup Generation
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqData.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <section className="py-20 sm:py-28">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05] lg:col-span-4">Before you get in touch</h2>
                <div className="border-t border-ex-line lg:col-span-8">
                    {faqData.map((faq) => (
                        <details key={faq.question} className="group border-b border-ex-line">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                                {faq.question}
                                <Plus className="h-5 w-5 shrink-0 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                            </summary>
                            <p className="max-w-2xl pb-6 leading-relaxed text-ex-muted">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default FAQ;
