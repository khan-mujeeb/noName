import { MdArrowForward, MdArrowOutward, MdDownload } from "react-icons/md";
import resume from "../../../assets/resume.pdf";
import { heroSocialList, profile } from "../../../data/index.js";

const HomePanel = ({ onNavigate }) => {
    return (
        <div className="panel-enter flex flex-col items-start gap-6">
            <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-subtle">
                    {profile.role} · {profile.location}
                </p>
                <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]">
                    {profile.name}
                </h1>
            </div>

            <p className="max-w-lg text-[15px] leading-[1.78] text-ink-muted sm:text-base">
                {profile.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
                <button
                    type="button"
                    onClick={() => onNavigate("projects")}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:opacity-85"
                >
                    <span>Explore My Work</span>
                    <MdArrowForward className="h-4 w-4" />
                </button>

                <a
                    href={resume}
                    target="_blank"
                    rel="noreferrer"
                    className="link-clean inline-flex items-center gap-1.5 text-sm font-medium text-ink"
                >
                    <MdDownload className="h-4 w-4 text-ink-muted" />
                    <span>Download Resume</span>
                </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-ink-subtle">
                {heroSocialList.map((social) => (
                    <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 transition hover:text-ink"
                    >
                        {social.label} <MdArrowOutward className="h-3.5 w-3.5" />
                    </a>
                ))}
                <a
                    href={`mailto:${profile.email}`}
                    className="transition hover:text-ink"
                >
                    {profile.email}
                </a>
            </div>
        </div>
    );
};

export default HomePanel;
