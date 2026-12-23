import React from 'react';

export function SchoolLogo({ variant = 'light', showTagline = true }) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="Daksh International School Home"
    >
      {/* Shield Crest Emblem */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 48 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Outer Shield */}
          <path
            d="M24 2L44 10V26C44 38.5 35.2 47.8 24 52C12.8 47.8 4 38.5 4 26V10L24 2Z"
            fill={isLight ? '#071B33' : '#102A43'}
            stroke="#D4AF37"
            strokeWidth="2.2"
          />
          {/* Inner Shield Accent */}
          <path
            d="M24 6.5L39.5 12.8V25.5C39.5 35.5 32.5 43.1 24 46.8C15.5 43.1 8.5 35.5 8.5 25.5V12.8L24 6.5Z"
            stroke="#D4AF37"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Open Book */}
          <path
            d="M14 28.5C14 28.5 18.5 26.8 24 29.5C29.5 26.8 34 28.5 34 28.5V35.5C34 35.5 29.5 33.8 24 36.5C18.5 33.8 14 35.5 14 35.5V28.5Z"
            fill="#D4AF37"
            fillOpacity="0.95"
          />
          {/* Rising Star / Flame */}
          <path
            d="M24 13L25.9 18.2L31 20L25.9 21.8L24 27L22.1 21.8L17 20L22.1 18.2L24 13Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading text-[15px] sm:text-[17px] font-bold tracking-wide transition-colors duration-300 ${
            isLight ? 'text-white' : 'text-[#102A43]'
          }`}
        >
          DAKSH INTERNATIONAL SCHOOL
        </span>
        {showTagline && (
          <span
            className={`font-nav text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${
              isLight ? 'text-[#D4AF37]' : 'text-[#64748B]'
            }`}
          >
            Empowering Minds, Shaping Futures.
          </span>
        )}
      </div>
    </a>
  );
}
