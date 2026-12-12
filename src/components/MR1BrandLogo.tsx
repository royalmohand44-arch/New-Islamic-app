import React from 'react';

export interface MR1BrandLogoProps {
  className?: string;
  size?: number | string;
  color?: string;
  variant?: 'full' | 'monogram';
  style?: React.CSSProperties;
}

/**
 * MR1 Official Brand Logo (مهند رجب MR1).
 * The production mark is the supplied transparent logo artwork; the component
 * keeps the same public API so existing screens do not need to change.
 */
export const MR1BrandLogo: React.FC<MR1BrandLogoProps> = ({
  className = 'w-12 h-12',
  size,
  style,
}) => {
  const dimensionProps = size ? { width: size, height: size } : {};

  return (
    <img
      src="/images/mr1-logo.webp"
      alt="MR1 - مهند رجب"
      draggable={false}
      className={`inline-block shrink-0 object-contain select-none ${className}`}
      style={style}
      {...dimensionProps}
    />
  );
};

export default MR1BrandLogo;
