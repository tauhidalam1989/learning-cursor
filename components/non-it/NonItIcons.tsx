import React from 'react';

export function NonItCapabilityIcon({ id, className = 'w-9 h-9 text-[#0fb565]' }: { id: string; className?: string }) {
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
    case 'civil-works':
      return (
        <svg {...props}>
          <path d="M12 18a8 8 0 0 1 16 0" />
          <path d="M9 18h22" />
          <path d="M20 9v3" />
          <path d="M14 18v3a6 6 0 0 0 12 0v-3" />
          <path d="M10 35v-3a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v3" />
          <path d="M16 24l4 5 4-5" />
          <path d="M15 35v-5M25 35v-5" />
        </svg>
      );
    case 'structural-works':
      return (
        <svg {...props}>
          <path d="M6 34h28" />
          <path d="M9 34V14l11-6 11 6v20" />
          <path d="M9 14h22" />
          <path d="M9 22h22" />
          <path d="M16 14v20M24 14v20" />
          <path d="M9 34l7-12M31 34l-7-12" />
          <path d="M16 8v6M24 8v6" />
        </svg>
      );
    case 'mechanical-equipment':
      return (
        <svg {...props}>
          <circle cx="20" cy="20" r="6" />
          <circle cx="20" cy="20" r="2.4" />
          <path d="M17.5 6h5l1 3.7a10.7 10.7 0 0 1 2.8 1.2l3.4-1.9 3.5 3.5-1.9 3.4a10.7 10.7 0 0 1 1.2 2.8l3.7 1v5l-3.7 1a10.7 10.7 0 0 1-1.2 2.8l1.9 3.4-3.5 3.5-3.4-1.9a10.7 10.7 0 0 1-2.8 1.2l-1 3.7h-5l-1-3.7a10.7 10.7 0 0 1-2.8-1.2l-3.4 1.9-3.5-3.5 1.9-3.4a10.7 10.7 0 0 1-1.2-2.8l-3.7-1v-5l3.7-1a10.7 10.7 0 0 1 1.2-2.8l-1.9-3.4 3.5-3.5 3.4 1.9a10.7 10.7 0 0 1 2.8-1.2L17.5 6z" />
        </svg>
      );
    case 'piping-works':
      return (
        <svg {...props}>
          <path d="M7 33V19a8 8 0 0 1 8-8h14" />
          <path d="M15 33V19a0 0 0 0 1 0 0h14" />
          <path d="M15 19h14" />
          <rect x="4" y="31" width="14" height="3" rx="1" />
          <rect x="27" y="8" width="3" height="14" rx="1" />
          <rect x="5" y="21" width="12" height="2.6" rx="0.8" />
          <rect x="21" y="9" width="2.6" height="12" rx="0.8" />
        </svg>
      );
    case 'electrical-works':
      return (
        <svg {...props}>
          <circle cx="20" cy="20" r="14" />
          <path d="M22 9L12.5 21.5h7L18 31l9.5-12.5h-7L22 9z" />
        </svg>
      );
    case 'instrumentation-control':
      return (
        <svg {...props}>
          <rect x="7" y="6" width="26" height="28" rx="4" />
          <circle cx="15" cy="14" r="3.4" />
          <circle cx="25" cy="14" r="3.4" />
          <circle cx="15" cy="24" r="3.4" />
          <circle cx="25" cy="24" r="3.4" />
          <path d="M15 14l1.8-1.8M25 14l1.8 1.8M15 24l1.8-1.2" />
          <path d="M12 31h16" />
        </svg>
      );
    case 'mep-works':
      return (
        <svg {...props}>
          <circle cx="20" cy="20" r="3.2" />
          <path d="M20 16.8c-4.5-6-2.5-10.8 2.5-10.8 4 0 5.5 5 .5 10.8" />
          <path d="M23.2 20c6-4.5 10.8-2.5 10.8 2.5 0 4-5 5.5-10.8.5" />
          <path d="M20 23.2c4.5 6 2.5 10.8-2.5 10.8-4 0-5.5-5-.5-10.8" />
          <path d="M16.8 20c-6 4.5-10.8 2.5-10.8-2.5 0-4 5-5.5 10.8-.5" />
        </svg>
      );
    case 'telecom-infrastructure':
    default:
      return (
        <svg {...props}>
          <path d="M20 11v24" />
          <path d="M11 35l9-24 9 24" />
          <path d="M14 27h12M16 21h8" />
          <path d="M13 33l14-6M27 33l-14-6" />
          <path d="M16 14a5.5 5.5 0 0 1 0-6M24 14a5.5 5.5 0 0 0 0-6" />
          <path d="M12.5 16.5a9.5 9.5 0 0 1 0-11M27.5 16.5a9.5 9.5 0 0 0 0-11" />
        </svg>
      );
  }
}
