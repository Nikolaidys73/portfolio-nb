import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type GitHubRepo = {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    topics?: string[];
    language: string | null;
    fork: boolean;
    updated_at: string;
};

const languageColor: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    'C#': '#178600',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Go: '#00ADD8',
    Java: '#b07219',
};

const GitHubProjects = () => {
    const [repos, setRepos] = useState<GitHubRepo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchRepos = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(
                    'https://api.github.com/users/Nikolaidys73/repos?sort=updated&direction=desc&per_page=30',
                    { signal: controller.signal },
                );
                const data: unknown = await response.json();
                if (!response.ok || !Array.isArray(data)) {
                    throw new Error('unavailable');
                }
                const next = (data as GitHubRepo[]).filter((repo) => !repo.fork).slice(0, 6);
                setRepos(next);
            } catch (err) {
                if (err instanceof DOMException && err.name === 'AbortError') return;
                setError('No se pudieron cargar los proyectos.');
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        void fetchRepos();
        return () => controller.abort();
    }, [attempt]);

    return (
        <section id="proyectos" className="py-16 md:py-24">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="text-[11px] font-medium tracking-[0.28em] text-pink-300/80 uppercase">Trabajo</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">Repositorios recientes</h2>
                </div>
                <a
                    href="https://github.com/Nikolaidys73"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                    github.com/Nikolaidys73
                </a>
            </div>

            {loading && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div key={index} className="h-48 animate-pulse rounded-2xl border border-white/8 bg-white/[0.03]" />
                    ))}
                </div>
            )}

            {!loading && error && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-12 text-center">
                    <p className="text-slate-300">{error}</p>
                    <button
                        type="button"
                        onClick={() => setAttempt((value) => value + 1)}
                        className="mt-5 rounded-full border border-white/15 px-5 py-2 text-sm text-white transition-colors hover:border-pink-300/50"
                    >
                        Intentar de nuevo
                    </button>
                </div>
            )}

            {!loading && !error && repos.length === 0 && (
                <div className="rounded-2xl border border-white/10 px-6 py-12 text-center text-slate-400">
                    Todavía no hay repositorios públicos para mostrar.
                </div>
            )}

            {!loading && !error && repos.length > 0 && (
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
                    }}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                    {repos.map((repo) => (
                        <motion.a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variants={{
                                hidden: { opacity: 0, y: 16 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                            }}
                            className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-pink-300/40 hover:bg-white/[0.06]"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-lg font-semibold tracking-tight break-words text-white transition-colors group-hover:text-pink-100">
                                    {repo.name}
                                </h3>
                                <span className="text-slate-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-pink-200" aria-hidden="true">
                                    ↗
                                </span>
                            </div>
                            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                                {repo.description || 'Sin descripción disponible.'}
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-2">
                                {repo.language && (
                                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                                        <span
                                            className="h-1.5 w-1.5 rounded-full"
                                            style={{ backgroundColor: languageColor[repo.language] ?? '#c4b5fd' }}
                                        />
                                        {repo.language}
                                    </span>
                                )}
                                {repo.topics?.slice(0, 2).map((topic) => (
                                    <span key={topic} className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                                        {topic}
                                    </span>
                                ))}
                                <span className="ml-auto text-xs text-slate-600">{new Date(repo.updated_at).getFullYear()}</span>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>
            )}
        </section>
    );
};

export default GitHubProjects;
