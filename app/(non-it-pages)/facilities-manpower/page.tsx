'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NonItHeader } from '@/components/non-it/NonItHeader';
import { FacilitiesCapabilityIcon } from '@/components/non-it/FacilitiesIcons';
import { FacilitiesPremiumSections } from '@/components/non-it/FacilitiesPremiumSections';
import { ScrollConnectPopup } from '@/components/non-it/ScrollConnectPopup';
import { UnderlinedHeading, CtaCurvedArrow } from '@/components/non-it/EditorialAccents';
import { useLanguage } from '@/context/LanguageContext';

type FacCard = {
  id: string;
  title: { en: string; ar: string };
  shortDesc: { en: string; ar: string };
  fullDesc: { en: string; ar: string };
  highlights: { en: string; ar: string }[];
  image: string;
};

const FACILITIES_CARDS: FacCard[] = [
  {
    id: 'skilled-technical',
    title: { en: 'Skilled Technical Manpower', ar: 'كوادر فنية متخصصة' },
    shortDesc: { en: 'Engineers, QA/QC and supervisors.', ar: 'مهندسون ومراقبو جودة ومشرفون.' },
    fullDesc: {
      en: 'Certified civil, mechanical, electrical, planning, and QA/QC engineers ready for rapid site deployment under flexible agreements.',
      ar: 'مهندسو مدني وميكانيك وكهرباء وتخطيط وجودة معتمدون جاهزون للمباشرة السريعة وفق عقود مرنة.',
    },
    highlights: [
      { en: 'Site & Planning Engineers', ar: 'مهندسو مواقع وتخطيط' },
      { en: 'QA/QC Inspectors & Leads', ar: 'مفتشو ومشرفو جودة' },
    ],
    image: '/images/non-it/facilities-hero-hq.jpg',
  },
  {
    id: 'civil-workforce',
    title: { en: 'Civil & Construction Crews', ar: 'فرق الأعمال المدنية' },
    shortDesc: { en: 'Masons, carpenters and steel fixers.', ar: 'بناؤون ونجارون وحدادون.' },
    fullDesc: {
      en: 'Experienced construction trades including shuttering carpenters, steel fixers, masons, scaffolders, and concrete finishing teams.',
      ar: 'حرفيو إنشاءات متمرسون يشملون نجاري المسلح والحدادين والبنائين والسقالين وفرق تشطيب الخرسانة.',
    },
    highlights: [
      { en: 'Carpenters & Steel Fixers', ar: 'نجارو مسلح وحدادون' },
      { en: 'Scaffolders, Riggers & Helpers', ar: 'سقالون وفنيو رفع وعمال مساندة' },
    ],
    image: '/images/non-it/svc-civil-v2.jpg',
  },
  {
    id: 'mep-crews',
    title: { en: 'MEP & Maintenance Teams', ar: 'فرق الكهروميكانيك والصيانة' },
    shortDesc: { en: 'HVAC, plumbing and electrical techs.', ar: 'فنيو تكييف وسباكة وكهرباء.' },
    fullDesc: {
      en: 'Dedicated technicians delivering corrective and preventive maintenance for building HVAC, chilled water, plumbing, firefighting, and LV panels.',
      ar: 'فنيون متفرغون لأعمال الصيانة الوقائية والتصحيحية للتكييف والمياه المبردة والسباكة ومكافحة الحريق واللوحات الكهربائية.',
    },
    highlights: [
      { en: 'HVAC & Chiller Technicians', ar: 'فنيو تكييف ومبردات' },
      { en: 'Electricians & Fire System Techs', ar: 'كهربائيون وفنيو أنظمة حريق' },
    ],
    image: '/images/non-it/svc-mep-v2.jpg',
  },
  {
    id: 'industrial-shutdown',
    title: { en: 'Industrial & Shutdown Teams', ar: 'فرق الصيانة والتوقفات' },
    shortDesc: { en: 'Turnaround and plant crews.', ar: 'فرق المصانع والتوقفات الدورية.' },
    fullDesc: {
      en: 'Rapidly mobilized turnaround teams experienced in safe execution under tight industrial shutdown schedules and permit-to-work systems.',
      ar: 'فرق توقفات وصيانة صناعية سريعة الانتشار ذات خبرة في العمل الآمن وفق جداول زمنية دقيقة وتصاريح عمل معتمدة.',
    },
    highlights: [
      { en: 'Millwrights & Riggers', ar: 'فنيو ميكانيك ورفع صناعي' },
      { en: 'Round-the-Clock Shift Coverage', ar: 'تغطية بنظام المناوبات 24/7' },
    ],
    image: '/images/non-it/svc-mechanical-v2.jpg',
  },
  {
    id: 'welding-piping-crews',
    title: { en: 'Welders & Pipe Fitters', ar: 'لحامون وفنيو أنابيب' },
    shortDesc: { en: 'Certified 6G and spool teams.', ar: 'فرق لحام 6G وتركيب أنابيب.' },
    fullDesc: {
      en: 'Trade-tested TIG/ARC 6G welders, fabricators, and pipe fitters qualified for carbon steel, stainless steel, and utility piping works.',
      ar: 'لحامو TIG و ARC معتمدون وفنيو تصنيع وتركيب أنابيب الصلب الكربوني والفولاذ المقاوم للصدأ وخطوط المرافق.',
    },
    highlights: [
      { en: '6G TIG / ARC Certified Welders', ar: 'لحامون معتمدون بشهادات 6G' },
      { en: 'Pipe Fitters & Fabricators', ar: 'فنيو تركيب وتصنيع أنابيب' },
    ],
    image: '/images/non-it/svc-piping-v2.jpg',
  },
  {
    id: 'facilities-management',
    title: { en: 'Facilities Management', ar: 'إدارة وتشغيل المرافق' },
    shortDesc: { en: 'Hard FM and asset reliability.', ar: 'تشغيل وصيانة الأصول والمباني.' },
    fullDesc: {
      en: 'Integrated facility management covering scheduled preventive maintenance (PPM), asset logs, energy checks, and responsive helpdesk dispatch.',
      ar: 'إدارة متكاملة للمرافق تشمل الصيانة الوقائية المجدولة وسجلات الأصول وفحوصات الطاقة والاستجابة السريعة للبلاغات.',
    },
    highlights: [
      { en: 'PPM Plans & Asset Tracking', ar: 'خطط الصيانة الوقائية وتتبع الأصول' },
      { en: '24/7 Emergency Call-Out', ar: 'استجابة طوارئ على مدار الساعة' },
    ],
    image: '/images/non-it/svc-structural-v2.jpg',
  },
  {
    id: 'cleaning-soft-services',
    title: { en: 'Soft Services & Support', ar: 'الخدمات المساندة والنظافة' },
    shortDesc: { en: 'Janitorial and site attendants.', ar: 'النظافة العامة وخدمات المواقع.' },
    fullDesc: {
      en: 'Trained housekeeping, industrial deep cleaning, waste handling, and site support personnel maintaining safe, spotless facilities.',
      ar: 'كوادر مدربة لأعمال النظافة اليومية والعميقة وإدارة المخلفات والخدمات المساندة للحفاظ على بيئة عمل آمنة ونظيفة.',
    },
    highlights: [
      { en: 'Deep & Post-Construction Cleaning', ar: 'النظافة العميقة وبعد الإنشاء' },
      { en: 'Site Helpers & Logistics Crew', ar: 'عمال مساندة وخدمات لوجستية' },
    ],
    image: '/images/non-it/svc-instrumentation-v2.jpg',
  },
  {
    id: 'hse-supervision',
    title: { en: 'HSE & Quality Supervision', ar: 'إشراف السلامة والجودة' },
    shortDesc: { en: 'NEBOSH safety and permit leads.', ar: 'مراقبو سلامة معتمدون وتصاريح.' },
    fullDesc: {
      en: 'Certified safety officers, work-permit receivers, and HSE advisors enforcing toolbox talks, PPE audits, and zero-incident site execution.',
      ar: 'مسؤولو سلامة ومستلمو تصاريح عمل ومستشارون يطبقون التوعية اليومية ومراقبة معدات الوقاية لضمان بيئة خالية من الحوادث.',
    },
    highlights: [
      { en: 'NEBOSH / OSHA Safety Officers', ar: 'مسؤولو سلامة معتمدون' },
      { en: 'Toolbox Talks & Site Audits', ar: 'اجتماعات السلامة والتدقيق الميداني' },
    ],
    image: '/images/non-it/svc-electrical-v2.jpg',
  },
];

export default function FacilitiesManpowerPage() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [selectedCap, setSelectedCap] = useState<FacCard | null>(null);

  return (
    <div className="bg-[#f7faf8] text-[#07291c]">
      {/* Combined Header + Hero Section with Diagonal Emerald Slashes (same layout as Engineering page) */}
      <section className="relative overflow-hidden bg-[#032c1f] text-white min-h-[470px] lg:min-h-[510px] flex flex-col">
        <NonItHeader variant="dark" overlay ctaLabelEn="Request Manpower" ctaLabelAr="اطلب كوادر بشرية" />

        {/* Full-bleed Facilities & Workforce Hero Photo */}
        <img
          src="/images/non-it/facilities-hero-hq.jpg"
          alt={t('Technical engineers and facility team', 'فريق مهندسين وفنيين في موقع عمل')}
          className={`absolute inset-y-0 w-full md:w-[76%] h-full object-cover object-center ${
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
        <div className="relative z-10 flex-1 flex items-center mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-24 pb-12 lg:pt-28 lg:pb-14">
          <div className="max-w-[520px] ni-reveal">
            <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-[#20d47c]">
              <span>{t('03 / OUR SERVICES', '03 / خدماتنا')}</span>
              <span className="h-[1.5px] w-16 bg-[#20d47c]/80" aria-hidden />
            </div>

            <h1 className="mt-4 font-display text-[2.75rem] sm:text-[3.4rem] lg:text-[3.7rem] font-extrabold leading-[1.08] tracking-tight text-white">
              {t('Facilities &', 'المرافق و')}
              <br />
              <UnderlinedHeading text={t('Manpower', 'القوى العاملة')} variant="light" colorWord={false} />
            </h1>

            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-white/90 max-w-[440px]">
              {t(
                'Certified technical workforce mobilization and integrated facility operations supporting industrial and commercial sites across Saudi Arabia.',
                'توفير كوادر فنية معتمدة وتشغيل متكامل للمرافق لدعم المواقع الصناعية والتجارية في جميع أنحاء المملكة العربية السعودية.'
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/more-works/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-[13.5px] font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
              >
                {t('Request Workforce', 'اطلب كوادر الآن')}
                <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
              </Link>
              <a
                href="#workforce-capabilities"
                className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#04281b]/45 px-6 py-2.5 text-[13.5px] font-semibold text-white backdrop-blur-sm hover:bg-white/15 transition"
              >
                {t('Explore Capabilities', 'استكشف القدرات')}
                <span className="text-base leading-none" aria-hidden>{isRtl ? '‹' : '›'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Compact Horizontal Cards — 4 columns × 2 rows (exact same layout as Engineering page) */}
      <section
        id="workforce-capabilities"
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
              <UnderlinedHeading text={t('Skilled workforce & facility capability', 'قدرات متكاملة في المرافق والقوى العاملة')} variant="emerald" />
            </h2>
            <p className="mt-2.5 max-w-xl text-[14px] leading-[1.5] text-[#435b50]">
              {t(
                'We deploy vetted engineers, certified trade crews, and 24/7 facility maintenance teams tailored to your operational needs.',
                'نوفر مهندسين مفحوصين وحرفيين معتمدين وفرق تشغيل وصيانة مرافق على مدار الساعة بما يناسب متطلبات عملكم.'
              )}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {FACILITIES_CARDS.map((cap, idx) => (
              <article
                key={cap.id}
                onClick={() => setSelectedCap(cap)}
                className={`ni-reveal ni-delay-${(idx % 4) + 1} group cursor-pointer flex items-stretch min-h-[138px] h-full overflow-hidden rounded-xl border border-[#dce4e0] bg-white shadow-[0_2px_8px_rgba(4,40,27,0.04)] hover:shadow-[0_10px_24px_rgba(4,40,27,0.10)] hover:border-[#0fb565]/60 transition-all duration-300`}
              >
                <div className="flex-1 min-w-0 flex flex-col justify-between px-3.5 py-3.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="shrink-0 text-[#0fb565]">
                      <FacilitiesCapabilityIcon id={cap.id} className="h-9 w-9 text-[#0fb565]" />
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

      {/* 5 Premium Tailored Sections: Marquee, Workplaces, Mobilization Lifecycle, Assurance Stats & FAQ */}
      <FacilitiesPremiumSections />

      {/* Bottom Cinematic Riyadh Skyline Banner (exact same layout as Engineering page) */}
      <section className="relative overflow-hidden bg-[#042e20] text-white min-h-[132px] flex items-center">
        <img
          src="/images/non-it/riyadh-skyline-hq.jpg"
          alt={t('Riyadh skyline panorama with Kingdom Centre Tower', 'بانوراما أفق الرياض وبرج المملكة')}
          className={`absolute inset-y-0 w-full md:w-[68%] h-full object-cover object-[center_74%] ${
            isRtl ? 'left-0 -scale-x-100' : 'right-0'
          }`}
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isRtl
              ? 'linear-gradient(to left, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)'
              : 'linear-gradient(to right, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)',
          }}
          aria-hidden
        />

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
              <UnderlinedHeading text={t('Powering reliable operations nationwide', 'دعم عملياتكم التشغيلية في جميع أنحاء المملكة')} variant="light" />
            </h2>
            <p className="mt-2 text-[14px] text-white/85 max-w-2xl">
              {t(
                'Scalable technical manpower and managed facility services ready to keep every Saudi project running smoothly.',
                'قوى عاملة فنية مرنة وخدمات إدارة مرافق متكاملة جاهزة للحفاظ على استمرارية كل مشروع في المملكة.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <CtaCurvedArrow variant="light" className="w-28 h-12" />
            <Link
              href="/more-works/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
            >
              {t('Request Workforce', 'اطلب كوادر الآن')}
              <span aria-hidden>{isRtl ? '‹' : '›'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Mid-Scroll Auto-Open Emerald Connect Popup */}
      <ScrollConnectPopup
        storageKey="cm_popup_facilities_v1"
        imageSrc="/images/non-it/facilities-hero-hq.jpg"
        imageAltEn="Corematrix facilities and technical manpower team"
        imageAltAr="فريق المرافق والقوى العاملة في كورماتريكس"
        quoteEn="Strong operations rely on the right people. Connect with our team for vetted engineers, certified crews, and reliable 24/7 facilities support across Saudi Arabia."
        quoteAr="العمليات القوية تعتمد على الكوادر المناسبة. تواصل معنا لتوفير مهندسين مفحوصين وفرق معتمدة ودعم مرافق موثوق على مدار الساعة في المملكة."
        primaryCtaEn="Request Workforce"
        primaryCtaAr="اطلب كوادر الآن"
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
                  <FacilitiesCapabilityIcon id={selectedCap.id} className="h-7 w-7 text-[#0fb565]" />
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
                  {t('Mobilize This Team', 'اطلب هذا الفريق')}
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
