import { experienceList } from "../../../data/index.js";

const ExperiencePanel = () => {
    return (
        <div className="panel-enter flex h-full min-h-0 flex-col gap-5">
            <div className="border-b border-line pb-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    Experience
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                    Experience.
                </h2>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto pr-2" data-allow-scroll="true">
                <div className="relative ml-1 border-l border-line pl-6">
                    <div className="space-y-8">
                        {experienceList.map((exp) => (
                            <article key={exp.id} className="relative">
                                <span
                                    aria-hidden="true"
                                    className="absolute -left-[28.5px] top-1.5 h-2 w-2 rounded-full border border-accent bg-bg"
                                />
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <h3 className="text-base font-semibold text-ink">
                                        {exp.title}
                                    </h3>
                                    <span className="font-mono text-xs text-ink-subtle tabular-nums">
                                        {exp.date}
                                    </span>
                                </div>
                                <p className="mt-0.5 text-sm text-ink-muted">
                                    {exp.organization}
                                    {exp.location ? ` · ${exp.location}` : ""}
                                </p>
                                {exp.summary && (
                                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                        {exp.summary}
                                    </p>
                                )}
                                {exp.highlights?.length > 0 && (
                                    <ul className="mt-3 space-y-1.5">
                                        {exp.highlights.map((h) => (
                                            <li
                                                key={h}
                                                className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]"
                                            >
                                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-subtle" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {exp.technologies?.length > 0 && (
                                    <div className="mt-3.5 flex flex-wrap gap-2">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="border border-line px-2 py-0.5 font-mono text-[11px] text-ink-subtle"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExperiencePanel;
