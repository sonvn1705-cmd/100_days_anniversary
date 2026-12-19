import React from 'react';

interface EmblemProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'gold' | 'cream' | 'forest' | 'seal';
}

export const FishAndCatEmblem: React.FC<EmblemProps> = ({
  className = '',
  size = 'md',
  variant = 'gold',
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  }[size];

  const colorClasses = {
    gold: 'text-[#C9AE78]',
    cream: 'text-[#F5F0E5]',
    forest: 'text-[#173F35]',
    seal: 'text-[#12352C]',
  }[variant];

  return (
    <div className={`inline-flex items-center justify-center relative ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeClasses} ${colorClasses} transition-transform duration-500`}
      >
        {/* Outer botanical laurels / delicate circular vine */}
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 3"
          opacity="0.65"
        />
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.9"
        />

        {/* Delicate stars at cardinal points */}
        <path d="M60 14 L61.5 17.5 L65 19 L61.5 20.5 L60 24 L58.5 20.5 L55 19 L58.5 17.5 Z" fill="currentColor" opacity="0.8" />
        <path d="M60 96 L61.5 99.5 L65 101 L61.5 102.5 L60 106 L58.5 102.5 L55 101 L58.5 99.5 Z" fill="currentColor" opacity="0.8" />

        {/* Minimalist graceful Fisch (Fish) swimming upwards in curve */}
        <g transform="translate(18, 16)">
          {/* Fish body curve */}
          <path
            d="M26 38 C28 26, 42 22, 54 32 C58 35, 62 42, 60 48 C56 54, 46 54, 38 48 C32 44, 28 40, 26 38 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Fish tail fin */}
          <path
            d="M26 38 C20 34, 14 32, 11 36 C13 40, 18 42, 22 43 C16 46, 12 50, 14 54 C18 53, 23 48, 27 41"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Gentle fin & eye */}
          <path
            d="M44 42 C46 45, 48 48, 47 51"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="53" cy="36" r="1.3" fill="currentColor" />
          {/* Subtle water ripple */}
          <path
            d="M58 29 C62 28, 66 30, 68 33"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>

        {/* Minimalist peaceful Minou (Cat) curled asleep below */}
        <g transform="translate(24, 42)">
          {/* Curled cat body */}
          <path
            d="M24 38 C24 26, 36 20, 48 24 C56 26, 62 34, 60 44 C58 52, 46 56, 36 56 C26 56, 22 48, 24 38 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Cat ears */}
          <path
            d="M26 30 L28 22 L34 26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 24 L42 21 L44 28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Gentle sleeping eye line */}
          <path
            d="M31 33 C33 35, 36 35, 38 33"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Curled long tail wrapped gracefully around */}
          <path
            d="M58 45 C65 42, 69 48, 66 54 C62 60, 48 62, 36 60 C26 59, 18 52, 20 44"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
};
