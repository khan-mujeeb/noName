import { useCallback, useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import Header from "./components/Layout/Header.jsx";
import SectionRouter from "./components/Portfolio/SectionRouter.jsx";
import DiverWatch from "./components/Watch/DiverWatch.jsx";
import { activeSections, profile } from "./data/index.js";
import { useTheme } from "./hooks/useTheme.js";
import {
    getNearestSectionIndex,
    shortestAngleDelta,
    snapRingAngle,
} from "./utils/watchMath.js";

function App() {
    const { isDark, toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState(
        activeSections[0]?.id || "home"
    );
    const [ringAngle, setRingAngle] = useState(0);

    const ringAngleRef = useRef(0);
    const wheelLockRef = useRef(false);
    const count = activeSections.length;

    useEffect(() => {
        ringAngleRef.current = ringAngle;
    }, [ringAngle]);

    const activeIndex = Math.max(
        0,
        activeSections.findIndex((item) => item.id === activeSection)
    );
    const currentConfig = activeSections[activeIndex] || activeSections[0];

    const handleNavigate = useCallback((id) => {
        const target = activeSections.find((item) => item.id === id);
        if (!target) return;
        const delta = shortestAngleDelta(ringAngleRef.current, -target.angle);
        setRingAngle((prev) => prev + delta);
        setActiveSection(id);
    }, []);

    const stepSection = useCallback(
        (delta) => {
            if (!count) return;
            const next = (activeIndex + delta + count) % count;
            handleNavigate(activeSections[next].id);
        },
        [activeIndex, count, handleNavigate]
    );

    const handleDragRing = useCallback(
        (deltaDeg) => {
            setRingAngle((prev) => {
                const next = prev + deltaDeg;
                ringAngleRef.current = next;
                const nearest = getNearestSectionIndex(next, count);
                if (activeSections[nearest]) {
                    setActiveSection(activeSections[nearest].id);
                }
                return next;
            });
        },
        [count]
    );

    const handleDragRingEnd = useCallback(() => {
        const snapped = snapRingAngle(ringAngleRef.current, count);
        const idx = getNearestSectionIndex(snapped, count);
        setRingAngle(snapped);
        ringAngleRef.current = snapped;
        if (activeSections[idx]) {
            setActiveSection(activeSections[idx].id);
        }
    }, [count]);

    // Mouse wheel rotates the section ring unless user is scrolling inside a panel
    useEffect(() => {
        const onWheel = (e) => {
            const scrollable = e.target.closest?.("[data-allow-scroll]");
            if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2) {
                const atTop = scrollable.scrollTop <= 0 && e.deltaY < 0;
                const atBottom =
                    scrollable.scrollTop + scrollable.clientHeight >=
                        scrollable.scrollHeight - 2 && e.deltaY > 0;
                if (!atTop && !atBottom) return;
            }
            if (Math.abs(e.deltaY) < 14 || wheelLockRef.current) return;
            wheelLockRef.current = true;
            stepSection(e.deltaY > 0 ? 1 : -1);
            window.setTimeout(() => {
                wheelLockRef.current = false;
            }, 180);
        };
        window.addEventListener("wheel", onWheel, { passive: true });
        return () => window.removeEventListener("wheel", onWheel);
    }, [stepSection]);

    // Arrow key navigation
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                stepSection(1);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                stepSection(-1);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [stepSection]);

    const year = new Date().getFullYear();

    return (
        <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-bg text-ink transition-colors duration-500">
            <Header
                activeSection={activeSection}
                onNavigate={handleNavigate}
                isDark={isDark}
                onToggleTheme={toggleTheme}
            />

            <main className="mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-cols-1 items-center gap-4 overflow-hidden px-5 py-3 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-4">
                <section
                    aria-label="Rotatable diver watch navigation"
                    className="flex shrink-0 flex-col items-center justify-center"
                >
                    <DiverWatch
                        activeSection={activeSection}
                        ringAngle={ringAngle}
                        onNavigate={handleNavigate}
                        onDragRing={handleDragRing}
                        onDragRingEnd={handleDragRingEnd}
                    />
                    <p className="mt-1 hidden text-center font-mono text-[10px] tracking-[0.14em] text-ink-subtle lg:block">
                        Drag outer ring, scroll wheel, or click a marker to rotate
                    </p>
                </section>

                <section
                    aria-live="polite"
                    className={`flex min-h-0 w-full flex-1 flex-col overflow-y-auto px-1 lg:max-h-[calc(100dvh-132px)] ${
                        currentConfig?.align === "center"
                            ? "justify-center"
                            : "h-full justify-start py-2"
                    }`}
                    data-allow-scroll="true"
                >
                    <SectionRouter
                        activeSection={activeSection}
                        onNavigate={handleNavigate}
                    />
                </section>
            </main>

            <footer className="flex h-11 shrink-0 items-center justify-between border-t border-line px-5 text-[11px] text-ink-subtle sm:px-8">
                <span className="hidden sm:inline">
                    © {year} {profile.name} · {profile.location}
                </span>

                <div className="mx-auto flex items-center gap-3 sm:mx-0">
                    <button
                        type="button"
                        onClick={() => stepSection(-1)}
                        aria-label="Previous section"
                        className="p-0.5 text-ink-subtle transition hover:text-ink"
                    >
                        <MdChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="font-mono tabular-nums text-ink-muted">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(count).padStart(2, "0")}
                    </span>
                    <button
                        type="button"
                        onClick={() => stepSection(1)}
                        aria-label="Next section"
                        className="p-0.5 text-ink-subtle transition hover:text-ink"
                    >
                        <MdChevronRight className="h-4 w-4" />
                    </button>
                </div>

                <span className="hidden font-mono sm:inline">
                    Toggle theme for daylight / night lume
                </span>
            </footer>
        </div>
    );
}

export default App;
