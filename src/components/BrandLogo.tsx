import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'icon' | 'horizontal' | 'vertical' | 'monochrome';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 rounded-lg', text: 'text-base', sub: 'text-[10px]' },
  md: { box: 'w-9 h-9 rounded-xl', text: 'text-lg', sub: 'text-[10px]' },
  lg: { box: 'w-12 h-12 rounded-xl', text: 'text-xl sm:text-2xl', sub: 'text-xs' },
  xl: { box: 'w-20 h-20 rounded-2xl', text: 'text-2xl', sub: 'text-xs' },
};

export function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const dims = SIZE_MAP[size];

  const emblemSrc =
    variant === 'monochrome'
      ? '/assets/branding/primary-logo.svg'
      : '/assets/branding/primary-logo.png';

  const emblem = (
    <div
      className={`relative shrink-0 overflow-hidden bg-[#0B1220] border border-slate-300/60 dark:border-slate-700/80 shadow-xs ${dims.box} ${
        variant === 'monochrome' ? 'grayscale contrast-125' : ''
      }`}
    >
      {!imgFailed ? (
        <img
          src={emblemSrc}
          alt="Yaqoot Nawab Official Crowned Wolf Emblem"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <svg viewBox="0 0 128 128" fill="none" className="w-full h-full">
          <rect width="128" height="128" fill="#0B1220" />
          <path d="M41 44L35 26L50 35L64 18L78 35L93 26L87 44H41Z" fill="#CBD5E1" />
          <path d="M64 25L68.5 32.5L64 40L59.5 32.5L64 25Z" fill="#2563EB" />
          <path
            d="M35 47L26 35L30 56L22 68L31 74L27 83L40 94L64 111L88 94L101 83L97 74L106 68L98 56L102 35L93 47L78 49L64 56L50 49L35 47Z"
            fill="#111D35"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path d="M64 56L54 63L64 80L74 63L64 56Z" fill="#2563EB" />
        </svg>
      )}
    </div>
  );

  if (variant === 'icon') {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  if (variant === 'vertical') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-2.5 ${className}`}>
        {emblem}
        <div>
          <div className={`font-display font-bold tracking-tight text-foreground leading-tight ${dims.text}`}>
            Yaqoot Nawab
          </div>
          {showTagline && (
            <div className={`text-muted-foreground font-medium tracking-wide mt-0.5 ${dims.sub}`}>
              IT PM · Tech Lead · AI Architect
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {emblem}
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight text-foreground ${dims.text}`}>
          Yaqoot Nawab
        </span>
        {showTagline && (
          <span className={`text-muted-foreground font-medium mt-1 ${dims.sub}`}>
            IT PM · Tech Lead · AI Architect
          </span>
        )}
      </span>
    </span>
  );
}
