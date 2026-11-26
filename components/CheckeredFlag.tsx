interface CheckeredFlagProps {
  className?: string;
  position?: "top" | "bottom";
}

/**
 * Checkered flag wave decoration inspired by racing aesthetics.
 */
export function CheckeredFlag({ className = "", position = "top" }: CheckeredFlagProps) {
  if (position === "bottom") {
    return (
      <svg
        className={`pointer-events-none select-none opacity-80 ${className}`}
        viewBox="0 0 280 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="checkers-b" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="7" height="7" fill="#ffffff" />
            <rect x="7" width="7" height="7" fill="#111111" />
            <rect y="7" width="7" height="7" fill="#111111" />
            <rect x="7" y="7" width="7" height="7" fill="#ffffff" />
          </pattern>
          <linearGradient id="flag-fade-b" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="flag-mask-b">
            <path
              d="M0 90 Q 60 40, 140 60 T 280 20 L 280 90 Z"
              fill="url(#flag-fade-b)"
            />
          </mask>
        </defs>
        <path
          d="M0 90 Q 60 40, 140 60 T 280 20 L 280 90 Z"
          fill="url(#checkers-b)"
          mask="url(#flag-mask-b)"
        />
        <path
          d="M0 90 Q 60 40, 140 60 T 280 20"
          stroke="#FF8C00"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
      </svg>
    );
  }

  return (
    <svg
      className={`pointer-events-none select-none opacity-85 ${className}`}
      viewBox="0 0 320 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="checkers-t" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#ffffff" />
          <rect x="7" width="7" height="7" fill="#111111" />
          <rect y="7" width="7" height="7" fill="#111111" />
          <rect x="7" y="7" width="7" height="7" fill="#ffffff" />
        </pattern>
        <linearGradient id="flag-fade-t" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id="flag-mask-t">
          <path
            d="M0 0 L 320 0 Q 230 40, 150 25 T 0 85 Z"
            fill="url(#flag-fade-t)"
          />
        </mask>
      </defs>
      <path
        d="M0 0 L 320 0 Q 230 40, 150 25 T 0 85 Z"
        fill="url(#checkers-t)"
        mask="url(#flag-mask-t)"
      />
      <path
        d="M0 85 Q 80 50, 150 25 T 320 0"
        stroke="#FF8C00"
        strokeWidth="2.5"
        fill="none"
        opacity="0.8"
      />
    </svg>
  );
}
