interface LogoProps {
  className?: string;
}

export function WhoGmpLogo({ className = 'w-16 h-16' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="37" stroke="#012D1D" strokeWidth="2" />
      <circle
        cx="40"
        cy="40"
        r="31"
        stroke="#9B4500"
        strokeWidth="1.25"
        strokeDasharray="3 2.5"
      />
      <circle cx="40" cy="40" r="24" fill="#012D1D" />
      <ellipse
        cx="40"
        cy="40"
        rx="11"
        ry="18"
        stroke="#A5D0B9"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <line
        x1="20"
        y1="40"
        x2="60"
        y2="40"
        stroke="#A5D0B9"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <rect
        x="11"
        y="31"
        width="58"
        height="18"
        rx="9"
        fill="#FFFFFF"
        stroke="#012D1D"
        strokeWidth="1.5"
      />
      <text
        x="40"
        y="43.5"
        textAnchor="middle"
        fill="#012D1D"
        fontSize="10"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.5"
      >
        WHO-GMP
      </text>
      <text
        x="40"
        y="21"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.5"
        fontWeight="600"
        fontFamily="Spline Sans Mono, monospace"
        letterSpacing="1"
      >
        CERTIFIED
      </text>
      <text
        x="40"
        y="62"
        textAnchor="middle"
        fill="#A5D0B9"
        fontSize="6.2"
        fontWeight="600"
        fontFamily="Spline Sans Mono, monospace"
        letterSpacing="0.8"
      >
        COPP READY
      </text>
    </svg>
  );
}

export function IsoCertifiedLogo({ className = 'w-16 h-16' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 5L69 18V41C69 57.5 56.8 69.8 40 75C23.2 69.8 11 57.5 11 41V18L40 5Z"
        fill="#F3F4F1"
        stroke="#012D1D"
        strokeWidth="2"
      />
      <path
        d="M40 11L63 21.5V40.5C63 53.8 53.3 63.7 40 68.5C26.7 63.7 17 53.8 17 40.5V21.5L40 11Z"
        stroke="#526259"
        strokeWidth="1.2"
      />
      <text
        x="40"
        y="37"
        textAnchor="middle"
        fill="#012D1D"
        fontSize="16"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1"
      >
        ISO
      </text>
      <line x1="25" y1="43" x2="55" y2="43" stroke="#9B4500" strokeWidth="1.5" />
      <text
        x="40"
        y="53"
        textAnchor="middle"
        fill="#414844"
        fontSize="7.2"
        fontWeight="600"
        fontFamily="Spline Sans Mono, monospace"
      >
        9001 · 22000
      </text>
      <text
        x="40"
        y="61.5"
        textAnchor="middle"
        fill="#9B4500"
        fontSize="6"
        fontWeight="600"
        fontFamily="Spline Sans Mono, monospace"
        letterSpacing="0.5"
      >
        QUALITY &amp; FSMS
      </text>
    </svg>
  );
}

export function AyushPremiumLogo({ className = 'w-16 h-16' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="5"
        y="5"
        width="70"
        height="70"
        rx="16"
        fill="#012D1D"
      />
      <rect
        x="10"
        y="10"
        width="60"
        height="60"
        rx="12"
        stroke="#A5D0B9"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      {/* Stylized botanical lotus/leaf emblem */}
      <path
        d="M40 18C44.5 24 46 31.5 40 38C34 31.5 35.5 24 40 18Z"
        fill="#A5D0B9"
      />
      <path
        d="M27 27C33.5 27.5 38.5 32 40 38C33 38.5 28 33.5 27 27Z"
        fill="#F98740"
        fillOpacity="0.9"
      />
      <path
        d="M53 27C46.5 27.5 41.5 32 40 38C47 38.5 52 33.5 53 27Z"
        fill="#F98740"
        fillOpacity="0.9"
      />
      <text
        x="40"
        y="53"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.2"
      >
        AYUSH
      </text>
      <text
        x="40"
        y="63"
        textAnchor="middle"
        fill="#A5D0B9"
        fontSize="6.4"
        fontWeight="600"
        fontFamily="Spline Sans Mono, monospace"
        letterSpacing="0.8"
      >
        PREMIUM MARK
      </text>
    </svg>
  );
}
