import React from 'react';

export function WoodFoodLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="16.5" stroke="#C9A15B" strokeWidth="1" strokeOpacity="0.6" />
        <path
          d="M18 7.5C15.8 11.4 12.2 14.3 12.2 19.2C12.2 22.8 14.8 25.6 18 25.6C21.2 25.6 23.8 22.8 23.8 19.2C23.8 15.6 21.6 13.6 20.1 11.2C19.6 13.2 18.2 14.1 17.8 14.4C18.5 12.2 18.6 9.9 18 7.5Z"
          stroke="#DFBD7C"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M11 28.5H25" stroke="#C9A15B" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[22px] font-semibold tracking-[0.18em] text-[#FFFFFF] leading-none">
        WOOD <span className="text-[#C9A15B]">FOOD</span>
      </span>
    </span>
  );
}

export function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-4 w-full max-w-md mx-auto">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A15B]/60" />
      {label ? (
        <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C9A15B] whitespace-nowrap">
          {label}
        </span>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="#C9A15B" strokeWidth="1" />
          <circle cx="8" cy="8" r="2" fill="#C9A15B" />
        </svg>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A15B]/60" />
    </div>
  );
}

export function ChefPlateVisual({
  title,
  subtitle,
  compact = false,
}: {
  title: string;
  subtitle: string;
  compact?: boolean;
}) {
  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 44%, rgba(201,161,91,0.28) 0%, rgba(44,29,17,0.88) 42%, #0B0A09 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(120deg, rgba(201,161,91,0.12) 0px, rgba(201,161,91,0.12) 1px, transparent 1px, transparent 18px)',
        }}
      />
      <svg
        viewBox="0 0 180 180"
        className={`relative z-10 ${compact ? 'w-24 h-24' : 'w-40 h-40'}`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="90" cy="90" r="76" stroke="#C9A15B" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="90" cy="90" r="62" stroke="#C9A15B" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="90" cy="90" r="46" stroke="#DFBD7C" strokeOpacity="0.55" strokeWidth="1.2" />
        <path
          d="M90 58C83 69 72 78 72 93C72 103.5 80 112 90 112C100 112 108 103.5 108 93C108 82.8 101.6 76.5 96.8 69.5C95.4 75 91.5 78 89.5 79C91.5 72.5 91.8 65.5 90 58Z"
          stroke="#DFBD7C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M68 122H112" stroke="#C9A15B" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M76 128H104" stroke="#C9A15B" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
      </svg>
      {!compact && (
        <div className="relative z-10 text-center mt-2 px-4">
          <p className="font-display italic text-[#DFBD7C] text-lg leading-tight">{subtitle}</p>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#F1E8D8]/65 mt-1">
            {title}
          </p>
        </div>
      )}
    </div>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
}: {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = React.useState(false);

  if (!src || failed) {
    return <ChefPlateVisual title={fallbackTitle} subtitle="Wood-Fired Kitchen" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
      decoding="async"
    />
  );
}
