import React from 'react';

interface XenosEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Custom faceted metallic XENOS "X" emblem:
 * Twin aerodynamic blades intersecting at a luminous diamond prism core.
 */
export const XenosEmblem: React.FC<XenosEmblemProps> = ({className = '', size = 36}) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`x-blade-light-${uid}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#D4D8E0" />
          <stop offset="100%" stopColor="#6B7280" />
        </linearGradient>
        <linearGradient id={`x-blade-dark-${uid}`} x1="56" y1="6" x2="8" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`x-prism-${uid}`} x1="32" y1="22" x2="32" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* Outer precision hexagonal stealth frame (subtle hairline) */}
      <path
        d="M32 3L57 17.5V46.5L32 61L7 46.5V17.5L32 3Z"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
        fill="rgba(255,255,255,0.02)"
      />

      {/* Primary ascending-to-descending razor blade */}
      <path
        d="M14 14H23.5L35 29.8L29.5 34.2L14 14Z"
        fill={`url(#x-blade-light-${uid})`}
      />
      <path
        d="M29 33.8L34.5 29.5L50 50H40.5L29 33.8Z"
        fill={`url(#x-blade-light-${uid})`}
      />

      {/* Counter-intersecting speed blade with clean negative-space gap */}
      <path
        d="M50 14H40.8L33.2 24.4L37.8 29L50 14Z"
        fill={`url(#x-blade-dark-${uid})`}
      />
      <path
        d="M26.2 35L30.8 39.6L23.2 50H14L26.2 35Z"
        fill={`url(#x-blade-dark-${uid})`}
      />

      {/* Specular edge highlights */}
      <path d="M14 14H23.5L31.6 25.1" stroke="rgba(255,255,255,0.85)" strokeWidth="0.8" />
      <path d="M40.5 50H50L38.2 34.4" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />

      {/* Center diamond prism core */}
      <path
        d="M32 25.5L38.5 32L32 38.5L25.5 32L32 25.5Z"
        fill={`url(#x-prism-${uid})`}
      />
      <path d="M32 27.6L36.4 32L32 36.4L27.6 32L32 27.6Z" fill="#050507" />
      <circle cx="32" cy="32" r="1.4" fill="#FFFFFF" />
    </svg>
  );
};

interface XenosLockupProps {
  size?: 'sm' | 'md' | 'lg';
}

export const XenosLockup: React.FC<XenosLockupProps> = ({size = 'md'}) => {
  const emblemSize = size === 'sm' ? 28 : size === 'lg' ? 42 : 34;
  const textSize =
    size === 'sm' ? 'text-base tracking-[0.24em]' : size === 'lg' ? 'text-xl tracking-[0.28em]' : 'text-lg tracking-[0.24em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <XenosEmblem size={emblemSize} className="shrink-0" />
      <span className={`font-display font-semibold text-white uppercase ${textSize}`}>
        XENOS
      </span>
    </span>
  );
};

export const XBrandIcon: React.FC<{className?: string}> = ({className = 'w-4 h-4'}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
