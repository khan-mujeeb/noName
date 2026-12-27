import { skillList } from "../../../data/index.js";

const SkillsPanel = () => {
    return (
        <div className="panel-enter flex flex-col gap-5">
            <div className="border-b border-line pb-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    Skills
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                    Technical Arsenal.
                </h2>
            </div>

            <div className="divide-y divide-line border-b border-line">
                {skillList.map((cat) => (
                    <div
                        key={cat.id}
                        className="grid gap-2 py-4 sm:grid-cols-[175px_1fr] sm:items-baseline"
                    >
                        <h3 className="text-sm font-medium text-ink">
                            {cat.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-ink-muted">
                            {cat.items.join(" · ")}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsPanel;
