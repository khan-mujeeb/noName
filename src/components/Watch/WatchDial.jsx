import { useMemo } from "react";

/**
 * True SKX-proportion diver dial on a 520x520 canvas (cx=260, cy=260):
 * - Case radius: 160px (42.5mm scale)
 * - Ceramic bezel insert: outer 154px / inner 126px (slim, authentic diver bezel)
 * - Open sunburst dial: 126px radius (79% of bezel insert!)
 * - Crisp 3D applied indices at r=96, recessed 3 o'clock Day-Date aperture,
 *   and smooth dark-mode photoluminescent green phosphor glow.
 */
const WatchDial = ({ dayLabel, dateNum, bezelOffset = 0, isDragging = false, config }) => {
    const circleHours = useMemo(() => [1, 2, 4, 5, 7, 8, 10, 11], []);
    const minuteTicks = useMemo(() => Array.from({ length: 60 }, (_, i) => i), []);
    const bezelMarkers = useMemo(() => [10, 20, 30, 40, 50], []);

    const cx = 260;
    const cy = 260;
    const bezelR = 140;
    const dialR = 126;
    const markerR = 96;

    return (
        <g>
            {/* ── SLIM PROPORTIONED UNIDIRECTIONAL BEZEL INSERT ── */}
            <g
                transform={`rotate(${bezelOffset} ${cx} ${cy})`}
                style={{
                    transition: isDragging
                        ? "none"
                        : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
            >
                <circle
                    cx={cx}
                    cy={cy}
                    r={bezelR}
                    fill="none"
                    stroke="var(--bezel-insert)"
                    strokeWidth="28"
                    className="dial-surface"
                />
                <circle
                    cx={cx}
                    cy={cy}
                    r={bezelR}
                    fill="none"
                    stroke="url(#bezelSheen)"
                    strokeWidth="27"
                    opacity="0.34"
                />
                <circle cx={cx} cy={cy} r="154" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <circle cx={cx} cy={cy} r="126.2" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <circle cx={cx} cy={cy} r="125" fill="none" stroke="rgba(0,0,0,0.6)" strokeWidth="1.4" />

                {/* Fine minute graduations (0–15) & 5-minute markers */}
                {minuteTicks.map((m) => {
                    const deg = m * 6;
                    if (m === 0 || m % 10 === 0) return null;
                    const isFive = m % 5 === 0;
                    if (!isFive && m > 15) return null;
                    return (
                        <line
                            key={m}
                            x1={cx}
                            y1={cy - 149}
                            x2={cx}
                            y2={isFive ? cy - 131.5 : cy - 140.5}
                            stroke="rgba(246,248,250,0.92)"
                            strokeWidth={isFive ? "2.6" : "1.3"}
                            transform={`rotate(${deg} ${cx} ${cy})`}
                        />
                    );
                })}

                {/* Bezel numerals 10, 20, 30, 40, 50 */}
                {bezelMarkers.map((num) => {
                    const deg = num * 6;
                    const rad = ((deg - 90) * Math.PI) / 180;
                    const tx = cx + Math.cos(rad) * bezelR;
                    const ty = cy + Math.sin(rad) * bezelR;
                    return (
                        <text
                            key={num}
                            x={tx.toFixed(1)}
                            y={ty.toFixed(1)}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#f4f6f8"
                            fontFamily="Inter, sans-serif"
                            fontSize="14.5"
                            fontWeight="700"
                            letterSpacing="0.4"
                            transform={`rotate(${deg} ${tx.toFixed(1)} ${ty.toFixed(1)})`}
                        >
                            {num}
                        </text>
                    );
                })}

                {/* 12 o'clock inverted triangle + domed luminous pearl pip */}
                <polygon
                    points={`${cx},${cy - 129} ${cx - 11.5},${cy - 150.5} ${cx + 11.5},${cy - 150.5}`}
                    fill="#f4f6f8"
                    opacity="0.94"
                />
                <circle
                    cx={cx}
                    cy={cy - 143}
                    r="5.2"
                    fill="#6ee7a0"
                    filter="url(#diverLumeGlow)"
                    className="lume-glow-layer"
                />
                <circle
                    cx={cx}
                    cy={cy - 143}
                    r="4.6"
                    fill="var(--pip-fill)"
                    stroke="#98a2b0"
                    strokeWidth="1.2"
                    className="lume-transition"
                />
                <circle cx={cx - 1.2} cy={cy - 144.2} r="1.2" fill="rgba(255,255,255,0.65)" />
            </g>

            {/* ── SUNBURST MIDNIGHT-BLUE DIAL ── */}
            <circle cx={cx} cy={cy} r={dialR} fill="url(#diverDialGrad)" className="dial-surface" />

            {/* Subtle sunburst light wedges */}
            <g opacity="0.14" pointerEvents="none">
                <polygon points={`${cx},${cy} 142,150 222,132`} fill="url(#sunburstRay)" />
                <polygon points={`${cx},${cy} 378,370 298,388`} fill="url(#sunburstRay)" />
                <polygon points={`${cx},${cy} 152,364 134,312`} fill="rgba(255,255,255,0.32)" />
                <polygon points={`${cx},${cy} 368,156 386,208`} fill="rgba(255,255,255,0.32)" />
            </g>

            {/* Stepped inner rehaut shadow */}
            <circle cx={cx} cy={cy} r="122" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7.5" />
            <circle cx={cx} cy={cy} r={dialR} fill="none" stroke="url(#rehautShadow)" strokeWidth="12" />

            {/* Chapter ring minute track */}
            {minuteTicks.map((m) => {
                const isFive = m % 5 === 0;
                return (
                    <line
                        key={m}
                        x1={cx}
                        y1={cy - 123}
                        x2={cx}
                        y2={isFive ? cy - 114.5 : cy - 118}
                        stroke={isFive ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.48)"}
                        strokeWidth={isFive ? "1.8" : "0.95"}
                        transform={`rotate(${m * 6} ${cx} ${cy})`}
                    />
                );
            })}

            {/* ── SOFT CONTACT SHADOWS UNDER 3D INDICES ── */}
            <g opacity="0.46" transform="translate(1.8, 2.4)" fill="#02040a">
                <rect x={cx - 13.5} y={cy - 107} width="10.8" height="24" rx="2" />
                <rect x={cx + 2.7} y={cy - 107} width="10.8" height="24" rx="2" />
                <rect x={cx - 6} y={cy + 82} width="12" height="25" rx="2" />
                <rect x={cx - 107} y={cy - 6} width="25" height="12" rx="2" />
                {circleHours.map((hr) => {
                    const rad = ((hr * 30 - 90) * Math.PI) / 180;
                    return (
                        <circle
                            key={hr}
                            cx={(cx + Math.cos(rad) * markerR).toFixed(1)}
                            cy={(cy + Math.sin(rad) * markerR).toFixed(1)}
                            r="10"
                        />
                    );
                })}
            </g>

            {/* ── DARK-MODE PHOTOLUMINESCENT GREEN LUME SPILL ── */}
            <g className="lume-glow-layer" filter="url(#diverLumeGlow)">
                <rect x={cx - 13.5} y={cy - 107} width="10.8" height="24" rx="2" fill="#6ee7a0" />
                <rect x={cx + 2.7} y={cy - 107} width="10.8" height="24" rx="2" fill="#6ee7a0" />
                <rect x={cx - 6} y={cy + 82} width="12" height="25" rx="2" fill="#6ee7a0" />
                <rect x={cx - 107} y={cy - 6} width="25" height="12" rx="2" fill="#6ee7a0" />
                {circleHours.map((hr) => {
                    const rad = ((hr * 30 - 90) * Math.PI) / 180;
                    return (
                        <circle
                            key={hr}
                            cx={(cx + Math.cos(rad) * markerR).toFixed(1)}
                            cy={(cy + Math.sin(rad) * markerR).toFixed(1)}
                            r="9.8"
                            fill="#6ee7a0"
                        />
                    );
                })}
            </g>

            {/* ── 3D BEVELED STEEL-FRAMED APPLIED INDICES ── */}
            <rect
                x={cx - 13.5}
                y={cy - 107}
                width="10.8"
                height="24"
                rx="2"
                fill="var(--lume-fill)"
                stroke="url(#indexFrame)"
                strokeWidth="2.4"
                className="lume-transition"
            />
            <rect
                x={cx + 2.7}
                y={cy - 107}
                width="10.8"
                height="24"
                rx="2"
                fill="var(--lume-fill)"
                stroke="url(#indexFrame)"
                strokeWidth="2.4"
                className="lume-transition"
            />
            <rect
                x={cx - 6}
                y={cy + 82}
                width="12"
                height="25"
                rx="2"
                fill="var(--lume-fill)"
                stroke="url(#indexFrame)"
                strokeWidth="2.4"
                className="lume-transition"
            />
            <rect
                x={cx - 107}
                y={cy - 6}
                width="25"
                height="12"
                rx="2"
                fill="var(--lume-fill)"
                stroke="url(#indexFrame)"
                strokeWidth="2.4"
                className="lume-transition"
            />

            {circleHours.map((hr) => {
                const rad = ((hr * 30 - 90) * Math.PI) / 180;
                const ix = cx + Math.cos(rad) * markerR;
                const iy = cy + Math.sin(rad) * markerR;
                return (
                    <circle
                        key={hr}
                        cx={ix.toFixed(1)}
                        cy={iy.toFixed(1)}
                        r="9.8"
                        fill="var(--lume-fill)"
                        stroke="url(#indexFrame)"
                        strokeWidth="2.4"
                        className="lume-transition"
                    />
                );
            })}

            {/* ── 3 O'CLOCK RECESSED DAY-DATE WINDOW (Live Asia/Kolkata) ── */}
            <g transform={`translate(${cx + 58}, ${cy - 11})`}>
                <rect x="-1.2" y="-1.2" width="53.4" height="24.4" rx="2" fill="#040812" opacity="0.52" />
                <rect
                    x="0"
                    y="0"
                    width="51"
                    height="22"
                    rx="1.6"
                    fill="#f3f4f6"
                    stroke="url(#indexFrame)"
                    strokeWidth="2.1"
                />
                <rect x="1" y="1" width="49" height="4" fill="rgba(0,0,0,0.16)" />
                <line x1="29" y1="1.5" x2="29" y2="20.5" stroke="#c8ced6" strokeWidth="0.9" />
                <text
                    x="14.5"
                    y="11.8"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={dayLabel === "SUN" ? "#b91c1c" : "#111827"}
                    fontFamily="Inter, sans-serif"
                    fontSize="9"
                    fontWeight="700"
                    letterSpacing="0.3"
                >
                    {dayLabel}
                </text>
                <text
                    x="40"
                    y="11.8"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#111827"
                    fontFamily="Inter, sans-serif"
                    fontSize="10.5"
                    fontWeight="700"
                >
                    {dateNum}
                </text>
            </g>

            {/* ── CLEAN ORIGINAL DIAL MARKINGS (configured in portfolioConfig.js) ── */}
            <text
                x={cx}
                y={cy - 48}
                textAnchor="middle"
                fill="rgba(244,246,248,0.92)"
                fontFamily="Inter, sans-serif"
                fontSize="11.2"
                fontWeight="700"
                letterSpacing="3.2"
            >
                {config.dialTitle}
            </text>
            <text
                x={cx}
                y={cy - 35}
                textAnchor="middle"
                fill="rgba(218,224,232,0.7)"
                fontFamily="Inter, sans-serif"
                fontSize="6.8"
                fontWeight="600"
                letterSpacing="2.2"
            >
                {config.dialSubtitle}
            </text>

            <text
                x={cx}
                y={cy + 46}
                textAnchor="middle"
                fill="rgba(232,237,243,0.82)"
                fontFamily="Inter, sans-serif"
                fontSize="7.4"
                fontWeight="600"
                letterSpacing="1.9"
            >
                {config.dialBottomLine1}
            </text>
            <text
                x={cx}
                y={cy + 58}
                textAnchor="middle"
                fill="rgba(202,210,220,0.55)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="6"
                letterSpacing="1.2"
            >
                {config.dialBottomLine2}
            </text>
        </g>
    );
};

export default WatchDial;
