import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus, Search } from 'lucide-react';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import { SectionHead } from '../../components/KkSystems/kit';
import { learningTopics } from '../../data/learning';
import { learningDetailsContent } from '../../data/learningCatalog';
import { allPracticeTemplates } from '../../data/learningPlayground';
import {
    INFOPARK_ORIGIN,
    careerRoadmaps,
    interviewGuides,
    learningPaths,
    tutorialGroups,
    tutorials,
} from '../../data/infoparkLearning';

const LESSON_COUNT = tutorials.reduce((sum, t) => sum + t.lessons.length, 0);
const tutorialById = Object.fromEntries(tutorials.map((t) => [t.id, t]));

const matches = (query, ...fields) => fields.some((field) => field?.toLowerCase().includes(query));

/** Link to InfoparkDaily, always in a new tab. */
const Out = ({ path, className = '', children }) => (
    <a href={`${INFOPARK_ORIGIN}${path}`} target="_blank" rel="noreferrer" className={className}>
        {children}
    </a>
);

const Chips = ({ label, options, value, onChange }) => (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => (
            <button
                key={option.id}
                type="button"
                aria-pressed={value === option.id}
                onClick={() => onChange(option.id)}
                className={`ex-btn ex-btn--sm ${value === option.id ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}
            >
                {option.title}
            </button>
        ))}
    </div>
);

const TutorialRow = ({ tutorial, forceOpen }) => (
    <details className="group border-b border-ex-line" open={forceOpen || undefined}>
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[0.8fr_1.4fr_0.9fr_auto] [&::-webkit-details-marker]:hidden">
            <h3 className="text-xl font-bold sm:text-2xl">{tutorial.title}</h3>
            <span className="text-ex-muted max-md:order-3 max-md:col-span-2">{tutorial.summary}</span>
            <span className="text-sm text-ex-faint max-md:order-4 max-md:col-span-2">
                {tutorial.lessons.length} {tutorial.lessons.length === 1 ? 'lesson' : 'lessons'}, {tutorial.level.toLowerCase()}
            </span>
            <Plus className="h-5 w-5 text-ex-accent-text transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
        </summary>
        <div className="pb-8">
            <ol className="grid gap-x-10 md:grid-cols-2">
                {tutorial.lessons.map((lesson, i) => (
                    <li key={lesson.path}>
                        <Out path={lesson.path} className="group/lesson flex gap-4 py-3">
                            <span className="w-5 shrink-0 text-right tabular-nums text-ex-faint">{i + 1}</span>
                            <span>
                                <span className="font-semibold group-hover/lesson:text-ex-accent-text">{lesson.title}</span>
                                <span className="block text-ex-muted">{lesson.summary}</span>
                            </span>
                        </Out>
                    </li>
                ))}
            </ol>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-ex-muted">
                <Out path={tutorial.path} className="ex-link inline-flex items-center gap-1.5">
                    Open the {tutorial.title} tutorial <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Out>
                {tutorial.format}
            </p>
        </div>
    </details>
);

export default function Learning() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [group, setGroup] = useState('all');
    const [field, setField] = useState('it');
    const query = search.trim().toLowerCase();

    // While searching, tutorials narrow to their matching lessons and the filters step aside.
    const shownTutorials = useMemo(() => {
        if (!query) return tutorials.filter((t) => group === 'all' || t.groups.includes(group));
        return tutorials
            .map((t) => (matches(query, t.title) ? t : { ...t, lessons: t.lessons.filter((l) => matches(query, l.title, l.summary)) }))
            .filter((t) => t.lessons.length);
    }, [query, group]);

    const shownTopics = learningTopics.filter((t) => !query || matches(query, t.title, t.description, ...(t.technologies || [])));
    const shownGuides = interviewGuides.filter((g) => !query || matches(query, g.title, g.summary));
    const shownRoadmaps = careerRoadmaps.filter((r) => (query ? matches(query, r.title, r.summary, r.category) : r.field === field));
    const nothing = !shownTutorials.length && !shownTopics.length && !shownGuides.length && !shownRoadmaps.length;
    const sectionGap = 'pt-20 sm:pt-28';

    return (
        <EnitexaPageShell
            title="Learn the skills IT teams hire for"
            subtitle={`${tutorials.length} free tutorials and ${LESSON_COUNT} short lessons from InfoparkDaily, plus our own in-depth guides, interview questions and career roadmaps.`}
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <label className="relative block max-w-2xl">
                <span className="sr-only">Search lessons, guides and roadmaps</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ex-faint" aria-hidden="true" />
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Try flexbox, SQL joins or aptitude"
                    className="ex-field !mt-0 !bg-ex-surface !py-4 !pl-12 text-lg"
                />
            </label>
            <p className="sr-only" role="status">{query && nothing ? 'No results' : ''}</p>
            {nothing ? <p className="pt-12 text-lg text-ex-muted">Nothing matches “{search}”. Try a broader word, such as “Java” or “testing”.</p> : null}

            {!query ? (
                <section className={sectionGap}>
                    <SectionHead title="Start from a goal" text="Each path lists its tutorials in the order to take them." />
                    <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {learningPaths.map((path) => {
                            const steps = path.tutorials.map((id) => tutorialById[id]);
                            return (
                                <article key={path.title} className="border-t-2 border-ex-ink pt-5">
                                    <h3 className="text-xl font-bold">{path.title}</h3>
                                    <p className="mt-1.5 text-ex-muted">{path.summary}</p>
                                    <ol className="mt-4">
                                        {steps.map((step, i) => (
                                            <li key={step.id}>
                                                <Out path={step.path} className="flex items-baseline justify-between gap-4 border-b border-ex-line py-2.5 font-semibold hover:text-ex-accent-text">
                                                    <span>{i + 1}. {step.title}</span>
                                                    <span className="text-sm font-normal text-ex-faint">{step.lessons.length} lessons</span>
                                                </Out>
                                            </li>
                                        ))}
                                    </ol>
                                </article>
                            );
                        })}
                    </div>
                </section>
            ) : null}

            {shownTutorials.length ? (
                <section id="tutorials" className={sectionGap}>
                    <SectionHead title="Tutorials" text={query ? undefined : 'Open one to see its lessons. They run on InfoparkDaily, free and without an account.'} />
                    {!query ? (
                        <div className="mt-8"><Chips label="Filter tutorials" options={tutorialGroups} value={group} onChange={setGroup} /></div>
                    ) : null}
                    <div className="mt-8 border-t border-ex-line">
                        {shownTutorials.map((t) => (
                            <TutorialRow key={`${t.id}-${Boolean(query)}`} tutorial={t} forceOpen={Boolean(query)} />
                        ))}
                    </div>
                </section>
            ) : null}

            {shownTopics.length ? (
                <section id="guides" className={sectionGap}>
                    <SectionHead title="In-depth guides by Enitexa.Ai" text={query ? undefined : 'Longer reads with modules, a roadmap, practice projects and interview questions.'} />
                    <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-ex-line md:grid-cols-2">
                        {shownTopics.map((topic) => {
                            const detail = learningDetailsContent[topic.slug];
                            return (
                                <li key={topic.slug} className="border-b border-ex-line">
                                    <Link to={`/enitexa.ai/learning/${topic.slug}`} className="group flex h-full items-start justify-between gap-6 py-6">
                                        <span>
                                            <span className="ex-display block text-xl font-bold group-hover:text-ex-accent-text">{topic.title}</span>
                                            <span className="mt-1.5 block text-ex-muted">{topic.description}</span>
                                            {detail ? <span className="mt-2 block text-sm text-ex-faint">{detail.readTime}, {detail.level?.toLowerCase()}</span> : null}
                                        </span>
                                        <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-ex-faint group-hover:text-ex-accent-text" aria-hidden="true" />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            ) : null}

            {!query ? (
                <section className="mt-20 rounded-2xl bg-ex-surface p-6 sm:mt-28 sm:p-12">
                    <SectionHead
                        title="Write code in your browser"
                        text="Pick a language and start from a working example."
                        action={<Link to="/enitexa.ai/learning/practice" className="ex-link">All practice templates</Link>}
                    />
                    <div className="mt-8 flex flex-wrap gap-2">
                        {allPracticeTemplates.map((template) => (
                            <Link key={template.key} to={`/enitexa.ai/learning/practice/live?template=${template.key}`} className="ex-btn ex-btn--ghost ex-btn--sm">
                                {template.title}
                            </Link>
                        ))}
                    </div>
                </section>
            ) : null}

            {shownGuides.length ? (
                <section id="interview" className={sectionGap}>
                    <SectionHead title="Interview questions" text={query ? undefined : 'Questions with detailed answers, grouped by the job you are applying for.'} />
                    <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-ex-line md:grid-cols-2">
                        {shownGuides.map((guide) => (
                            <li key={guide.path} className="border-b border-ex-line">
                                <Out path={guide.path} className="group flex gap-6 py-6">
                                    <span className="ex-display w-12 shrink-0 text-3xl font-bold tabular-nums text-ex-accent-text">{guide.count}</span>
                                    <span>
                                        <span className="block text-lg font-semibold group-hover:text-ex-accent-text">{guide.title}</span>
                                        <span className="mt-1 block text-ex-muted">{guide.summary}</span>
                                    </span>
                                </Out>
                            </li>
                        ))}
                    </ul>
                </section>
            ) : null}

            {shownRoadmaps.length ? (
                <section id="roadmaps" className={sectionGap}>
                    <SectionHead title="Career roadmaps" text={query ? undefined : 'What to learn, in what order, and roughly how long it takes.'} />
                    {!query ? (
                        <div className="mt-8">
                            <Chips
                                label="Filter roadmaps"
                                options={[{ id: 'it', title: 'IT careers' }, { id: 'nonit', title: 'Non-IT careers' }]}
                                value={field}
                                onChange={setField}
                            />
                        </div>
                    ) : null}
                    <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                        {shownRoadmaps.map((road) => (
                            <li key={road.path}>
                                <Out path={road.path} className="group block">
                                    <span className="block text-lg font-semibold group-hover:text-ex-accent-text">{road.title}</span>
                                    <span className="mt-1 block text-ex-muted">{road.summary}</span>
                                    <span className="mt-2 block text-sm text-ex-faint">{road.duration}, {road.level.toLowerCase()}</span>
                                </Out>
                            </li>
                        ))}
                    </ul>
                </section>
            ) : null}
        </EnitexaPageShell>
    );
}
