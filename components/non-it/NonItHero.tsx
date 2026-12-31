'use client';

import Link from 'next/link';
import { NonItHeader } from './NonItHeader';
import { UnderlinedHeading } from './EditorialAccents';
import { useLanguage } from '@/context/LanguageContext';

export function NonItHero({
  eyebrowEn,
  eyebrowAr,
  titleLine1En,
  titleLine1Ar,
  titleLine2En,
  titleLine2Ar,
  descriptionEn,
  descriptionAr,
  imageSrc,
  imageAltEn,
  imageAltAr,
  imagePosition = 'object-center',
  ctaLabelEn = 'Request a Quote',
  ctaLabelAr = 'اطلب عرض سعر',
  primaryBtnEn,
  primaryBtnAr,
  primaryHref,
  secondaryBtnEn,
  secondaryBtnAr,
  secondaryHref,
  overlapBottom = false,
}: {
  eyebrowEn: string;
  eyebrowAr: string;
  titleLine1En: string;
  titleLine1Ar: string;
  titleLine2En?: string;
  titleLine2Ar?: string;
  descriptionEn: string;
  descriptionAr: string;
  imageSrc: string;
  imageAltEn: string;
  imageAltAr: string;
  imagePosition?: string;
  ctaLabelEn?: string;
  ctaLabelAr?: string;
  primaryBtnEn?: string;
  primaryBtnAr?: string;
  primaryHref?: string;
  secondaryBtnEn?: string;
  secondaryBtnAr?: string;
  secondaryHref?: string;
  overlapBottom?: boolean;
}) {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <section className="relative overflow-hidden bg-[#032c1f] text-white min-h-[470px] lg:min-h-[510px] flex flex-col">
      <NonItHeader variant="dark" overlay ctaLabelEn={ctaLabelEn} ctaLabelAr={ctaLabelAr} />

      {/* Full-bleed HQ Background Image on Right */}
      <img
        src={imageSrc}
        alt={t(imageAltEn, imageAltAr)}
        className={`absolute inset-y-0 w-full md:w-[76%] h-full object-cover ${imagePosition} ${
          isRtl ? 'left-0 -scale-x-100' : 'right-0'
        }`}
      />

      {/* Smooth Left-to-Right Emerald Tint Gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isRtl
            ? 'linear-gradient(to left, rgba(2,42,30,1) 0%, rgba(2,42,30,0.96) 26%, rgba(3,54,37,0.48) 44%, rgba(3,48,34,0.0) 60%)'
            : 'linear-gradient(to right, rgba(2,42,30,1) 0%, rgba(2,42,30,0.96) 26%, rgba(3,54,37,0.48) 44%, rgba(3,48,34,0.0) 60%)',
        }}
        aria-hidden
      />

      {/* Signature Diagonal Geometric Emerald Slash Ribbon */}
      <div
        className={`pointer-events-none absolute top-0 bottom-0 w-[48%] hidden md:block ${
          isRtl ? 'right-0' : 'left-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, #022a1e 0%, #053b29 100%)',
          clipPath: isRtl
            ? 'polygon(22% 0, 100% 0, 100% 100%, 0% 100%)'
            : 'polygon(0 0, 88% 0, 62% 100%, 0% 100%)',
        }}
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute top-0 bottom-0 w-[52%] hidden md:block opacity-45 ${
          isRtl ? 'right-0' : 'left-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, rgba(16,185,105,0.45) 0%, rgba(6,78,52,0.5) 100%)',
          clipPath: isRtl
            ? 'polygon(14% 0, 22% 0, 0% 100%, 0% 100%)'
            : 'polygon(88% 0, 96% 0, 70% 100%, 62% 100%)',
        }}
        aria-hidden
      />

      {/* Hero Content */}
      <div
        className={`relative z-10 flex-1 flex items-center mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-24 lg:pt-28 ${
          overlapBottom ? 'pb-24 sm:pb-28 lg:pb-32' : 'pb-12 lg:pb-14'
        }`}
      >
        <div className="max-w-[530px] ni-reveal">
          <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#20d47c]">
            <span>{t(eyebrowEn, eyebrowAr)}</span>
            <span className="h-[1.5px] w-16 bg-[#20d47c]/80" aria-hidden />
          </div>

          <h1 className="mt-4 font-display text-[2.75rem] sm:text-[3.4rem] lg:text-[3.7rem] font-extrabold leading-[1.08] tracking-tight text-white">
            {titleLine2En ? (
              <>
                {t(titleLine1En, titleLine1Ar)}
                <br />
                <UnderlinedHeading text={t(titleLine2En, titleLine2Ar)} variant="light" colorWord={false} />
              </>
            ) : (
              <UnderlinedHeading text={t(titleLine1En, titleLine1Ar)} variant="light" colorWord={false} />
            )}
          </h1>

          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-white/90 max-w-[460px]">
            {t(descriptionEn, descriptionAr)}
          </p>

          {(primaryBtnEn || secondaryBtnEn) && (
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {primaryBtnEn && primaryHref && (
                <Link
                  href={primaryHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
                >
                  {t(primaryBtnEn, primaryBtnAr)}
                  <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
                </Link>
              )}
              {secondaryBtnEn && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#04281b]/45 px-6 py-2.5 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/15 transition"
                >
                  {t(secondaryBtnEn, secondaryBtnAr)}
                  <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
