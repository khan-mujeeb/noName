/**
 * True-proportion 22mm (164px on 520px canvas, cx=260) five-link Jubilee-style
 * brushed & polished stainless-steel diver bracelet with curved fitted end links.
 */
const LinkRow = ({ y, height = 18, alt = false }) => {
    const width = 164;
    const xStart = 260 - width / 2;
    const brushed = alt ? "url(#steelBrushedVAlt)" : "url(#steelBrushedV)";
    const polished = "url(#steelPolished)";

    return (
        <g transform={`translate(${xStart}, ${y})`}>
            {/* Outer brushed left link */}
            <rect x="0" y="0" width="43" height={height} rx="3.2" fill={brushed} stroke="#2e343c" strokeWidth="0.6" />
            {/* Three polished center links */}
            <rect x="43.8" y="0.8" width="24.4" height={height - 1.6} rx="3.2" fill={polished} stroke="#383e47" strokeWidth="0.55" />
            <rect x="69.4" y="0.8" width="25.2" height={height - 1.6} rx="3.2" fill={polished} stroke="#383e47" strokeWidth="0.55" />
            <rect x="95.8" y="0.8" width="24.4" height={height - 1.6} rx="3.2" fill={polished} stroke="#383e47" strokeWidth="0.55" />
            {/* Outer brushed right link */}
            <rect x="121" y="0" width="43" height={height} rx="3.2" fill={brushed} stroke="#2e343c" strokeWidth="0.6" />
            {/* Top specular chamfer */}
            <line x1="2" y1="1.2" x2="162" y2="1.2" stroke="rgba(255,255,255,0.4)" strokeWidth="0.65" />
            {/* Bottom inter-link shadow */}
            <line x1="1" y1={height - 0.5} x2="163" y2={height - 0.5} stroke="rgba(0,0,0,0.48)" strokeWidth="0.9" />
        </g>
    );
};

const WatchBracelet = () => {
    return (
        <g aria-hidden="true">
            {/* Upper bracelet links peeking gracefully from lugs */}
            <g opacity="0.52">
                <LinkRow y={56} height={17} alt />
            </g>
            <g opacity="0.88">
                <LinkRow y={74} height={17} />
            </g>

            {/* Curved upper fitted solid end link (matches lug width = 164px, case y = 92..118) */}
            <path
                d="M 178 92 L 342 92 L 344 126 Q 260 100 176 126 Z"
                fill="url(#steelBrushedV)"
                stroke="#2c323b"
                strokeWidth="0.7"
            />
            <path
                d="M 222 92 L 298 92 L 300 116 Q 260 102 220 116 Z"
                fill="url(#steelPolished)"
                opacity="0.82"
            />
            <path
                d="M 176 125 Q 260 99 344 125"
                fill="none"
                stroke="rgba(0,0,0,0.48)"
                strokeWidth="1.5"
            />

            {/* Curved lower fitted solid end link */}
            <path
                d="M 178 428 L 342 428 L 344 394 Q 260 420 176 394 Z"
                fill="url(#steelBrushedV)"
                stroke="#2c323b"
                strokeWidth="0.7"
            />
            <path
                d="M 222 428 L 298 428 L 300 404 Q 260 418 220 404 Z"
                fill="url(#steelPolished)"
                opacity="0.82"
            />
            <path
                d="M 176 395 Q 260 421 344 395"
                fill="none"
                stroke="rgba(0,0,0,0.48)"
                strokeWidth="1.5"
            />

            {/* Lower bracelet links */}
            <g opacity="0.88">
                <LinkRow y={429} height={17} />
            </g>
            <g opacity="0.52">
                <LinkRow y={447} height={17} alt />
            </g>
        </g>
    );
};

export default WatchBracelet;
