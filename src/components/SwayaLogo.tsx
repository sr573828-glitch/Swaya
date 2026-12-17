interface SwayaLogoProps {
  variant?: 'light' | 'dark';
  showHindiTagline?: boolean;
  showEnglishTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function SwayaLogo({
  variant = 'dark',
  showHindiTagline = true,
  showEnglishTagline = false,
  size = 'md',
}: SwayaLogoProps) {
  const textColor = variant === 'light' ? 'text-[#FAF6F0]' : 'text-[#4A1024]';
  const accentColor = variant === 'light' ? '#DFC48C' : '#C6A25E';
  const hindiColor = variant === 'light' ? 'text-[#DFC48C]' : 'text-[#8B6A2E]';
  const subColor = variant === 'light' ? 'text-[#FAF6F0]/75' : 'text-[#5E4A50]';

  const titleClasses =
    size === 'lg'
      ? 'text-4xl sm:text-5xl tracking-[0.18em]'
      : size === 'sm'
        ? 'text-xl sm:text-2xl tracking-[0.16em]'
        : 'text-3xl tracking-[0.16em]';

  return (
    <div className="inline-flex flex-col items-center text-center select-none">
      {/* Subtle Rajasthani arch finial crest */}
      <svg
        width={size === 'lg' ? 40 : 28}
        height={size === 'lg' ? 18 : 13}
        viewBox="0 0 40 18"
        fill="none"
        className="mb-1"
        aria-hidden="true"
      >
        <path
          d="M2 16 Q4 10 10 10 Q13 5 20 2 Q27 5 30 10 Q36 10 38 16"
          stroke={accentColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="11" r="1.6" fill={accentColor} />
      </svg>

      <span className={`font-display font-semibold uppercase leading-none ${titleClasses} ${textColor}`}>
        Swaya
      </span>

      {showHindiTagline && (
        <span
          className={`mt-1.5 text-xs sm:text-sm tracking-[0.04em] ${hindiColor}`}
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          परिधान को नई पहचान
        </span>
      )}

      {showEnglishTagline && (
        <span className={`mt-1.5 text-xs tracking-[0.08em] ${subColor}`}>
          Ethnic, yet Modern. Every Occasion, Your Expression.
        </span>
      )}
    </div>
  );
}
