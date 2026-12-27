import { useEffect, useState } from "react";
import { MdArrowOutward, MdClose, MdDarkMode, MdLightMode, MdMenu } from "react-icons/md";
import mkLogo from "../../assets/img/mk_logo.png";
import resume from "../../assets/resume.pdf";
import { activeSections, profile } from "../../data/index.js";

const Header = ({ activeSection, onNavigate, isDark, onToggleTheme }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!menuOpen) {
            document.body.style.overflow = "";
            return;
        }
        document.body.style.overflow = "hidden";
        const onKey = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [menuOpen]);

    const handleNav = (id) => {
        setMenuOpen(false);
        onNavigate(id);
    };

    return (
        <header className="h-16 w-full shrink-0 border-b border-line bg-bg/92 backdrop-blur-md transition-colors duration-300">
            <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-6 lg:px-8">
                <button
                    type="button"
                    onClick={() => handleNav(activeSections[0]?.id || "home")}
                    className="flex items-center gap-2.5 text-left"
                >
                    <img
                        src={mkLogo}
                        alt="MK monogram"
                        className="h-7 w-7 rounded-sm object-contain opacity-90"
                    />
                    <span className="text-sm font-medium tracking-tight text-ink">
                        {profile.name}
                    </span>
                </button>

                <nav
                    aria-label="Primary navigation"
                    className="hidden items-center gap-7 md:flex"
                >
                    {activeSections.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleNav(item.id)}
                                className={`relative py-1 text-[13px] transition-colors ${
                                    isActive
                                        ? "font-medium text-ink"
                                        : "text-ink-muted hover:text-ink"
                                }`}
                            >
                                {item.label}
                                <span
                                    aria-hidden="true"
                                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-accent transition-opacity duration-200 ${
                                        isActive ? "opacity-100" : "opacity-0"
                                    }`}
                                />
                            </button>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-4">
                    <a
                        href={resume}
                        target="_blank"
                        rel="noreferrer"
                        className="link-clean hidden items-center gap-1 text-[13px] font-medium text-ink sm:inline-flex"
                    >
                        <span>Resume</span>
                        <MdArrowOutward className="h-3.5 w-3.5 text-ink-muted" />
                    </a>

                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                        title={isDark ? "Light mode (Daylight dial)" : "Dark mode (Night lume)"}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-muted transition hover:border-line-strong hover:text-ink"
                    >
                        {isDark ? (
                            <MdLightMode className="h-4 w-4" />
                        ) : (
                            <MdDarkMode className="h-4 w-4" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="inline-flex h-8 w-8 items-center justify-center text-ink md:hidden"
                    >
                        {menuOpen ? (
                            <MdClose className="h-5 w-5" />
                        ) : (
                            <MdMenu className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="fixed inset-x-0 top-16 z-40 h-[calc(100svh-4rem)] border-t border-line bg-bg px-6 py-8 md:hidden">
                    <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
                        {activeSections.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleNav(item.id)}
                                    className={`w-fit border-b pb-1 text-left text-2xl font-medium tracking-tight transition ${
                                        isActive
                                            ? "border-accent text-ink"
                                            : "border-transparent text-ink-muted"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                        <a
                            href={resume}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex w-fit items-center gap-1.5 border-b border-line-strong pb-1 text-sm font-medium text-ink"
                        >
                            <span>Download Resume</span>
                            <MdArrowOutward className="h-4 w-4" />
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
