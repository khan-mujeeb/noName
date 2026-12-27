import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import {
    articleList,
    educationList,
    profile,
    publicationList,
} from "../../../data/index.js";

const AboutPanel = () => {
    const [tab, setTab] = useState("bio");

    const tabs = [
        { id: "bio", label: "Overview" },
        ...(publicationList.length
            ? [{ id: "published", label: `Published (${publicationList.length})` }]
            : []),
        ...(articleList.length
            ? [{ id: "writing", label: `Writing (${articleList.length})` }]
            : []),
    ];

    return (
        <div className="panel-enter flex h-full min-h-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                        About
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                        Beyond the Code.
                    </h2>
                </div>

                {tabs.length > 1 && (
                    <div className="flex items-center gap-4 text-xs">
                        {tabs.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTab(t.id)}
                                className={`border-b pb-0.5 transition ${
                                    tab === t.id
                                        ? "border-accent font-medium text-ink"
                                        : "border-transparent text-ink-subtle hover:text-ink"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto pr-1" data-allow-scroll="true">
                {tab === "bio" && (
                    <div className="space-y-6">
                        <p className="max-w-xl text-[15px] leading-[1.8] text-ink-muted">
                            {profile.introduction}
                        </p>

                        {profile.focusAreas.length > 0 && (
                            <div className="flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-4 text-sm text-ink">
                                {profile.focusAreas.map((area) => (
                                    <span key={area}>{area}</span>
                                ))}
                            </div>
                        )}

                        {educationList.length > 0 && (
                            <div>
                                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
                                    Education
                                </h3>
                                <div className="mt-3 divide-y divide-line border-y border-line">
                                    {educationList.map((ed) => (
                                        <div
                                            key={ed.id}
                                            className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                                        >
                                            <div>
                                                <div className="text-[15px] font-medium text-ink">
                                                    {ed.title}
                                                </div>
                                                <div className="text-sm text-ink-muted">
                                                    {ed.organization}
                                                </div>
                                            </div>
                                            <span className="shrink-0 font-mono text-xs text-ink-subtle tabular-nums">
                                                {ed.date}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {tab === "published" && (
                    <div className="divide-y divide-line border-b border-line">
                        {publicationList.map((item) => (
                            <a
                                key={item.id}
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-start justify-between gap-4 py-4 transition"
                            >
                                <div>
                                    <div className="flex flex-wrap items-baseline gap-2">
                                        <span className="text-[15px] font-medium text-ink group-hover:text-accent">
                                            {item.name}
                                        </span>
                                        <span className="text-xs text-ink-subtle">
                                            {item.type} · {item.status}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
                                </div>
                                <MdArrowOutward className="mt-1 h-4 w-4 shrink-0 text-ink-subtle group-hover:text-accent" />
                            </a>
                        ))}
                    </div>
                )}

                {tab === "writing" && (
                    <div className="divide-y divide-line border-b border-line">
                        {articleList.map((blog) => (
                            <a
                                key={blog.id}
                                href={blog.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-center justify-between gap-4 py-3.5 text-sm transition"
                            >
                                <span className="text-ink-muted transition group-hover:text-ink">
                                    {blog.title}
                                </span>
                                <MdArrowOutward className="h-3.5 w-3.5 shrink-0 text-ink-subtle group-hover:text-accent" />
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AboutPanel;
