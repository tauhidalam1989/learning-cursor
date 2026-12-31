'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Hand-drawn double-brush underline accent matching the reference screenshot.
 * Wraps a single word (typically the last word of a heading).
 */
export function UnderlineWord({
  children,
  variant = 'emerald',
  colorWord = true,
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'emerald' | 'light';
  colorWord?: boolean;
  className?: string;
}) {
  const strokeMain = variant === 'light' ? '#25e085' : '#0b8a4e';
  const strokeSub = variant === 'light' ? '#6ee7b7' : '#149253';
  const wordColor = colorWord
    ? variant === 'light'
      ? 'text-[#25e085]'
      : 'text-[#0b8a4e]'
    : '';

  return (
    <span className={`relative inline-block whitespace-nowrap pb-[0.12em] ${wordColor} ${className}`}>
      {children}
      <svg
        viewBox="0 0 180 20"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.06em] left-[-3%] w-[106%] h-[0.28em] min-h-[7px]"
      >
        {/* Upper slightly arched primary brush stroke */}
        <path
          d="M4 9.5C52 3.5 118 3.2 175 6.8"
          stroke={strokeMain}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Lower tapered secondary overlapping stroke */}
        <path
          d="M12 16.2C64 8.2 118 6.4 174 6.9"
          stroke={strokeSub}
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.88"
        />
      </svg>
    </span>
  );
}

/**
 * Automatically underlines the last word of any EN or AR heading string.
 */
export function UnderlinedHeading({
  text,
  variant = 'emerald',
  colorWord = true,
}: {
  text: string;
  variant?: 'emerald' | 'light';
  colorWord?: boolean;
}) {
  const trimmed = (text || '').trim();
  const lastSpace = trimmed.lastIndexOf(' ');
  if (lastSpace === -1) {
    return (
      <UnderlineWord variant={variant} colorWord={colorWord}>
        {trimmed}
      </UnderlineWord>
    );
  }
  const leading = trimmed.slice(0, lastSpace);
  const lastWord = trimmed.slice(lastSpace + 1);
  return (
    <>
      {leading}{' '}
      <UnderlineWord variant={variant} colorWord={colorWord}>
        {lastWord}
      </UnderlineWord>
    </>
  );
}

/**
 * Hand-drawn curved sweeping arrow pointing toward a CTA button (mirrors in RTL).
 */
export function CtaCurvedArrow({
  variant = 'light',
  className = '',
}: {
  variant?: 'emerald' | 'light';
  className?: string;
}) {
  const { language } = useLanguage();
  const isRtl = language === 'ar';
  const stroke = variant === 'light' ? '#25e085' : '#0b8a4e';

  return (
    <svg
      viewBox="0 0 140 58"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none shrink-0 hidden md:block ${
        isRtl ? '-scale-x-100' : ''
      } ${className}`}
    >
      {/* Graceful upward-sweeping curved shaft */}
      <path
        d="M6 52C34 26 78 14 130 20"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Hand-drawn arrowhead */}
      <path
        d="M112 7L131 20L113 33"
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
