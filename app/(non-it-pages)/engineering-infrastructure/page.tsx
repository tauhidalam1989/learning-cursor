'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NonItHeader } from '@/components/non-it/NonItHeader';
import { NonItCapabilityIcon } from '@/components/non-it/NonItIcons';
import { EngineeringPremiumSections } from '@/components/non-it/EngineeringPremiumSections';
import { ScrollConnectPopup } from '@/components/non-it/ScrollConnectPopup';
import { UnderlinedHeading, CtaCurvedArrow } from '@/components/non-it/EditorialAccents';
import { useLanguage } from '@/context/LanguageContext';
import { ENGINEERING_CAPABILITIES, type NonItCapability } from '@/data/nonItData';

export default function EngineeringInfrastructurePage() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [selectedCap, setSelectedCap] = useState<NonItCapability | null>(null);

  return (
    <div className="bg-[#f7faf8] text-[#07291c]">
      {/* Combined Header + Hero Section with Diagonal Emerald Slashes (matches screenshot pixel-closely) */}
      <section className="relative overflow-hidden bg-[#032c1f] text-white min-h-[470px] lg:min-h-[510px] flex flex-col">
        {/* Seamless Floating Dark Header Over Hero Image */}
        <NonItHeader variant="dark" overlay ctaLabelEn="Request a Quote" ctaLabelAr="اطلب عرض سعر" />

        {/* Full-bleed Construction Hero Background — native HQ image */}
        <img
          src="/images/non-it/hero-engineering-hq.jpg"
          alt={t('Engineers reviewing construction site', 'مهندسون يشرفون على مشروع إنشائي')}
          className={`absolute inset-y-0 w-full md:w-[76%] h-full object-cover object-[center_62%] ${
            isRtl ? 'left-0 -scale-x-100' : 'right-0'
          }`}
        />

        {/* Smooth Left-to-Right Emerald Tint Gradient (leaves right photo crystal clear) */}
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
        <div className="relative z-10 flex-1 flex items-center mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-24 pb-12 lg:pt-28 lg:pb-14">
          <div className="max-w-[510px] ni-reveal">
            <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#20d47c]">
              <span>{t('02 / OUR SERVICES', '02 / خدماتنا')}</span>
              <span className="h-[1.5px] w-16 bg-[#20d47c]/80" aria-hidden />
            </div>

            <h1 className="mt-4 font-display text-[2.75rem] sm:text-[3.4rem] lg:text-[3.7rem] font-extrabold leading-[1.08] tracking-tight text-white">
              {t('Engineering &', 'الهندسة و')}
              <br />
              <UnderlinedHeading text={t('Infrastructure', 'البنية التحتية')} variant="light" colorWord={false} />
            </h1>

            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-white/90 max-w-[440px]">
              {t(
                'Multi-discipline construction, installation and maintenance for industrial, commercial and public projects.',
                'خدمات الإنشاءات والتركيبات والصيانة متعددة التخصصات للمشاريع الصناعية والتجارية والحكومية.'
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/more-works/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
              >
                {t('Discuss Your Project', 'ناقش مشروعك')}
                <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
              </Link>
              <a
                href="#delivery-capabilities"
                className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#04281b]/45 px-6 py-2.5 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/15 transition"
              >
                {t('Explore Services', 'استكشف الخدمات')}
                <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-discipline Delivery Capability — Compact 4×2 Grid (exact match to screenshot) */}
      <section
        id="delivery-capabilities"
        className="relative py-12 lg:py-14 bg-[#f8fbf9]"
        style={{
          backgroundImage: 'radial-gradient(#d5e2db 0.55px, transparent 0.55px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="ni-reveal">
            <span className="block h-[3px] w-14 bg-[#0fb565] mb-4" aria-hidden />
            <h2 className="font-display text-[1.75rem] sm:text-[2.15rem] font-extrabold tracking-tight leading-[1.2] text-[#052a1e] sm:whitespace-nowrap">
              <UnderlinedHeading text={t('Multi-discipline delivery capability', 'قدرة تنفيذ متعددة التخصصات')} variant="emerald" />
            </h2>
            <p className="mt-2.5 max-w-xl text-[14px] leading-[1.5] text-[#435b50]">
              {t(
                'We deliver end-to-end construction and infrastructure solutions with a focus on quality, safety and timely completion.',
                'نقدم حلول الإنشاءات والبنية التحتية المتكاملة من البداية حتى التسليم مع التركيز على الجودة والسلامة والالتزام بالمواعيد.'
              )}
            </p>
          </div>

          {/* 8 Compact Horizontal Cards — 4 columns × 2 rows on Desktop */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {ENGINEERING_CAPABILITIES.map((cap, idx) => (
              <article
                key={cap.id}
                onClick={() => setSelectedCap(cap)}
                className={`ni-reveal ni-delay-${(idx % 4) + 1} group cursor-pointer flex items-stretch min-h-[128px] h-full overflow-hidden rounded-xl border border-[#dce4e0] bg-white shadow-[0_2px_8px_rgba(4,40,27,0.04)] hover:shadow-[0_10px_24px_rgba(4,40,27,0.10)] hover:border-[#0fb565]/60 transition-all duration-300`}
              >
                {/* Left Content Side */}
                <div className="flex-1 min-w-0 flex flex-col justify-between px-3.5 py-3.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="shrink-0 text-[#0fb565]">
                      <NonItCapabilityIcon id={cap.id} className="h-9 w-9 text-[#0fb565]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-[13px] font-extrabold leading-[1.22] text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                        {t(cap.title.en, cap.title.ar)}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.32] text-[#556e62]">
                        {t(cap.shortDesc.en, cap.shortDesc.ar)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 shrink-0">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#0fb565]/60 text-[#0fb565] text-[11px] leading-none group-hover:bg-[#0fb565] group-hover:text-white transition">
                      {isRtl ? '←' : '→'}
                    </span>
                  </div>
                </div>

                {/* Right Edge-to-Edge Photo Side */}
                <div className="relative w-[40%] max-w-[134px] shrink-0 overflow-hidden bg-[#eaf1ed]">
                  <img
                    src={cap.image}
                    alt={t(cap.title.en, cap.title.ar)}
                    className="h-full w-full object-cover object-center scale-[1.03] transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Premium Sections: Marquee, Sectors, Lifecycle, HSE Stats & FAQ */}
      <EngineeringPremiumSections />

      {/* Bottom Cinematic Banner: From foundations to commissioning (exact match to screenshot) */}
      <section className="relative overflow-hidden bg-[#042e20] text-white min-h-[132px] flex items-center">
        <img
          src="/images/non-it/riyadh-skyline-hq.jpg"
          alt={t('Riyadh skyline panorama with Kingdom Centre Tower', 'بانوراما أفق الرياض وبرج المملكة')}
          className={`absolute inset-y-0 w-full md:w-[68%] h-full object-cover object-[center_74%] ${
            isRtl ? 'left-0 -scale-x-100' : 'right-0'
          }`}
        />

        {/* Smooth Horizontal Gradient Over Skyline (deep emerald left → warm sunlit skyline right) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isRtl
              ? 'linear-gradient(to left, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)'
              : 'linear-gradient(to right, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)',
          }}
          aria-hidden
        />

        {/* Signature Layered Emerald Diagonal Chevron Accent on Left Edge (matches screenshot) */}
        <div
          className={`pointer-events-none absolute top-0 bottom-0 w-16 sm:w-20 ${
            isRtl ? 'right-0' : 'left-0'
          }`}
          style={{
            background: 'linear-gradient(180deg, rgba(16,178,100,0.42) 0%, rgba(9,138,78,0.28) 100%)',
            clipPath: isRtl
              ? 'polygon(30% 0, 100% 0, 100% 100%, 45% 100%, 0% 50%)'
              : 'polygon(0 0, 70% 0, 100% 50%, 55% 100%, 0 100%)',
          }}
          aria-hidden
        />
        <div
          className={`pointer-events-none absolute top-0 bottom-0 w-10 sm:w-12 ${
            isRtl ? 'right-0' : 'left-0'
          }`}
          style={{
            background: 'linear-gradient(180deg, #169f61 0%, #0c7444 100%)',
            clipPath: isRtl
              ? 'polygon(100% 0, 100% 100%, 28% 100%, 62% 50%, 28% 0)'
              : 'polygon(0 0, 72% 0, 38% 50%, 72% 100%, 0 100%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-10 sm:px-16 lg:px-20 py-9 ni-reveal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="block h-[3px] w-14 bg-[#1cd077] mb-3" aria-hidden />
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-extrabold tracking-tight text-white">
              <UnderlinedHeading text={t('From foundations to commissioning', 'من الأساسات حتى التشغيل التجريبي')} variant="light" />
            </h2>
            <p className="mt-2 text-[14px] text-white/85 max-w-2xl">
              {t(
                'A trusted construction partner in Saudi Arabia, committed to building a smarter, stronger future.',
                'شريك مقاولات موثوق في المملكة العربية السعودية، ملتزمون ببناء مستقبل أكثر ذكاءً وقوة.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <CtaCurvedArrow variant="light" className="w-28 h-12" />
            <Link
              href="/more-works/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
            >
              {t('Request a Quote', 'اطلب عرض سعر')}
              <span aria-hidden>{isRtl ? '‹' : '›'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Mid-Scroll Auto-Open Emerald Connect Popup */}
      <ScrollConnectPopup
        storageKey="cm_popup_engineering_v1"
        imageSrc="/images/non-it/hero-engineering-hq.jpg"
        imageAltEn="Corematrix engineering and construction team"
        imageAltAr="فريق كورماتريكس للهندسة والإنشاءات"
        quoteEn="Great infrastructure starts with a single conversation. Share your project scope today and let our engineering team deliver it safely, on time, and built to last."
        quoteAr="البنية التحتية العظيمة تبدأ بمحادثة واحدة. شاركنا نطاق مشروعك اليوم ليتولى فريقنا الهندسي تنفيذه بأمان وفي الوقت المحدد وبجودة تدوم."
        primaryCtaEn="Connect With Us"
        primaryCtaAr="تواصل معنا"
      />

      {/* Capability Detail Modal */}
      {selectedCap && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCap(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#d4e7dc]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full bg-[#052c1e]">
              <img
                src={selectedCap.image}
                alt={t(selectedCap.title.en, selectedCap.title.ar)}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042418]/85 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedCap(null)}
                aria-label={t('Close modal', 'إغلاق')}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70 transition cursor-pointer"
              >
                <i className="fas fa-times" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 mb-2 shadow">
                  <NonItCapabilityIcon id={selectedCap.id} className="h-7 w-7 text-[#0fb565]" />
                </div>
                <h3 className="font-display text-2xl font-extrabold">
                  {t(selectedCap.title.en, selectedCap.title.ar)}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[15px] leading-relaxed text-[#2d4c3e]">
                {t(selectedCap.fullDesc.en, selectedCap.fullDesc.ar)}
              </p>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedCap.highlights.map((h) => (
                  <div
                    key={h.en}
                    className="flex items-center gap-2.5 rounded-xl border border-[#d7ebe0] bg-[#f2faf5] px-4 py-3 text-sm font-semibold text-[#0a3623]"
                  >
                    <i className="fas fa-check-circle text-[#0fb565]" />
                    {t(h.en, h.ar)}
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCap(null)}
                  className="rounded-full border border-[#cddfd5] px-5 py-2.5 text-sm font-semibold text-[#2d4c3e] hover:bg-[#f2f7f4] cursor-pointer"
                >
                  {t('Close', 'إغلاق')}
                </button>
                <Link
                  href="/more-works/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0b9c56] transition"
                >
                  {t('Discuss This Scope', 'ناقش هذا النطاق')}
                  <span aria-hidden>{isRtl ? '←' : '→'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
