import { useMemo, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";
import { projectFilters, projectList } from "../../../data/index.js";
import {
    getYouTubeEmbedUrl,
    getYouTubeId,
    isValidUrl,
} from "../../../utils/media.js";

const ProjectsPanel = () => {
    const [filter, setFilter] = useState("all");
    const [playingId, setPlayingId] = useState(null);

    const filtered = useMemo(
        () =>
            filter === "all"
                ? projectList
                : projectList.filter((p) => p.type === filter),
        [filter]
    );

    return (
        <div className="panel-enter flex h-full min-h-0 flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                        Projects
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                        Selected Work.
                    </h2>
                </div>

                <div className="flex items-center gap-4 text-xs">
                    {projectFilters.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setFilter(tab.id);
                                setPlayingId(null);
                            }}
                            className={`border-b pb-0.5 transition ${
                                filter === tab.id
                                    ? "border-accent font-medium text-ink"
                                    : "border-transparent text-ink-subtle hover:text-ink"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div
                className="grid min-h-0 flex-1 grid-cols-1 gap-x-6 gap-y-7 overflow-y-auto pr-2 sm:grid-cols-2"
                data-allow-scroll="true"
            >
                {filtered.map((project) => {
                    const ytId = getYouTubeId(project.youtube);
                    const hasGithub = isValidUrl(project.github);
                    const hasLive = isValidUrl(project.liveUrl);
                    const isPlaying = playingId === project.id;

                    return (
                        <article
                            key={project.id}
                            className="flex flex-col border-b border-line pb-5"
                        >
                            {ytId && (
                                <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-surface">
                                    {isPlaying ? (
                                        <iframe
                                            className="h-full w-full"
                                            src={getYouTubeEmbedUrl(project.youtube)}
                                            title={`${project.name} demo`}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => setPlayingId(project.id)}
                                            aria-label={`Play ${project.name} demo`}
                                            className="group relative h-full w-full"
                                        >
                                            <img
                                                src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                                                alt={`${project.name} preview`}
                                                loading="lazy"
                                                className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                                            />
                                            <div className="absolute inset-0 bg-black/25" />
                                            <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-black/60 text-white backdrop-blur-sm transition group-hover:scale-105">
                                                <FaPlay className="ml-0.5 text-[10px]" />
                                            </span>
                                        </button>
                                    )}
                                </div>
                            )}

                            <div className="mt-3 flex items-baseline justify-between gap-2">
                                <h3 className="text-[15px] font-semibold text-ink">
                                    {project.name}
                                </h3>
                                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                                    {project.type}
                                </span>
                            </div>

                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                                {project.description}
                            </p>

                            {project.skills?.length > 0 && (
                                <p className="mt-2 font-mono text-[10.5px] text-ink-subtle">
                                    {project.skills.slice(0, 4).join(" · ")}
                                </p>
                            )}

                            {(hasGithub || hasLive) && (
                                <div className="mt-auto flex items-center gap-4 pt-3 text-xs font-medium">
                                    {hasGithub && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="link-clean inline-flex items-center gap-1 text-ink-muted hover:text-ink"
                                        >
                                            GitHub <MdArrowOutward className="h-3 w-3" />
                                        </a>
                                    )}
                                    {hasLive && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="link-clean inline-flex items-center gap-1 text-ink hover:text-accent"
                                        >
                                            {project.liveLabel || "Live Demo"}
                                            <MdArrowOutward className="h-3 w-3" />
                                        </a>
                                    )}
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </div>
    );
};

export default ProjectsPanel;
