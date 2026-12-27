import { forwardRef, useImperativeHandle, useRef } from "react";

/**
 * Faceted 3D diver hands proportioned accurately for the 520x520 SKX dial (cx=260, cy=260).
 * Exposes an imperative `setAngles(h, m, s)` handle so the 60fps sweep never triggers
 * React re-renders of the watch SVG.
 */
const WatchHands = forwardRef((_, ref) => {
    const cx = 260;
    const cy = 260;
    const hourRef = useRef(null);
    const minuteRef = useRef(null);
    const secondRef = useRef(null);

    useImperativeHandle(ref, () => ({
        setAngles(hourAngle, minuteAngle, secondAngle) {
            if (hourRef.current) {
                hourRef.current.setAttribute("transform", `translate(${cx}, ${cy}) rotate(${hourAngle.toFixed(2)})`);
            }
            if (minuteRef.current) {
                minuteRef.current.setAttribute("transform", `translate(${cx}, ${cy}) rotate(${minuteAngle.toFixed(2)})`);
            }
            if (secondRef.current) {
                secondRef.current.setAttribute("transform", `translate(${cx}, ${cy}) rotate(${secondAngle.toFixed(2)})`);
            }
        },
    }), []);

    return (
        <g>
            {/* ── HOUR HAND (Broad Faceted Diver Sword, tip r=74) ── */}
            <g ref={hourRef} transform={`translate(${cx}, ${cy}) rotate(0)`}>
                <path
                    d="M -7 18 L -5.4 -55 L 0 -74 L 5.4 -55 L 7 18 Z"
                    fill="rgba(0,0,0,0.42)"
                    transform="translate(2.2, 3.4)"
                />
                <path
                    d="M -3.5 -8 L -2.9 -52 L 0 -62 L 2.9 -52 L 3.5 -8 Z"
                    fill="#6ee7a0"
                    filter="url(#diverLumeGlow)"
                    className="lume-glow-layer"
                />
                <path d="M -6.8 18 L -5.2 -55 L 0 -74 L 0 18 Z" fill="#f8fafc" />
                <path d="M 0 -74 L 5.2 -55 L 6.8 18 L 0 18 Z" fill="#9ca3af" />
                <path
                    d="M -6.8 18 L -5.2 -55 L 0 -74 L 5.2 -55 L 6.8 18 Z"
                    fill="none"
                    stroke="#525b66"
                    strokeWidth="0.65"
                />
                <path
                    d="M -3.3 -10 L -2.7 -52 L 0 -61.5 L 2.7 -52 L 3.3 -10 Z"
                    fill="var(--lume-fill)"
                    stroke="rgba(0,0,0,0.16)"
                    strokeWidth="0.45"
                    className="lume-transition"
                />
            </g>

            {/* ── MINUTE HAND (SKX Arrow-Head, tip r=112) ── */}
            <g ref={minuteRef} transform={`translate(${cx}, ${cy}) rotate(0)`}>
                <path
                    d="M -4.8 20 L -3.9 -77 L -10.6 -77 L 0 -112 L 10.6 -77 L 3.9 -77 L 4.8 20 Z"
                    fill="rgba(0,0,0,0.42)"
                    transform="translate(2.6, 3.8)"
                />
                <path
                    d="M -2.3 -9 L -2.2 -80 L -6.4 -80 L 0 -101.5 L 6.4 -80 L 2.2 -80 L 2.3 -9 Z"
                    fill="#6ee7a0"
                    filter="url(#diverLumeGlow)"
                    className="lume-glow-layer"
                />
                <path d="M -4.8 20 L -3.8 -77 L -10.5 -77 L 0 -112 L 0 20 Z" fill="#f8fafc" />
                <path d="M 0 -112 L 10.5 -77 L 3.8 -77 L 4.8 20 L 0 20 Z" fill="#9ca3af" />
                <path
                    d="M -4.8 20 L -3.8 -77 L -10.5 -77 L 0 -112 L 10.5 -77 L 3.8 -77 L 4.8 20 Z"
                    fill="none"
                    stroke="#525b66"
                    strokeWidth="0.65"
                />
                <path
                    d="M -2.2 -11 L -2 -80 L -6 -80 L 0 -100.5 L 6 -80 L 2 -80 L 2.2 -11 Z"
                    fill="var(--lume-fill)"
                    stroke="rgba(0,0,0,0.16)"
                    strokeWidth="0.45"
                    className="lume-transition"
                />
            </g>

            {/* ── SECONDS HAND (Slim Red + Lume Lollipop Counterweight, tip r=120) ── */}
            <g ref={secondRef} transform={`translate(${cx}, ${cy}) rotate(0)`}>
                <line
                    x1="0"
                    y1="30"
                    x2="0"
                    y2="-119"
                    stroke="rgba(0,0,0,0.38)"
                    strokeWidth="2.1"
                    transform="translate(2.2, 3.4)"
                />
                <line
                    x1="0"
                    y1="32"
                    x2="0"
                    y2="-120"
                    stroke="#dc3535"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                />
                <circle
                    cx="0"
                    cy="26"
                    r="4.8"
                    fill="#6ee7a0"
                    filter="url(#diverLumeGlow)"
                    className="lume-glow-layer"
                />
                <circle
                    cx="0"
                    cy="26"
                    r="4.5"
                    fill="var(--lume-fill)"
                    stroke="#dc3535"
                    strokeWidth="1.6"
                    className="lume-transition"
                />
                <circle
                    cx="0"
                    cy="-95"
                    r="2.3"
                    fill="#6ee7a0"
                    filter="url(#diverLumeGlow)"
                    className="lume-glow-layer"
                />
                <circle
                    cx="0"
                    cy="-95"
                    r="2"
                    fill="var(--lume-fill)"
                    className="lume-transition"
                />
            </g>

            {/* ── CENTER PINION CAP ── */}
            <circle cx={cx} cy={cy} r="8" fill="rgba(0,0,0,0.38)" transform="translate(0.9, 1.3)" />
            <circle cx={cx} cy={cy} r="7.8" fill="url(#handMetal)" stroke="#4b5563" strokeWidth="0.9" />
            <circle cx={cx} cy={cy} r="4.6" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.65" />
            <circle cx={cx} cy={cy} r="2.4" fill="#1f242c" />
        </g>
    );
});

WatchHands.displayName = "WatchHands";

export default WatchHands;
