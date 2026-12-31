import Image from 'next/image';

export function NonItLogo({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  if (variant === 'dark') {
    return (
      <Image
        src="/images/logo.svg"
        alt="Corematrix"
        width={160}
        height={36}
        className="h-9 w-auto"
        priority
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b8a4e] to-[#065f38] text-white shadow-sm">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 7.5a6.5 6.5 0 1 0 0 9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v3m0 10v3" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-[#072619]">
          corematrix
        </span>
        <span className="mt-0.5 text-[10px] font-semibold text-[#0b8a4e]">
          شركة نواة المصفوفة
        </span>
      </span>
    </span>
  );
}
