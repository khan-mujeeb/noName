import { useEffect, useMemo, useRef, useState } from "react";
import { activeSections, watchConfig } from "../../data/index.js";
import { getWatchTimeParts } from "../../utils/time.js";
import WatchBracelet from "./WatchBracelet.jsx";
import WatchDial from "./WatchDial.jsx";
import WatchHands from "./WatchHands.jsx";

/**
 * True-proportion Seiko 5 Sports SKX-inspired diver watch inside a smoothly
 * animated circular rotating section navigation ring.
 *
 * - Drag the outer ring directly in a circle to rotate sections
 * - Click any orbiting section marker to glide it smoothly to 12 o'clock
 * - Subtle unidirectional diver bezel rotates smoothly with every section change
 * - Single global Light/Dark theme drives both UI and photoluminescent green lume
 */
const DiverWatch = ({
    activeSection,
    ringAngle,
    onNavigate,
    onDragRing,
    onDragRingEnd,
}) => {
    const [dayDate, setDayDate] = useState(() => {
        const init = getWatchTimeParts(new Date(), watchConfig.dayDateZone);
        return { weekday: init.weekday, day: init.day };
    });
    const [isDragging, setIsDragging] = useState(false);

    const containerRef = useRef(null);
    const handsRef = useRef(null);
    const dragRef = useRef({ active: false, lastDeg: 0 });

    const coinTeeth = useMemo(() => Array.from({ length: 84 }, (_, i) => i * (360 / 84)), []);

    // Imperative 60fps hand sweep — zero React re-renders per frame!
    useEffect(() => {
        const updateHands = () => {
            const t = getWatchTimeParts(new Date(), watchConfig.dayDateZone);
            const secFloat = t.second + t.ms / 1000;
            const minFloat = t.minute + secFloat / 60;
            const hrFloat = t.hour + minFloat / 60;
            handsRef.current?.setAngles(hrFloat * 30, minFloat * 6, secFloat * 6);
            setDayDate((prev) =>
                prev.weekday === t.weekday && prev.day === t.day
                    ? prev
                    : { weekday: t.weekday, day: t.day }
            );
        };

        updateHands();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) {
            const id = window.setInterval(updateHands, 1000);
            return () => window.clearInterval(id);
        }

        let raf = 0;
        const tick = () => {
            updateHands();
            raf = window.requestAnimationFrame(tick);
        };
        raf = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(raf);
    }, []);

    const getPointerDeg = (clientX, clientY) => {
        const rect = containerRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
    };

    const handlePointerDown = (e) => {
        if (e.target.closest("[data-ring-btn]")) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        dragRef.current = {
            active: true,
            lastDeg: getPointerDeg(e.clientX, e.clientY),
        };
        setIsDragging(true);
    };

    const handlePointerMove = (e) => {
        if (!dragRef.current.active) return;
        const cur = getPointerDeg(e.clientX, e.clientY);
        let delta = cur - dragRef.current.lastDeg;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        dragRef.current.lastDeg = cur;
        onDragRing?.(delta);
    };

    const handlePointerUp = () => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        setIsDragging(false);
        onDragRingEnd?.();
    };

    const cx = 260;
    const cy = 260;

    // Gentle synchronized bezel rotation following section changes smoothly
    const diverBezelAngle = ringAngle * watchConfig.bezelRotationFactor;
    const ringTransition = isDragging
        ? "none"
        : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)";

    return (
        <div
            ref={containerRef}
            className="relative mx-auto aspect-square w-full max-w-[330px] select-none sm:max-w-[440px] lg:max-w-[530px] xl:max-w-[565px]"
        >
            {/* Fixed 12 O'Clock Restrained Violet Index Marker */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[0.6%] z-30 flex -translate-x-1/2 flex-col items-center"
            >
                <div
                    className="h-0 w-0"
                    style={{
                        borderLeft: "5.5px solid transparent",
                        borderRight: "5.5px solid transparent",
                        borderTop: "9px solid var(--accent)",
                    }}
                />
            </div>

            {/* ── GPU-ACCELERATED CIRCULAR ROTATING SECTION RING ── */}
            <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                role="tablist"
                aria-label="Drag or click circular ring to rotate between portfolio sections"
                className="absolute inset-0 z-20 cursor-grab rounded-full active:cursor-grabbing"
            >
                {/* Single rotating layer so dots & labels orbit in a true circular arc */}
                <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                        transform: `rotate(${ringAngle}deg)`,
                        transition: ringTransition,
                        willChange: "transform",
                    }}
                >
                    <svg
                        viewBox="0 0 560 560"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full"
                    >
                        <circle
                            cx="280"
                            cy="280"
                            r="236"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="0.9"
                            className="text-line-strong"
                            strokeDasharray="2 8"
                        />
                        {activeSections.map((item) => {
                            const rad = ((item.angle - 90) * Math.PI) / 180;
                            const active = item.id === activeSection;
                            return (
                                <circle
                                    key={item.id}
                                    cx={(280 + Math.cos(rad) * 236).toFixed(1)}
                                    cy={(280 + Math.sin(rad) * 236).toFixed(1)}
                                    r={active ? "3.8" : "2.1"}
                                    fill={active ? "var(--accent)" : "var(--ink-subtle)"}
                                />
                            );
                        })}
                    </svg>

                    {/* Labels fixed on the ring and counter-rotated so they stay upright */}
                    {activeSections.map((item) => {
                        const rad = ((item.angle - 90) * Math.PI) / 180;
                        const radiusPct = 46.8;
                        const leftPct = 50 + Math.cos(rad) * radiusPct;
                        const topPct = 50 + Math.sin(rad) * radiusPct;
                        const isActive = item.id === activeSection;

                        return (
                            <div
                                key={item.id}
                                style={{
                                    left: `${leftPct.toFixed(2)}%`,
                                    top: `${topPct.toFixed(2)}%`,
                                    transform: "translate(-50%, -50%)",
                                }}
                                className="pointer-events-auto absolute z-30"
                            >
                                <button
                                    type="button"
                                    role="tab"
                                    data-ring-btn="true"
                                    aria-selected={isActive}
                                    onClick={() => onNavigate(item.id)}
                                    style={{
                                        transform: `rotate(${-ringAngle}deg)`,
                                        transition: isDragging
                                            ? "color 0.15s"
                                            : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s",
                                        willChange: "transform",
                                    }}
                                    className={`whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] sm:text-[10.5px] ${
                                        isActive
                                            ? "bg-bg/90 font-semibold text-ink"
                                            : "text-ink-subtle hover:text-ink"
                                    }`}
                                >
                                    {item.watchLabel}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── TRUE-PROPORTION SKX AUTOMATIC DIVER WATCH (520x520) ── */}
            <div className="pointer-events-none absolute inset-[10.5%] z-10 flex items-center justify-center">
                <svg
                    viewBox="0 0 520 520"
                    role="img"
                    aria-label="Seiko 5 Sports SKX inspired automatic diver watch showing live India Standard Time"
                    className="block h-full w-full select-none"
                    style={{
                        filter: "drop-shadow(0 28px 48px var(--watch-shadow))",
                        transition: "filter 0.6s ease",
                    }}
                >
                    <defs>
                        <linearGradient id="steelBrushedV" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#5d656f" />
                            <stop offset="16%" stopColor="#b2bac4" />
                            <stop offset="40%" stopColor="#e8edf3" />
                            <stop offset="66%" stopColor="#919aa6" />
                            <stop offset="88%" stopColor="#cdd4dc" />
                            <stop offset="100%" stopColor="#515861" />
                        </linearGradient>
                        <linearGradient id="steelBrushedVAlt" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#525962" />
                            <stop offset="22%" stopColor="#a7b0ba" />
                            <stop offset="48%" stopColor="#dde3ea" />
                            <stop offset="74%" stopColor="#858f9b" />
                            <stop offset="100%" stopColor="#484f57" />
                        </linearGradient>
                        <linearGradient id="steelPolished" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#707882" />
                            <stop offset="28%" stopColor="#f8fafc" />
                            <stop offset="54%" stopColor="#aab3be" />
                            <stop offset="80%" stopColor="#f1f5f9" />
                            <stop offset="100%" stopColor="#636b75" />
                        </linearGradient>
                        <linearGradient id="caseSteel" x1="10%" y1="6%" x2="90%" y2="94%">
                            <stop offset="0%" stopColor="#eef2f6" />
                            <stop offset="20%" stopColor="#96a0ac" />
                            <stop offset="46%" stopColor="#f8fafc" />
                            <stop offset="70%" stopColor="#66707c" />
                            <stop offset="100%" stopColor="#d4dce5" />
                        </linearGradient>
                        <linearGradient id="indexFrame" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f8fafc" />
                            <stop offset="48%" stopColor="#9ba4b0" />
                            <stop offset="100%" stopColor="#dde3eb" />
                        </linearGradient>
                        <linearGradient id="handMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#b0b8c3" />
                            <stop offset="46%" stopColor="#f8fafc" />
                            <stop offset="100%" stopColor="#858e9a" />
                        </linearGradient>
                        <radialGradient id="diverDialGrad" cx="42%" cy="32%" r="74%">
                            <stop offset="0%" stopColor="var(--dial-top)" />
                            <stop offset="58%" stopColor="var(--dial-mid)" />
                            <stop offset="100%" stopColor="var(--dial-edge)" />
                        </radialGradient>
                        <linearGradient id="sunburstRay" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#8db8ff" stopOpacity="0.65" />
                            <stop offset="100%" stopColor="#8db8ff" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="bezelSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                            <stop offset="42%" stopColor="#ffffff" stopOpacity="0" />
                            <stop offset="100%" stopColor="#6a90c4" stopOpacity="0.22" />
                        </linearGradient>
                        <radialGradient id="rehautShadow" cx="50%" cy="50%" r="50%">
                            <stop offset="86%" stopColor="rgba(0,0,0,0)" />
                            <stop offset="100%" stopColor="rgba(0,0,0,0.62)" />
                        </radialGradient>
                        <linearGradient id="sapphireGlare" x1="12%" y1="4%" x2="72%" y2="82%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="var(--crystal-glare)" />
                            <stop offset="32%" stopColor="#ffffff" stopOpacity="0.03" />
                            <stop offset="48%" stopColor="#ffffff" stopOpacity="0" />
                            <stop offset="100%" stopColor="#a8cbff" stopOpacity="0.035" />
                        </linearGradient>
                        <filter id="diverLumeGlow" x="-48%" y="-48%" width="196%" height="196%">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="3.6" result="blur1" />
                            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
                            <feMerge>
                                <feMergeNode in="blur2" />
                                <feMergeNode in="blur1" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <linearGradient id="skxFade" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                            <stop offset="10%" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="90%" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                        </linearGradient>
                        <mask id="skxFrameMask">
                            <rect x="0" y="0" width="520" height="520" fill="url(#skxFade)" />
                        </mask>
                    </defs>

                    <g mask="url(#skxFrameMask)">
                        {/* 1. True-22mm Five-Link Steel Bracelet */}
                        <WatchBracelet />

                        {/* 2. Iconic 4 O'Clock Offset Crown & Sculpted Crown Guards */}
                        <g transform={`rotate(30 ${cx} ${cy})`}>
                            <rect
                                x={cx + 157}
                                y={cy - 17}
                                width="18"
                                height="34"
                                rx="4"
                                fill="url(#steelPolished)"
                                stroke="#373e47"
                                strokeWidth="0.9"
                            />
                            {[-12, -7, -2, 3, 8, 13].map((gy) => (
                                <line
                                    key={gy}
                                    x1={cx + 160}
                                    y1={cy + gy}
                                    x2={cx + 172}
                                    y2={cy + gy}
                                    stroke="#313740"
                                    strokeWidth="1.1"
                                    opacity="0.6"
                                />
                            ))}
                            <path
                                d={`M ${cx + 149} ${cy - 38} Q ${cx + 167} ${cy - 33} ${cx + 165} ${cy - 18} L ${cx + 152} ${cy - 18} Z`}
                                fill="url(#caseSteel)"
                                stroke="#414852"
                                strokeWidth="0.65"
                            />
                            <path
                                d={`M ${cx + 149} ${cy + 38} Q ${cx + 167} ${cy + 33} ${cx + 165} ${cy + 18} L ${cx + 152} ${cy + 18} Z`}
                                fill="url(#caseSteel)"
                                stroke="#414852"
                                strokeWidth="0.65"
                            />
                        </g>

                        {/* Authentic 42.5mm x 46mm SKX Cushion Case & 22mm Lugs */}
                        <path
                            d={`
                                M 176 94
                                Q 171 118 148 144
                                A 162 162 0 0 0 148 376
                                Q 171 402 176 426
                                L 344 426
                                Q 349 402 372 376
                                A 162 162 0 0 0 372 144
                                Q 349 118 344 94
                                Z
                            `}
                            fill="url(#caseSteel)"
                            stroke="#414852"
                            strokeWidth="0.9"
                        />

                        {/* Brushed Outer Case Flange */}
                        <circle
                            cx={cx}
                            cy={cy}
                            r="160"
                            fill="url(#caseSteel)"
                            stroke="#4a525c"
                            strokeWidth="0.9"
                        />
                        <circle cx={cx} cy={cy} r="158" fill="none" stroke="rgba(0,0,0,0.42)" strokeWidth="2.2" />

                        {/* 84-Tooth Fine Coin-Edge Unidirectional Bezel */}
                        <g>
                            <circle
                                cx={cx}
                                cy={cy}
                                r="157"
                                fill="var(--bezel-edge)"
                                stroke="#606975"
                                strokeWidth="0.7"
                            />
                            <g
                                transform={`rotate(${diverBezelAngle} ${cx} ${cy})`}
                                style={{ transition: ringTransition }}
                            >
                                {coinTeeth.map((deg) => (
                                    <rect
                                        key={deg}
                                        x={cx - 1.3}
                                        y={cy - 158.5}
                                        width="2.6"
                                        height="4.8"
                                        rx="0.5"
                                        fill={deg > 30 && deg < 210 ? "#8a94a0" : "#e2e8f0"}
                                        opacity="0.76"
                                        transform={`rotate(${deg} ${cx} ${cy})`}
                                    />
                                ))}
                            </g>
                        </g>

                        {/* 3. Midnight-Blue Sunburst Dial, Slim Bezel Insert & Lume System */}
                        <WatchDial
                            dayLabel={dayDate.weekday}
                            dateNum={dayDate.day}
                            bezelOffset={diverBezelAngle}
                            isDragging={isDragging}
                            config={watchConfig}
                        />

                        {/* 4. Faceted 3D Diver Hands (imperative 60fps ref!) */}
                        <WatchHands ref={handsRef} />

                        {/* 5. Sapphire Crystal AR Sheen */}
                        <circle
                            cx={cx}
                            cy={cy}
                            r="125.5"
                            fill="url(#sapphireGlare)"
                            pointerEvents="none"
                        />
                        <circle
                            cx={cx}
                            cy={cy}
                            r="125.5"
                            fill="none"
                            stroke="rgba(255,255,255,0.22)"
                            strokeWidth="0.85"
                            pointerEvents="none"
                        />
                    </g>
                </svg>
            </div>
        </div>
    );
};

export default DiverWatch;
