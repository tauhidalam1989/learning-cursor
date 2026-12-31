'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { UnderlinedHeading } from './EditorialAccents';

export type ProcessStepItem = {
  number: number;
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
  icon: React.ReactNode;
};

export function ProvenProcessSection({
  headingEn = 'Our Proven Process',
  headingAr = 'خطوات العمل المعتمدة لدينا',
  steps,
}: {
  headingEn?: string;
  headingAr?: string;
  steps: ProcessStepItem[];
}) {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <section className="relative py-16 lg:py-20 bg-[#f9fcfa] border-b border-[#e3eee8] overflow-hidden">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Centered Title + Line-Dot-Line Accent (exact match to screenshot) */}
        <div className="text-center ni-reveal">
          <h2 className="font-display text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-[#07291c]">
            <UnderlinedHeading text={t(headingEn, headingAr)} variant="emerald" />
          </h2>
          <div className="mt-2.5 flex items-center justify-center gap-2" aria-hidden>
            <span className="h-[1.5px] w-10 bg-[#0fb565]/45 rounded-full" />
            <span className="h-2 w-2 rounded-full bg-[#0fb565]" />
            <span className="h-[1.5px] w-10 bg-[#0fb565]/45 rounded-full" />
          </div>
        </div>

        {/* Full-width Horizontal Connected 5-Step Track */}
        <div className="relative mt-12">
          {/* Connecting thin line + outer directional arrows (desktop) */}
          <div
            className="hidden lg:flex items-center justify-between absolute top-[38px] -translate-y-1/2 left-0 right-0 pointer-events-none"
            aria-hidden
          >
            <svg className="h-4 w-4 text-[#9fb5aa] -ml-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d={isRtl ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'} />
            </svg>
            <div className="h-px flex-1 bg-[#d8e3dd]" />
            <svg className="h-4 w-4 text-[#9fb5aa] -mr-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d={isRtl ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-10 gap-x-4">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={`ni-reveal ni-delay-${idx + 1} relative flex flex-col items-center text-center px-3 group`}
              >
                {/* Connector Arrow Chevron Between Circles (desktop) */}
                {idx < steps.length - 1 && (
                  <span
                    className={`hidden lg:flex items-center justify-center absolute top-[38px] -translate-y-1/2 ${
                      isRtl ? '-left-4' : '-right-4'
                    } z-10 text-[#9cb2a7]`}
                    aria-hidden
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={isRtl ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
                    </svg>
                  </span>
                )}

                {/* Solid Emerald Circle Icon Badge */}
                <div className="relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-gradient-to-br from-[#12bf6c] to-[#087c45] text-white shadow-[0_10px_24px_rgba(15,181,101,0.28)] ring-4 ring-[#f9fcfa] transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_14px_28px_rgba(15,181,101,0.38)]">
                  {step.icon}
                </div>

                {/* Numbered Bold Label */}
                <h3 className="mt-5 font-display text-[15.5px] font-extrabold text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                  {step.number}. {t(step.title.en, step.title.ar)}
                </h3>

                {/* Concise Centered Description */}
                <p className="mt-2 max-w-[185px] text-[12.5px] leading-[1.5] text-[#556f61]">
                  {t(step.desc.en, step.desc.ar)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
