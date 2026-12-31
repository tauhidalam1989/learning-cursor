import React from 'react';

export function FacilitiesCapabilityIcon({ id, className = 'h-9 w-9 text-[#0fb565]' }: { id: string; className?: string }) {
  const props = {
    className,
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'skilled-technical':
      return (
        <svg {...props}>
          <circle cx="16" cy="13" r="5" />
          <path d="M6 32v-3a8 8 0 0 1 8-8h4a8 8 0 0 1 6 2.7" />
          <circle cx="29" cy="27" r="4" />
          <path d="M29 20.5v2M29 31.5v2M22.5 27h2M33.5 27h2M24.4 22.4l1.4 1.4M32.2 30.2l1.4 1.4M33.6 22.4l-1.4 1.4M25.8 30.2l-1.4 1.4" />
        </svg>
      );
    case 'civil-workforce':
      return (
        <svg {...props}>
          <path d="M10 17a10 10 0 0 1 20 0" />
          <path d="M7 17h26" />
          <path d="M20 7v4" />
          <path d="M13 17v3a7 7 0 0 0 14 0v-3" />
          <path d="M9 34v-3a8 8 0 0 1 8-8h6a8 8 0 0 1 8 8v3" />
        </svg>
      );
    case 'mep-crews':
      return (
        <svg {...props}>
          <path d="M24 8a6.5 6.5 0 0 0-8.6 8.3L8 23.7l4.3 4.3 7.4-7.4A6.5 6.5 0 0 0 28 12l-3.6 3.6-2.5-.5-.5-2.5L25 9c-.3-.4-.6-.7-1-1z" />
          <path d="M22 25l8 8 3-3-8-8" />
        </svg>
      );
    case 'industrial-shutdown':
      return (
        <svg {...props}>
          <path d="M6 34h28" />
          <path d="M9 34V18l8 5v-5l8 5v-9h6v20" />
          <path d="M13 28h3M21 28h3" />
          <path d="M28 14V8" />
          <path d="M25 8a3 3 0 0 1 6 0" />
        </svg>
      );
    case 'welding-piping-crews':
      return (
        <svg {...props}>
          <path d="M13 12h14v8a7 7 0 0 1-14 0v-8z" />
          <path d="M17 16h6" />
          <path d="M9 34v-4a7 7 0 0 1 7-7h8a7 7 0 0 1 7 7v4" />
          <path d="M20 6v3M14 7l1.5 2M26 7l-1.5 2" />
        </svg>
      );
    case 'facilities-management':
      return (
        <svg {...props}>
          <path d="M7 34V10l13-4 13 4v24" />
          <path d="M4 34h32" />
          <path d="M14 14h3M23 14h3M14 20h3M23 20h3M14 26h3M23 26h3" />
          <path d="M17 34v-4h6v4" />
        </svg>
      );
    case 'cleaning-soft-services':
      return (
        <svg {...props}>
          <path d="M20 6l2.4 7.6L30 16l-7.6 2.4L20 26l-2.4-7.6L10 16l7.6-2.4L20 6z" />
          <path d="M30 24l1.2 3.8L35 29l-3.8 1.2L30 34l-1.2-3.8L25 29l3.8-1.2L30 24z" />
          <path d="M11 26l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
        </svg>
      );
    case 'hse-supervision':
    default:
      return (
        <svg {...props}>
          <path d="M20 6l12 4.5V19c0 7.6-5 12.6-12 15-7-2.4-12-7.4-12-15v-8.5L20 6z" />
          <path d="M14.5 20l3.8 3.8 7.4-7.6" />
        </svg>
      );
  }
}
