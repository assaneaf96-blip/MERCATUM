'use client'

import React from 'react'

/**
 * Festive Santa Hat SVG designed to sit neatly on top of the "M" or logo corner.
 */
export function SantaHatSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Red cap */}
      <path
        d="M12 36C12 18 25 6 41 6C49 6 55 11 57 18C52 16 46 18 44 23C42 27 45 31 47 36H12Z"
        fill="#DC2626"
        stroke="#991B1B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Subtle highlight fold */}
      <path
        d="M19 31C20 20 28 11 39 10"
        stroke="#F87171"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* White pom-pom */}
      <circle cx="55" cy="18" r="6.5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Fluffy white fur brim */}
      <rect
        x="7"
        y="33"
        width="44"
        height="11"
        rx="5.5"
        fill="#FFFFFF"
        stroke="#E5E7EB"
        strokeWidth="1.5"
      />
      {/* Subtle brim fluff bumps */}
      <circle cx="14" cy="38.5" r="3" fill="#FFFFFF" />
      <circle cx="29" cy="38.5" r="3" fill="#FFFFFF" />
      <circle cx="44" cy="38.5" r="3" fill="#FFFFFF" />
    </svg>
  )
}

/**
 * Cheerful Santa Claus (Papa Noel) mascot icon for the BECKENHOGAR brand.
 */
export function PapaNoelSvg({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Santa hat */}
      <path
        d="M14 25C15 12 24 5 35 5C44 5 51 11 53 19C49 17 44 19 42 25H14Z"
        fill="#DC2626"
        stroke="#991B1B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Pom-pom */}
      <circle cx="52" cy="18" r="5" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      {/* Face */}
      <circle cx="32" cy="34" r="14" fill="#FDE0C2" stroke="#E5B994" strokeWidth="1.2" />
      {/* Rosy cheeks */}
      <circle cx="23.5" cy="35.5" r="2.6" fill="#FB7185" opacity="0.55" />
      <circle cx="40.5" cy="35.5" r="2.6" fill="#FB7185" opacity="0.55" />
      {/* Eyes */}
      <circle cx="26.5" cy="31.5" r="1.8" fill="#1C1917" />
      <circle cx="37.5" cy="31.5" r="1.8" fill="#1C1917" />
      {/* Nose */}
      <circle cx="32" cy="34.5" r="2.4" fill="#F87171" />
      {/* Hat white brim */}
      <rect
        x="13"
        y="21"
        width="38"
        height="7.5"
        rx="3.75"
        fill="#FFFFFF"
        stroke="#E5E7EB"
        strokeWidth="1.2"
      />
      {/* Fluffy white beard */}
      <path
        d="M16 36C16 47 22.5 57 32 57C41.5 57 48 47 48 36C45 38 41 38 38 37C35 39 29 39 26 37C23 38 19 38 16 36Z"
        fill="#FFFFFF"
        stroke="#E5E7EB"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Mustache */}
      <path
        d="M22 37.5C25 34.5 29.5 35 32 37.5C34.5 35 39 34.5 42 37.5C39.5 40 35.5 40 32 38.5C28.5 40 24.5 40 22 37.5Z"
        fill="#F9FAFB"
        stroke="#D1D5DB"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Brand wordmark "BECKENHOGAR" decorated with a Santa hat on the "M" and a Papa Noel icon.
 */
export function ChristmasMercatumText({
  darkBg = false,
  className = '',
}: {
  darkBg?: boolean
  className?: string
}) {
  return (
    <span className={`relative inline-flex items-center gap-1.5 sm:gap-2 select-none ${className}`}>
      <span className="relative inline-flex items-center shrink-0">
        <SantaHatSvg className="w-5 h-4 sm:w-6 sm:h-5 absolute -top-2.5 -left-2 -rotate-12 pointer-events-none z-10 drop-shadow-sm" />
        <img
          src="/logo.jpg?v=green2"
          alt="BECKENHOGAR Logo"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-contain shadow-sm bg-white ring-1 ring-emerald-500/30 p-0.5"
        />
      </span>
      <span
        className={`font-serif italic font-bold tracking-wider sm:tracking-widest text-lg sm:text-2xl leading-none ${
          darkBg ? 'text-white' : 'text-stone-950'
        }`}
      >
        BECKENHOGAR
      </span>
      <PapaNoelSvg className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 drop-shadow-sm" />
    </span>
  )
}

/**
 * Official BECKENHOGAR image logo decorated with a Santa hat and Papa Noel badge.
 */
export function ChristmasMercatumLogo({
  height = 40,
  showWordmark = false,
  darkBg = true,
}: {
  height?: number
  showWordmark?: boolean
  darkBg?: boolean
}) {
  return (
    <span className="relative inline-flex items-center gap-1.5 sm:gap-2 select-none">
      <span className="relative inline-flex items-center shrink-0">
        <SantaHatSvg className="w-5 h-4 sm:w-6 sm:h-5 absolute -top-2.5 -left-2 -rotate-12 pointer-events-none z-10 drop-shadow-sm" />
        <img
          src="/logo.jpg?v=green2"
          alt="BECKENHOGAR Logo Navidad"
          style={{ height: `${Math.max(height, 56)}px`, width: `${Math.max(height, 56)}px`, objectFit: 'contain' }}
          className="rounded-lg shadow-sm bg-white ring-1 ring-emerald-500/30 p-0.5"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-serif italic font-bold tracking-wider sm:tracking-widest text-base sm:text-xl leading-none ${
            darkBg ? 'text-[#f4f0e9]' : 'text-stone-950'
          }`}
        >
          BECKENHOGAR
        </span>
      )}
      <PapaNoelSvg className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 drop-shadow-sm" />
    </span>
  )
}
