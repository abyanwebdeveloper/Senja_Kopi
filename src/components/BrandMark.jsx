import { useId } from 'react';

const CUP_PATH = 'M222 206 H350 L343 274 C340 300 320 317 292 318 H282 C254 317 234 300 231 274 Z';
const HANDLE_PATH = 'M352 232 C382 222 402 238 399 260 C396 284 374 294 344 288';
const HORIZON_PATH =
  'M10 310 C70 292 120 286 175 293 C225 299 245 322 292 322 C338 322 352 302 398 305 C448 308 488 322 560 318 L560 580 L10 580 Z';

export default function BrandMark({ size = 38, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const skyId = `sky-${uid}`;
  const glowId = `glow-${uid}`;
  const artClipId = `art-${uid}`;
  const cupClipId = `cup-${uid}`;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 570 570"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={artClipId}>
          <circle cx="285" cy="285" r="257" />
        </clipPath>
        <clipPath id={cupClipId}>
          <path d={CUP_PATH} />
        </clipPath>
        <linearGradient id={skyId} x1="285" y1="20" x2="285" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F9B72C" />
          <stop offset="0.18" stopColor="#F69F27" />
          <stop offset="0.24" stopColor="#F69F27" />
          <stop offset="0.241" stopColor="#F4842B" />
          <stop offset="0.4" stopColor="#F4842B" />
          <stop offset="0.407" stopColor="#F06733" />
          <stop offset="0.58" stopColor="#F06733" />
          <stop offset="0.586" stopColor="#E9483B" />
          <stop offset="0.78" stopColor="#E9483B" />
          <stop offset="0.786" stopColor="#CE2B3C" />
          <stop offset="1" stopColor="#B01A30" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4D2" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#FFD37A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFB347" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer badge ring */}
      <circle cx="285" cy="285" r="266" fill="#0B0E22" />

      <g clipPath={`url(#${artClipId})`}>
        {/* Sunset sky */}
        <rect x="0" y="0" width="570" height="360" fill={`url(#${skyId})`} />

        {/* Sun + steam */}
        <circle cx="285" cy="124" r="74" fill={`url(#${glowId})`} />
        <circle cx="285" cy="124" r="19" fill="#FFF9EA" />
        <path
          d="M286 150 C270 160 298 168 292 182 C288 192 272 196 284 208"
          stroke="#FFD9A8"
          strokeOpacity="0.78"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Horizon wave */}
        <path d={HORIZON_PATH} fill="#0C1024" />

        {/* Cup handle */}
        <path d={HANDLE_PATH} stroke="#0A0D20" strokeWidth="27" strokeLinecap="round" />
        <path d={HANDLE_PATH} stroke="#FBE2C2" strokeWidth="12" strokeLinecap="round" />

        {/* Cup body */}
        <path d={CUP_PATH} fill="#FBE2C2" />
        <g clipPath={`url(#${cupClipId})`}>
          <rect x="288" y="206" width="12" height="114" fill="#FFF4E0" fillOpacity="0.65" />
        </g>
        <path d={CUP_PATH} stroke="#0A0D20" strokeWidth="8" strokeLinejoin="round" />

        {/* Divider */}
        <path d="M90 352 H480" stroke="#FDF8EF" strokeWidth="7" strokeLinecap="round" />

        {/* Wordmark */}
        <text
          x="285"
          y="422"
          textAnchor="middle"
          fill="#FDF9F0"
          fontFamily="Manrope, 'Trebuchet MS', Arial, sans-serif"
          fontSize="58"
          fontWeight="800"
          letterSpacing="13"
          textLength="372"
          lengthAdjust="spacingAndGlyphs"
        >
          COFFEE
        </text>
        <text
          x="285"
          y="493"
          textAnchor="middle"
          fill="#FDF9F0"
          fontFamily="Fraunces, Georgia, 'Times New Roman', serif"
          fontSize="55"
          fontStyle="italic"
          fontWeight="650"
          letterSpacing="2"
          textLength="170"
          lengthAdjust="spacingAndGlyphs"
          style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}
        >
          SENJA
        </text>

        {/* Stars */}
        <path
          d="M182 460 L185.23 468.55 L194.36 468.98 L187.23 474.7 L189.64 483.52 L182 478.5 L174.36 483.52 L176.77 474.7 L169.64 468.98 L178.77 468.55 Z"
          fill="#FDF9F0"
        />
        <path
          d="M391 460 L394.23 468.55 L403.36 468.98 L396.23 474.7 L398.64 483.52 L391 478.5 L383.36 483.52 L385.77 474.7 L378.64 468.98 L387.77 468.55 Z"
          fill="#FDF9F0"
        />
      </g>
    </svg>
  );
}
