'use client';

import Link from 'next/link';
import { NonItHero } from '@/components/non-it/NonItHero';
import { MoreWorksPremiumSections } from '@/components/non-it/MoreWorksPremiumSections';
import { UnderlinedHeading, CtaCurvedArrow } from '@/components/non-it/EditorialAccents';
import { useLanguage } from '@/context/LanguageContext';
import {
  COMPANY_PILLARS,
  AT_A_GLANCE_STATS,
  COMMITMENT_POINTS,
} from '@/data/nonItData';

export default function MoreWorksOverviewPage() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <div className="bg-[#f5faf7] text-[#07291c]">
      <NonItHero
        eyebrowEn="01 / WHO WE ARE"
        eyebrowAr="01 / من نحن"
        titleLine1En="Company"
        titleLine1Ar="نظرة عامة"
        titleLine2En="Overview"
        titleLine2Ar="على الشركة"
        descriptionEn="Corematrix is a Saudi Arabia-based contracting company established in 2023, delivering multi-discipline construction, installation and maintenance for industrial, commercial and public projects."
        descriptionAr="كورماتريكس هي شركة مقاولات مقرها المملكة العربية السعودية تأسست عام 2023، وتقدم خدمات الإنشاءات والتركيبات والصيانة متعددة التخصصات للمشاريع الصناعية والتجارية والحكومية."
        imageSrc="/images/non-it/riyadh-skyline-hq.jpg"
        imageAltEn="Riyadh skyline with Kingdom Centre Tower"
        imageAltAr="أفق مدينة الرياض وبرج المملكة"
        imagePosition="object-[center_68%]"
        ctaLabelEn="Get in Touch"
        ctaLabelAr="تواصل معنا"
        primaryBtnEn="Explore Engineering"
        primaryBtnAr="استكشف الهندسة"
        primaryHref="/engineering-infrastructure"
        secondaryBtnEn="View Projects"
        secondaryBtnAr="عرض المشاريع"
        secondaryHref="/projects"
        overlapBottom
      />

      {/* Curved Wave Transition Touching the Bottom of the Hero + Floating 5-Pillar Dock */}
      <section className="relative z-20 -mt-14 sm:-mt-16 lg:-mt-20 pb-7 lg:pb-9">
        {/* Graceful Dual-Layer Curved SVG Arc Hugging the Hero Bottom */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 overflow-hidden leading-none" aria-hidden>
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-14 sm:h-16 lg:h-20 block"
          >
            {/* Subtle translucent emerald rim along the curve */}
            <path
              d="M0,48 C360,118 1080,118 1440,48 L1440,120 L0,120 Z"
              fill="rgba(15, 181, 101, 0.22)"
            />
            {/* Clean main surface curve flowing into the white/mint section */}
            <path
              d="M0,62 C360,128 1080,128 1440,62 L1440,120 L0,120 Z"
              fill="#f5faf7"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12 lg:pt-14">
          <div className="ni-reveal ni-delay-1 relative overflow-hidden rounded-[20px] lg:rounded-[24px] border border-emerald-200/80 bg-white/95 backdrop-blur-md shadow-[0_18px_45px_rgba(3,44,31,0.11)] ring-1 ring-white">
            {/* Soft Emerald Highlight Line Along Top Curve */}
            <div
              className="pointer-events-none absolute top-0 left-10 right-10 h-[2.5px] rounded-full bg-gradient-to-r from-transparent via-[#0fb565]/75 to-transparent"
              aria-hidden
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:rtl:divide-x-reverse lg:divide-[#e2eee7]">
              {COMPANY_PILLARS.map((pillar, idx) => {
                const subLabels: { en: string; ar: string }[] = [
                  { en: 'Turnkey civil & MEP', ar: 'تنفيذ متكامل' },
                  { en: 'Preventive & 24/7 care', ar: 'صيانة وقائية مستمرة' },
                  { en: '8 core trade scopes', ar: '8 تخصصات رئيسية' },
                  { en: 'Zero-harm standards', ar: 'معايير سلامة صارمة' },
                  { en: 'On-time KSA delivery', ar: 'تسليم في الموعد' },
                ];
                const sub = subLabels[idx] || { en: 'KSA standards', ar: 'معايير المملكة' };
                return (
                  <div
                    key={pillar.label.en}
                    className={`group relative flex flex-col items-center justify-center gap-1.5 px-3 py-3.5 sm:py-4 text-center transition-all duration-300 hover:bg-gradient-to-b hover:from-[#f2fbf6] hover:to-white ${idx === COMPANY_PILLARS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                      }`}
                  >
                    <span className="text-[9.5px] font-mono font-bold tracking-[0.18em] text-[#0fb565]/70 leading-none">
                      0{idx + 1}
                    </span>
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#e7f8ef] to-[#d0f0df] text-[#0b8a4e] shadow-[0_6px_14px_rgba(15,181,101,0.14)] ring-1 ring-[#b8e5cc]/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:from-[#0fb565] group-hover:to-[#088047] group-hover:text-white group-hover:shadow-[0_10px_20px_rgba(15,181,101,0.3)]">
                      <i className={`${pillar.icon} text-base`} aria-hidden />
                    </span>
                    <span className="font-display text-[12.5px] sm:text-[13px] font-extrabold text-[#07291c] leading-tight group-hover:text-[#0b8a4e] transition-colors">
                      {t(pillar.label.en, pillar.label.ar)}
                    </span>
                    <span className="text-[10.5px] font-medium text-[#5a7566] leading-tight">
                      {t(sub.en, sub.ar)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Our Scope Section (matching screenshot 4) */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#e3efe8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 ni-reveal">
              <div className="relative overflow-hidden rounded-3xl border border-[#d6e7dd] shadow-xl">
                <img
                  src="/images/non-it/svc-structural.jpg"
                  alt={t('Multi-discipline construction structure', 'أعمال إنشائية وهياكل فولاذية')}
                  className="h-[290px] sm:h-[360px] w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 h-20 w-20 bg-[#0b8a4e] [clip-path:polygon(0_0,0_100%,100%_100%)]" aria-hidden />
              </div>
            </div>

            <div className="lg:col-span-6 ni-reveal ni-delay-2">
              <span className="inline-block h-1 w-10 rounded-full bg-[#0b8a4e] mb-4" aria-hidden />
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#062619]">
                <UnderlinedHeading text={t('Our Scope', 'نطاق عملنا')} variant="emerald" />
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#355445]">
                {t(
                  'Our scope covers civil, structural and finishing works, mechanical and piping, electrical, instrumentation, MEP and telecom works, supported by skilled technical manpower and our IT capabilities, so clients can rely on us for end-to-end solutions.',
                  'يشمل نطاق عملنا الأعمال المدنية والإنشائية والتشطيبات، والأعمال الميكانيكية والأنابيب، والأعمال الكهربائية، والأجهزة الدقيقة، والأنظمة الكهروميكانيكية والاتصالات، مدعومة بكوادر فنية متخصصة وقدراتنا التقنية لتقديم حلول شاملة من البداية حتى التسليم.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/engineering-infrastructure"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0b8a4e] px-6 py-2.5 text-sm font-bold text-[#0b8a4e] hover:bg-[#0b8a4e] hover:text-white transition"
                >
                  {t('Engineering & Infrastructure', 'الهندسة والبنية التحتية')}
                  <span aria-hidden>{isRtl ? '←' : '→'}</span>
                </Link>
                <Link
                  href="/facilities-manpower"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c6dfd1] bg-[#f4faf6] px-6 py-2.5 text-sm font-bold text-[#0b472b] hover:border-[#0b8a4e] transition"
                >
                  {t('Facilities & Manpower', 'المرافق والقوى العاملة')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* At a Glance — Built for the Kingdom's Next Chapter (matching screenshots 3 & 4) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5fbf7] via-white to-[#e6f4ec] pt-16 lg:pt-20 pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 ni-reveal">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bce3cd] bg-[#e9f8ef] px-4 py-1.5 text-xs font-bold text-[#0a7c46]">
                <span className="h-2 w-2 rounded-full bg-[#0fa35c]" aria-hidden />
                {t('At a Glance', 'لمحة سريعة')}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.18] text-[#062317]">
                {t('Built for the', 'بُنيت من أجل')}{' '}
                <UnderlinedHeading text={t("Kingdom's Next Chapter", 'المرحلة القادمة للمملكة')} variant="emerald" />
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#355445]">
                {t(
                  "We actively support the Kingdom's goals of digital innovation, cybersecurity resilience, smart infrastructure and economic diversification.",
                  'نساهم بفاعلية في دعم مستهدفات المملكة نحو الابتكار الرقمي، والأمن السيبراني، والبنية التحتية الذكية، والتنويع الاقتصادي.'
                )}
              </p>
              <div className="mt-5 h-1 w-14 rounded-full bg-[#0b8a4e]" aria-hidden />
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {AT_A_GLANCE_STATS.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-[#d4e8dc] bg-white/95 p-5 text-center shadow-lg shadow-[#0b8a4e]/5 hover:-translate-y-1 transition`}
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f7ee] text-[#0b8a4e]">
                    <i className={`${stat.icon} text-lg`} aria-hidden />
                  </div>
                  <div className="font-display text-3xl font-extrabold text-[#062b1c]">
                    {stat.value}
                  </div>
                  <p className="mt-2 text-xs leading-snug text-[#466355]">
                    {t(stat.label.en, stat.label.ar)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Riyadh Skyline Panoramic Wave Strip */}
        <div className="relative mt-10 h-36 sm:h-48 w-full overflow-hidden">
          <img
            src="/images/non-it/riyadh-skyline-hq.jpg"
            alt={t('Riyadh skyline panorama', 'بانوراما أفق الرياض')}
            className="h-full w-full object-cover object-[center_72%] opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064e32]/90 via-[#0b8a4e]/25 to-white/70" aria-hidden />
        </div>
      </section>

      {/* Our Commitment Section (matching screenshot 4) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="ni-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[#dcece3] bg-[#f4faf6] p-6 sm:p-10 shadow-sm">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl shadow-lg">
              <img
                src="/images/non-it/riyadh-metro-bridge.jpg"
                alt={t('Riyadh modern transit infrastructure', 'البنية التحتية الحديثة في الرياض')}
                className="h-[260px] sm:h-[320px] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-extrabold text-[#062619]">
                <UnderlinedHeading text={t('Our Commitment', 'التزامنا')} variant="emerald" />
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#355445]">
                {t(
                  "We are committed to supporting the Kingdom's vision through reliable, innovative and sustainable construction solutions.",
                  'نلتزم بدعم رؤية المملكة من خلال حلول إنشائية وهندسية موثوقة ومبتكرة ومستدامة تحقق أعلى قيمة لعملائنا.'
                )}
              </p>
              <ul className="mt-6 space-y-3.5">
                {COMMITMENT_POINTS.map((point) => (
                  <li key={point.en} className="flex items-center gap-3 text-sm sm:text-base font-bold text-[#0c3523]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0b8a4e] text-white text-xs">
                      <i className="fas fa-check" aria-hidden />
                    </span>
                    {t(point.en, point.ar)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Premium Sections: Group Marquee, 3 Business Lines, Why Choose Us, Vision/Mission/Values & Our Proven Process */}
      <MoreWorksPremiumSections />

      {/* Vision 2030 & Bottom CTA */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Vision 2030 Alignment Banner */}
          <div className="ni-reveal ni-delay-1 rounded-3xl border border-[#cfe5d8] bg-gradient-to-r from-[#ebf7f0] via-white to-[#ebf7f0] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b8a4e]">
                {t('Saudi Vision 2030 Alignment', 'التوافق مع رؤية السعودية 2030')}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#07291c]">
                <UnderlinedHeading text={t("Built for the Kingdom's next chapter", 'شريك موثوق لمستقبل المملكة')} variant="emerald" />
              </h3>
              <p className="mt-2 text-sm text-[#355445] max-w-xl">
                {t(
                  'Supporting Saudi Vision 2030 through innovation, quality, safety and long-term partnership.',
                  'ندعم رؤية المملكة 2030 من خلال الابتكار والجودة والسلامة والشراكات طويلة الأمد.'
                )}
              </p>
            </div>
            <div className="shrink-0 rounded-2xl border border-[#b9dec8] bg-white px-7 py-5 text-center shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0b8a4e]">
                {t('VISION', 'رؤية')}
              </div>
              <div className="font-display text-4xl font-black tracking-tight text-[#073a25]">
                2<span className="text-[#0b8a4e]">0</span>30
              </div>
              <div className="text-[10px] font-semibold tracking-wider text-[#4b6a5b]">
                {t('KINGDOM OF SAUDI ARABIA', 'المملكة العربية السعودية')}
              </div>
            </div>
          </div>

          {/* Bottom Dark Emerald CTA Banner (matching screenshot 4) */}
          <div className="ni-reveal ni-delay-2 mt-10 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#042a1c] via-[#07422c] to-[#052d1e] px-8 py-10 sm:px-12 text-white shadow-2xl">
            <img
              src="/images/non-it/riyadh-skyline-hq.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_72%] opacity-25 mix-blend-luminosity"
              aria-hidden
            />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <span className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-white/10 text-emerald-300">
                  <i className="fas fa-hard-hat text-3xl" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                    <UnderlinedHeading text={t("Let's Build a Better Future Together", 'لنبني مستقبلاً أفضل معاً')} variant="light" />
                  </h2>
                  <p className="mt-2 text-sm text-emerald-100/80">
                    {t(
                      'Partner with Corematrix for your next construction, infrastructure or manpower project.',
                      'شارك كورماتريكس في تنفيذ مشروعك القادم في الإنشاءات أو البنية التحتية أو القوى العاملة.'
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <CtaCurvedArrow variant="light" className="w-28 h-12" />
                <Link
                  href="/more-works/contact"
                  className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#063826] shadow-lg hover:bg-emerald-50 transition"
                >
                  {t('Contact Us', 'تواصل معنا')}
                  <span aria-hidden>{isRtl ? '←' : '→'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
