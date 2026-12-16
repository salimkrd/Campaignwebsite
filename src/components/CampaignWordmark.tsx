import React from 'react';

interface CampaignWordmarkProps {
  campaignName: string;
  compact?: boolean;
  dark?: boolean;
}

/**
 * Original Campaign Logo / Wordmark developed specifically to complement
 * the official Ma'din Tricennium 30th Anniversary emblem.
 */
export const CampaignWordmark: React.FC<CampaignWordmarkProps> = ({
  campaignName,
  compact = false,
  dark = false,
}) => {
  const parts = campaignName.trim().split(/\s+/);
  const lead = parts[0] || 'Legacy';
  const suffix = parts.slice(1).join(' ') || '30';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Flowing Dual-Arc Beacon Mark */}
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5 24C12 27 19 10 33 11.5C35.5 11.8 36.5 14 35 15.5C24 15.5 17 31 6.5 27C4.8 26.4 4 24.8 5 24Z"
          fill="url(#cwUpper)"
        />
        <path
          d="M9 31.5C17 34 23 20 34.5 22.5C37.5 23.2 37.5 29 31.5 32C26 34.5 19 31.5 11 33.5C9 33.8 7.8 32 9 31.5Z"
          fill="url(#cwLower)"
        />
        <circle cx="15" cy="11.5" r="3.4" fill="#FFBC00" />
        <defs>
          <linearGradient id="cwUpper" x1="5" y1="24" x2="36" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={dark ? '#009DE0' : '#171064'} />
            <stop offset="1" stopColor="#009DE0" />
          </linearGradient>
          <linearGradient id="cwLower" x1="9" y1="32" x2="36" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00ADA9" />
            <stop offset="0.55" stopColor="#A6D418" />
            <stop offset="1" stopColor="#FFBC00" />
          </linearGradient>
        </defs>
      </svg>

      <div className="leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-editorial font-bold tracking-tight ${
              compact ? 'text-lg' : 'text-xl'
            } ${dark ? 'text-white' : 'text-[#171064]'}`}
          >
            {lead}
          </span>
          <span
            className={`font-mono-code font-semibold px-1.5 py-0.5 rounded text-[11px] tracking-wider ${
              dark ? 'bg-[#FFBC00] text-[#171064]' : 'bg-[#171064] text-[#FFBC00]'
            }`}
          >
            {suffix}
          </span>
        </div>
        {!compact && (
          <span
            className={`block text-[10px] tracking-[0.18em] uppercase font-medium mt-0.5 ${
              dark ? 'text-sky-200' : 'text-[#475069]'
            }`}
          >
            Tricennium Campaign
          </span>
        )}
      </div>
    </div>
  );
};

interface EditorialArtPlateProps {
  variant?: 'beacon' | 'heritage' | 'humanitarian' | 'ecology' | 'youth' | 'conference';
  accentColor?: string;
  code?: string;
  className?: string;
}

/**
 * Custom architectural/geometric editorial plates built in SVG so projects and
 * concept gallery items have refined visual identity without generic stock art.
 */
export const EditorialArtPlate: React.FC<EditorialArtPlateProps> = ({
  variant = 'beacon',
  accentColor = '#009DE0',
  code = '30',
  className = '',
}) => {
  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0E115E] ${className}`}>
      <svg
        viewBox="0 0 600 420"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`bg-${variant}-${code}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E115E" />
            <stop offset="55%" stopColor="#171064" />
            <stop offset="100%" stopColor="#082E4D" />
          </linearGradient>
          <linearGradient id={`ribbon-${variant}-${code}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#009DE0" />
            <stop offset="50%" stopColor="#00ADA9" />
            <stop offset="100%" stopColor="#FFBC00" />
          </linearGradient>
        </defs>

        <rect width="600" height="420" fill={`url(#bg-${variant}-${code})`} />

        {/* Architectural Grid */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="120" y1="0" x2="120" y2="420" />
          <line x1="240" y1="0" x2="240" y2="420" />
          <line x1="360" y1="0" x2="360" y2="420" />
          <line x1="480" y1="0" x2="480" y2="420" />
          <line x1="0" y1="140" x2="600" y2="140" />
          <line x1="0" y1="280" x2="600" y2="280" />
        </g>

        {variant === 'heritage' && (
          <g>
            <path
              d="M170 420 V190 C170 110 230 60 300 60 C370 60 430 110 430 190 V420"
              fill="none"
              stroke="#FFBC00"
              strokeWidth="2.5"
              strokeOpacity="0.65"
            />
            <path
              d="M210 420 V210 C210 150 250 105 300 105 C350 105 390 150 390 210 V420"
              fill="rgba(255,188,0,0.08)"
              stroke="#00ADA9"
              strokeWidth="1.5"
            />
            <circle cx="300" cy="180" r="44" fill="none" stroke="#FFBC00" strokeWidth="1.5" strokeDasharray="6 6" />
          </g>
        )}

        {variant === 'ecology' && (
          <g>
            <path
              d="M0 320 Q150 230 300 290 T600 250 L600 420 L0 420 Z"
              fill="rgba(0,173,169,0.28)"
            />
            <path
              d="M0 360 Q180 280 340 340 T600 310 L600 420 L0 420 Z"
              fill="rgba(0,157,224,0.22)"
            />
            <circle cx="460" cy="110" r="48" fill="#FFBC00" fillOpacity="0.85" />
          </g>
        )}

        {variant === 'humanitarian' && (
          <g>
            <circle cx="240" cy="210" r="95" fill="none" stroke="#00ADA9" strokeWidth="2" strokeOpacity="0.55" />
            <circle cx="330" cy="210" r="95" fill="none" stroke="#FFBC00" strokeWidth="2" strokeOpacity="0.65" />
            <circle cx="285" cy="145" r="70" fill="none" stroke="#009DE0" strokeWidth="1.5" strokeOpacity="0.55" />
          </g>
        )}

        {variant === 'youth' && (
          <g>
            <polygon points="90,340 240,120 390,340" fill="none" stroke="#009DE0" strokeWidth="2" strokeOpacity="0.7" />
            <polygon points="210,340 360,95 510,340" fill="rgba(0,157,224,0.12)" stroke="#FFBC00" strokeWidth="2" />
            <circle cx="360" cy="95" r="8" fill="#FFBC00" />
          </g>
        )}

        {(variant === 'beacon' || variant === 'conference') && (
          <g>
            <path
              d="M-20 265 C140 315 260 110 470 135 C540 144 585 180 620 215"
              fill="none"
              stroke={`url(#ribbon-${variant}-${code})`}
              strokeWidth="28"
              strokeLinecap="round"
              opacity="0.82"
            />
            <path
              d="M-20 320 C160 355 290 175 510 210 C560 218 595 245 620 270"
              fill="none"
              stroke="#FFBC00"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.78"
            />
            <circle cx="170" cy="145" r="16" fill="#FFBC00" />
          </g>
        )}

        {/* Monumental Typographic Watermark */}
        <text
          x="556"
          y="390"
          textAnchor="end"
          fill="rgba(255,255,255,0.09)"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="700"
          fontSize="140"
        >
          30
        </text>

        {/* Subtle Bottom-Left Architectural Plate Stamp */}
        <rect x="32" y="348" width="4" height="36" fill={accentColor} />
        <text
          x="46"
          y="362"
          fill="#FFBC00"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fontWeight="600"
          letterSpacing="2"
        >
          MA&apos;DIN TRICENNIUM
        </text>
        <text
          x="46"
          y="381"
          fill="rgba(255,255,255,0.85)"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="13"
          fontWeight="600"
        >
          {code} · CONCEPT PLATE
        </text>
      </svg>
    </div>
  );
};
