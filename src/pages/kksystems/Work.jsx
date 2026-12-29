import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { workShots } from '../../data/enitexaShowcase';
import EnitexaPageShell from '../../components/KkSystems/EnitexaPageShell';
import ProjectVisual from '../../components/KkSystems/ProjectVisual';
import { SectionHead } from '../../components/KkSystems/kit';

const filters = ['All', 'Mobile', 'Web', 'Enterprise'];

export default function Work() {
    const navigate = useNavigate();
    const [repos, setRepos] = useState([]);
    const [loadingRepos, setLoadingRepos] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        let isMounted = true;

        fetch('https://api.github.com/users/kksarang/repos?sort=updated&per_page=8')
            .then((res) => res.json())
            .then((data) => {
                if (!isMounted) return;
                if (Array.isArray(data)) {
                    setRepos(data.filter((repo) => !repo.fork));
                }
            })
            .catch(() => {
                if (isMounted) setRepos([]);
            })
            .finally(() => {
                if (isMounted) setLoadingRepos(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    const filteredProjects = useMemo(() => {
        const visible = projects.filter((project) => !project.hidden);
        if (filter === 'All') return visible;

        return visible.filter((project) => {
            const category = (project.appDetails?.category || '').toLowerCase();
            const platform = (project.appDetails?.platform || '').toLowerCase();

            if (filter === 'Mobile') return platform.includes('android') || platform.includes('mobile') || category.includes('app');
            if (filter === 'Web') return platform.includes('web') || category.includes('web');
            if (filter === 'Enterprise') return category.includes('corporate') || category.includes('erp') || platform.includes('enterprise');
            return true;
        });
    }, [filter]);

    // Projects with real screens lead; the rest follow as a plain list.
    const pictured = filteredProjects.filter((p) => workShots[p.slug]);
    const listed = filteredProjects.filter((p) => !workShots[p.slug]);

    return (
        <EnitexaPageShell
            title="Work people use every day"
            subtitle="Mobile apps, web platforms and internal tools, built for clients in India, the Gulf and Canada."
            backLabel="Home"
            onBack={() => navigate('/enitexa.ai')}
        >
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                {filters.map((item) => (
                    <button
                        key={item}
                        type="button"
                        aria-pressed={filter === item}
                        onClick={() => setFilter(item)}
                        className={`ex-btn ex-btn--sm ${filter === item ? 'bg-ex-ink text-ex-bg' : 'ex-btn--ghost'}`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
                {pictured.map((project, i) => (
                    <Link
                        key={project.id}
                        to={`/enitexa.ai/work/${project.slug}`}
                        className={`group ${i === 0 && pictured.length % 2 === 1 ? 'md:col-span-2' : ''}`}
                    >
                        <ProjectVisual slug={project.slug} title={project.title} wide={i === 0 && pictured.length % 2 === 1} />
                        <h2 className="mt-5 text-2xl group-hover:text-ex-accent-text sm:text-3xl">{project.title}</h2>
                        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ex-muted">{project.description}</p>
                    </Link>
                ))}
            </div>

            {listed.length ? (
                <ul className={`border-t border-ex-line ${pictured.length ? 'mt-20' : ''}`}>
                    {listed.map((project) => (
                        <li key={project.id}>
                            <Link to={`/enitexa.ai/work/${project.slug}`} className="group grid gap-x-10 gap-y-2 border-b border-ex-line py-7 md:grid-cols-[1fr_1.4fr_auto]">
                                <h2 className="text-2xl leading-tight group-hover:text-ex-accent-text">{project.title}</h2>
                                <p className="text-ex-muted">{project.description}</p>
                                <ArrowUpRight className="hidden h-5 w-5 text-ex-faint group-hover:text-ex-accent-text md:block" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : null}
            {!filteredProjects.length ? <p className="mt-10 text-lg text-ex-muted">No public projects in this category yet.</p> : null}

            {loadingRepos || repos.length ? (
                <section className="pt-24 sm:pt-32">
                    <SectionHead title="Open source" text="Public repositories, straight from GitHub." />
                    {loadingRepos ? (
                        <p className="mt-10 text-ex-muted">Loading repositories…</p>
                    ) : (
                        <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-ex-line md:grid-cols-2">
                            {repos.slice(0, 6).map((repo) => (
                                <li key={repo.id} className="min-w-0 border-b border-ex-line">
                                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="group block py-5">
                                        <span className="flex items-center justify-between gap-4 font-semibold group-hover:text-ex-accent-text">
                                            <span className="truncate">{repo.name}</span>
                                            <span className="shrink-0 text-sm font-normal text-ex-faint">{repo.language}</span>
                                        </span>
                                        {repo.description ? <span className="mt-1 block text-ex-muted">{repo.description}</span> : null}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            ) : null}
        </EnitexaPageShell>
    );
}
