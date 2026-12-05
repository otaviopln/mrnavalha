import React from "react";

interface MrNavalhaLogoProps {
  variant?: "navbar" | "emblem";
  className?: string;
  pinCutoutColor?: string;
}

/**
 * Custom SVG emblem faithfully modeled after Barbearia Mr. Navalha's official logo:
 * - Two open straight razors angled symmetrically to form "M" with circular pivot pins (#C59B6D)
 * - Tall, condensed high-contrast flared-serif "MR.NAVALHA" (#F5F7F5)
 * - Gently downward-curved, widely tracked "BARBEARIA" (#F5F7F5)
 */
export function RazorMIcon({
  className = "w-10 h-7",
  pinCutoutColor = "#090B09",
}: {
  className?: string;
  pinCutoutColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left straight razor blade (sleek taper angled down-left) */}
      <path
        d="M36 14 L13.5 64.5 C12.7 66.3 13.7 68.3 15.6 68.9 L20.2 70.4 C21.8 70.9 23.5 70.1 24.2 68.6 L41.5 28.5 L39.8 16.5 Z"
        fill="#C59B6D"
      />
      {/* Left blade spine heel */}
      <path
        d="M39.8 16.5 L44.0 11.2 C44.8 10.1 43.8 8.7 42.4 9.1 L37.6 11.0 Z"
        fill="#C59B6D"
      />

      {/* Right straight razor blade (sleek taper angled down-right) */}
      <path
        d="M84 14 L106.5 64.5 C107.3 66.3 106.3 68.3 104.4 68.9 L99.8 70.4 C98.2 70.9 96.5 70.1 95.8 68.6 L78.5 28.5 L80.2 16.5 Z"
        fill="#C59B6D"
      />
      {/* Right blade spine heel */}
      <path
        d="M80.2 16.5 L76.0 11.2 C75.2 10.1 76.2 8.7 77.6 9.1 L82.4 11.0 Z"
        fill="#C59B6D"
      />

      {/* Left handle (curves inward toward center vertex) */}
      <path
        d="M35.2 8.4 C37.4 5.7 41.9 5.9 43.7 8.9 L57.5 37.8 C59.4 41.9 59.6 46.7 57.9 51.0 L55.0 58.2 C53.8 61.2 49.5 61.1 48.4 58.0 L34.0 14.0 C33.3 11.9 33.8 9.9 35.2 8.4 Z"
        fill="#C59B6D"
      />

      {/* Right handle (crosses subtly in front at center bottom vertex) */}
      <path
        d="M84.8 8.4 C82.6 5.7 78.1 5.9 76.3 8.9 L60.2 42.6 C57.6 48.1 55.9 54.8 54.5 63.0 C53.8 67.3 56.9 71.2 61.1 71.2 C64.2 71.2 66.8 69.1 67.6 66.1 L86.0 14.0 C86.7 11.9 86.2 9.9 84.8 8.4 Z"
        fill="#C59B6D"
        stroke={pinCutoutColor}
        strokeWidth="1.5"
      />

      {/* Circular pivot pins at top corners */}
      <circle cx="39.5" cy="11.1" r="2.1" fill={pinCutoutColor} />
      <circle cx="80.5" cy="11.1" r="2.1" fill={pinCutoutColor} />
    </svg>
  );
}

/**
 * Vector condensed flared-serif "MR.NAVALHA" wordmark matching the official logo.
 * ViewBox coordinates: x=24..253, y=88..126.
 */
function CondensedFlaredWordmark() {
  return (
    <g fill="#F5F7F5" transform="translate(1.5, 0)">
      {/* M */}
      <path d="M22.5 88 H29.5 L36 111.5 L42.5 88 H49.5 L48.2 89.6 V124.4 L49.8 126 H42.5 L44 124.4 V97.5 L36.8 123 H35.2 L28 97.5 V124.4 L29.5 126 H22.5 L24 124.4 V89.6 Z" />
      {/* R */}
      <path d="M53.5 88 H65.5 C70.8 88 73.5 91.2 73.5 97.5 C73.5 103.2 71 106.3 66.8 107.4 L73.5 124.2 L75.2 126 H68.4 L67 124.2 L61.5 108 H59.2 V124.4 L60.8 126 H53.5 L55 124.4 V89.6 Z M59.2 92 V104.2 H64.4 C67.3 104.2 68.5 102.3 68.5 98.1 C68.5 93.8 67.3 92 64.4 92 Z" />
      {/* Dot */}
      <circle cx="79.5" cy="122.4" r="3.3" />
      {/* N */}
      <path d="M86 88 H91.8 L101.8 113.8 V89.6 L100.3 88 H107 L105.5 89.6 V126 H100.8 L90.2 98.8 V124.4 L91.8 126 H85.8 L87.2 124.4 V89.6 Z" />
      {/* A */}
      <path d="M119.2 88 H123.8 L131.6 124.4 L133.2 126 H125.6 L126.9 124.4 L125.1 115.6 H117.6 L115.8 124.4 L117.2 126 H110.2 L111.7 124.4 Z M118.4 111.5 H124.3 L121.4 96.4 Z" />
      {/* V */}
      <path d="M134.2 88 H141.6 L140.2 89.6 L145.5 115.5 L150.8 89.6 L149.4 88 H156.6 L155 89.8 L147.6 126 H143.2 L135.8 89.8 Z" />
      {/* A */}
      <path d="M167.2 88 H171.8 L179.6 124.4 L181.2 126 H173.6 L174.9 124.4 L173.1 115.6 H165.6 L163.8 124.4 L165.2 126 H158.2 L159.7 124.4 Z M166.4 111.5 H172.3 L169.4 96.4 Z" />
      {/* L */}
      <path d="M184.5 88 H191.8 L190.2 89.6 V121.6 H198.8 L201.5 118.6 L201.8 126 H184.5 L186 124.4 V89.6 Z" />
      {/* H */}
      <path d="M206 88 H213.2 L211.7 89.6 V104.5 H222 V89.6 L220.5 88 H227.7 L226.2 89.6 V124.4 L227.7 126 H220.5 L222 124.4 V108.6 H211.7 V124.4 L213.2 126 H206 L207.5 124.4 V89.6 Z" />
      {/* A */}
      <path d="M240.2 88 H244.8 L252.6 124.4 L254.2 126 H246.6 L247.9 124.4 L246.1 115.6 H238.6 L236.8 124.4 L238.2 126 H231.2 L232.7 124.4 Z M239.4 111.5 H245.3 L242.4 96.4 Z" />
    </g>
  );
}

export function MrNavalhaLogo({
  variant = "navbar",
  className = "",
  pinCutoutColor = "#090B09",
}: MrNavalhaLogoProps) {
  if (variant === "navbar") {
    return (
      <span className={`inline-flex items-center gap-2 sm:gap-3 select-none ${className}`}>
        <RazorMIcon
          className="w-10 h-7 sm:w-14 sm:h-9 shrink-0"
          pinCutoutColor={pinCutoutColor}
        />
        <span className="inline-flex flex-col leading-none">
          <span className="font-display text-lg sm:text-2xl font-bold tracking-[0.06em] sm:tracking-[0.07em] text-[#F5F7F5] uppercase whitespace-nowrap">
            MR<span className="text-[#F5F7F5]">.</span>NAVALHA
          </span>
          <span className="text-[8px] sm:text-[10px] font-semibold tracking-[0.33em] sm:tracking-[0.38em] text-[#F5F7F5]/85 uppercase whitespace-nowrap mt-0.5 pl-[1px]">
            BARBEARIA
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 280 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-56 sm:w-64 h-auto"
        role="img"
        aria-label="Logo oficial Barbearia Mr. Navalha"
      >
        <defs>
          <path id="mr-navalha-barbearia-arc" d="M 52 146 Q 140 168 228 146" />
        </defs>

        {/* Crossed-razors M centered at top */}
        <g transform="translate(80, 4)">
          <path
            d="M36 14 L13.5 64.5 C12.7 66.3 13.7 68.3 15.6 68.9 L20.2 70.4 C21.8 70.9 23.5 70.1 24.2 68.6 L41.5 28.5 L39.8 16.5 Z"
            fill="#C59B6D"
          />
          <path
            d="M39.8 16.5 L44.0 11.2 C44.8 10.1 43.8 8.7 42.4 9.1 L37.6 11.0 Z"
            fill="#C59B6D"
          />
          <path
            d="M84 14 L106.5 64.5 C107.3 66.3 106.3 68.3 104.4 68.9 L99.8 70.4 C98.2 70.9 96.5 70.1 95.8 68.6 L78.5 28.5 L80.2 16.5 Z"
            fill="#C59B6D"
          />
          <path
            d="M80.2 16.5 L76.0 11.2 C75.2 10.1 76.2 8.7 77.6 9.1 L82.4 11.0 Z"
            fill="#C59B6D"
          />
          <path
            d="M35.2 8.4 C37.4 5.7 41.9 5.9 43.7 8.9 L57.5 37.8 C59.4 41.9 59.6 46.7 57.9 51.0 L55.0 58.2 C53.8 61.2 49.5 61.1 48.4 58.0 L34.0 14.0 C33.3 11.9 33.8 9.9 35.2 8.4 Z"
            fill="#C59B6D"
          />
          <path
            d="M84.8 8.4 C82.6 5.7 78.1 5.9 76.3 8.9 L60.2 42.6 C57.6 48.1 55.9 54.8 54.5 63.0 C53.8 67.3 56.9 71.2 61.1 71.2 C64.2 71.2 66.8 69.1 67.6 66.1 L86.0 14.0 C86.7 11.9 86.2 9.9 84.8 8.4 Z"
            fill="#C59B6D"
            stroke={pinCutoutColor}
            strokeWidth="1.5"
          />
          <circle cx="39.5" cy="11.1" r="2.1" fill={pinCutoutColor} />
          <circle cx="80.5" cy="11.1" r="2.1" fill={pinCutoutColor} />
        </g>

        {/* Tall condensed flared-serif MR.NAVALHA */}
        <CondensedFlaredWordmark />

        {/* Gently downward-curved, widely tracked BARBEARIA */}
        <text
          fill="#F5F7F5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          fontSize="13.5"
          letterSpacing="6.5"
        >
          <textPath
            href="#mr-navalha-barbearia-arc"
            startOffset="50%"
            textAnchor="middle"
          >
            BARBEARIA
          </textPath>
        </text>
      </svg>
    </div>
  );
}
