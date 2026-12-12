import React from 'react';

export function toArabicDigits(num: number | string): string {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (d) => arabicDigits[parseInt(d, 10)]);
}

export const InstagramIcon: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`inline-block shrink-0 ${className}`}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const SparkleStar: React.FC<{
  className?: string;
  color?: string;
  size?: number;
}> = ({ className = '', color = '#7E78D2', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    className={`inline-block shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path d="M12 0C12.7 7.5 16.5 11.3 24 12C16.5 12.7 12.7 16.5 12 24C11.3 16.5 7.5 12.7 0 12C7.5 11.3 11.3 7.5 12 0Z" />
  </svg>
);

export const VectorCursorArrow: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    className={`inline-block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M5.5 4.5L26.5 12.2C28.1 12.8 28.2 15.1 26.6 15.8L18.2 19.3L14.7 27.7C14.0 29.3 11.7 29.2 11.1 27.6L3.4 6.6C2.9 5.2 4.1 4.0 5.5 4.5Z"
      fill="#1C1C1C"
      stroke="#1C1C1C"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const VectorSelectionBox: React.FC<{
  children: React.ReactNode;
  className?: string;
  boxClassName?: string;
  showCursor?: boolean;
  borderColor?: string;
}> = ({
  children,
  className = '',
  boxClassName = 'bg-[#F9F6F0] text-[#1C1C1C]',
  showCursor = true,
  borderColor = '#7E78D2',
}) => {
  return (
    <div className={`relative inline-block ${className}`}>
      {showCursor && (
        <div className="absolute -top-5 -left-6 z-20 animate-float-cursor">
          <VectorCursorArrow size={26} />
        </div>
      )}

      <div
        className={`relative border-2 ${boxClassName}`}
        style={{ borderColor }}
      >
        <span
          className="absolute -top-1.5 -left-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute -top-1.5 -right-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute top-1/2 -translate-y-1/2 -right-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute -bottom-1.5 -left-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />
        <span
          className="absolute -bottom-1.5 -right-1.5 w-2 h-2 bg-white border-2 z-10"
          style={{ borderColor }}
        />

        {children}
      </div>
    </div>
  );
};

export const NeoWindowCard: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'cream' | 'dark';
  headerAction?: React.ReactNode;
}> = ({
  title,
  subtitle,
  children,
  className = '',
  variant = 'cream',
  headerAction,
}) => {
  const isCream = variant === 'cream';
  return (
    <div
      className={`${
        isCream ? 'neo-window-card' : 'neo-dark-card'
      } overflow-hidden transition-all duration-300 ${className}`}
    >
      <div
        className={`flex items-center justify-between px-3.5 py-2 border-b ${
          isCream
            ? 'border-[#D5C3A6] bg-[#F4EFE4]'
            : 'border-[#C5B091]/25 bg-[#1E1E1E]'
        }`}
      >
        <div className="flex items-center gap-2">
          <SparkleStar size={14} className="animate-sparkle" />
          <h3
            className={`font-bold text-sm sm:text-base tracking-wide ${
              isCream ? 'text-[#1C1C1C]' : 'text-[#F7F5F0]'
            }`}
          >
            {title}
          </h3>
          {subtitle && (
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                isCream
                  ? 'bg-[#E2CEAD]/60 text-[#3A3227]'
                  : 'bg-[#E2CEAD]/15 text-[#E2CEAD]'
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {headerAction}
          <div
            className="flex items-center gap-1.5 select-none font-num text-xs font-bold text-[#B99E76]"
            aria-hidden="true"
          >
            <span>-</span>
            <span className="inline-block w-2 h-2 border border-[#B99E76] rounded-[1px]" />
            <span>×</span>
          </div>
        </div>
      </div>

      <div className="p-3.5 sm:p-4">{children}</div>
    </div>
  );
};

export const SegmentedProgressBar: React.FC<{
  percentage: number;
  badgeText: string;
  label?: string;
  sublabel?: string;
  segments?: number;
  onClick?: () => void;
}> = ({
  percentage,
  badgeText,
  label,
  sublabel,
  segments = 10,
  onClick,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const filledSegments = Math.round((clamped / 100) * segments);

  return (
    <div
      onClick={onClick}
      className={`group flex flex-col gap-1 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {(label || sublabel) && (
        <div className="flex items-center justify-between text-xs px-1">
          <span className="text-[#E7E2D8] font-medium group-hover:text-[#E2CEAD] transition-colors">
            {label}
          </span>
          {sublabel && (
            <span className="text-[#9E988E] text-[11px]">{sublabel}</span>
          )}
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-[#F7F5F0] text-[#1C1C1C] font-bold text-[11px] flex items-center justify-center shrink-0 shadow-sm border border-[#C5B091]">
          {badgeText}
        </div>

        <div className="flex-1 h-4 bg-[#343434] rounded-full p-0.5 flex items-center gap-0.5 overflow-hidden border border-white/5">
          {Array.from({ length: segments }).map((_, idx) => {
            const isFilled = idx < filledSegments;
            return (
              <div
                key={idx}
                className={`h-full flex-1 transition-all duration-300 first:rounded-r-full last:rounded-l-full ${
                  isFilled
                    ? 'bg-[#E2CEAD]'
                    : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        <div className="w-10 text-left font-num text-xs text-[#A9A297] font-bold shrink-0">
          {toArabicDigits(clamped)}٪
        </div>
      </div>
    </div>
  );
};

export const TornPaperDivider: React.FC = () => (
  <div className="relative w-full overflow-hidden select-none leading-none -mt-8 z-10 pointer-events-none">
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-10 sm:h-16 md:h-20 preserve-3d"
      preserveAspectRatio="none"
    >
      <path
        d="M0 15L48 28L95 19L150 42L215 36L285 68L360 88L450 102L535 110L720 112L905 105L1010 85L1110 60L1215 36L1305 20L1380 10L1440 5V120H0V15Z"
        fill="#F5F3EE"
      />
      <path
        d="M0 20L55 30L115 24L180 44L260 42L340 72L430 92L530 110L720 114L910 106L1020 86L1130 62L1240 38L1340 22L1440 10"
        stroke="#C5B091"
        strokeWidth="1.5"
        strokeDasharray="5 3"
        opacity="0.5"
      />
      <path
        d="M0 110L360 110L540 110L720 110L1080 110L1440 110V120H0V110Z"
        fill="#1C1C1C"
      />
    </svg>
  </div>
);
