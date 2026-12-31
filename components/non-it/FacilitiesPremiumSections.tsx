'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ProvenProcessSection, type ProcessStepItem } from './ProvenProcessSection';
import { UnderlinedHeading } from './EditorialAccents';

const FACILITIES_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: 1,
    title: { en: 'Consult', ar: 'الاستشارة' },
    desc: {
      en: 'We assess your site needs, shift patterns, and required headcount.',
      ar: 'نقيّم احتياجات الموقع وجداول المناوبات والأعداد المطلوبة.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H15l-6 5v-5a4 4 0 0 1-3-4V10z" />
        <circle cx="13" cy="15.5" r="1" fill="currentColor" />
        <circle cx="18" cy="15.5" r="1" fill="currentColor" />
        <circle cx="23" cy="15.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: 2,
    title: { en: 'Screen', ar: 'الفرز والفحص' },
    desc: {
      en: 'We verify trade skills, certificates, and medical readiness.',
      ar: 'نتحقق من المهارات المهنية والشهادات والجاهزية الطبية.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10 6h11l6 6v18a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M21 6v6h6" />
        <path d="M12.5 18h11M12.5 22.5h11M12.5 27h7" />
      </svg>
    ),
  },
  {
    number: 3,
    title: { en: 'Mobilize', ar: 'الانتشار السريع' },
    desc: {
      en: 'Vetted crews arrive equipped with PPE, Ajeer, and logistics.',
      ar: 'تصل الفرق مجهزة بمعدات السلامة وعقود أجير واللوجستيات.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M11 16a7 7 0 0 1 14 0" />
        <path d="M8 16h20" />
        <path d="M13 16v3a5 5 0 0 0 10 0v-3" />
        <path d="M9 30v-3a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v3" />
      </svg>
    ),
  },
  {
    number: 4,
    title: { en: 'Supervise', ar: 'الإشراف والمتابعة' },
    desc: {
      en: 'We monitor attendance, safety audits, and daily SLA quality.',
      ar: 'نتابع الحضور وتدقيق السلامة وجودة الأداء اليومية.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="16" cy="16" r="8" />
        <path d="M22 22l7 7" />
        <circle cx="16" cy="16" r="3.2" />
      </svg>
    ),
  },
  {
    number: 5,
    title: { en: 'Support', ar: 'الدعم المستمر' },
    desc: {
      en: 'Payroll, replacements, and scaling handled smoothly 24/7.',
      ar: 'ندير الرواتب والبدائل وزيادة الأعداد بسلاسة على مدار الساعة.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="22" cy="13" r="6" />
        <circle cx="22" cy="13" r="2" />
        <path d="M17.5 17.5L8 27l3 3 2.5-2.5 2 2 2.5-2.5-2-2 5.5-5.5" />
      </svg>
    ),
  },
];

const MARQUEE_ITEMS: { icon: string; en: string; ar: string }[] = [
  { icon: 'fas fa-shield-alt', en: 'NEBOSH & OSHA Certified', ar: 'كوادر معتمدة بشهادات NEBOSH و OSHA' },
  { icon: 'fas fa-file-contract', en: 'Saudi Labor Law Compliant', ar: 'متوافق مع نظام العمل السعودي' },
  { icon: 'fas fa-id-badge', en: 'Iqama & Ajeer Ready', ar: 'جاهزية كاملة لنظام أجير والإقامات' },
  { icon: 'fas fa-user-check', en: 'Pre-Vetted & Trade Tested', ar: 'فحص مهني وتقني مسبق' },
  { icon: 'fas fa-clock', en: '24/7 Facility Operations', ar: 'تشغيل مرافق على مدار الساعة' },
  { icon: 'fas fa-exchange-alt', en: 'Fast Replacement Guarantee', ar: 'ضمان استبدال فوري للكوادر' },
  { icon: 'fas fa-heartbeat', en: 'Medical & Insurance Covered', ar: 'فحص طبي وتأمين كامل' },
  { icon: 'fas fa-headset', en: 'Dedicated Site Coordinators', ar: 'منسقو مواقع مخصصون' },
];

const WORKPLACES = [
  {
    icon: 'fas fa-industry',
    title: { en: 'Industrial Plants & Refineries', ar: 'المصانع والمجمعات الصناعية' },
    desc: {
      en: 'Certified welders, pipe fitters, millwrights, and HSE officers for ongoing ops and shutdowns.',
      ar: 'لحامون وفنيو أنابيب وميكانيكيون ومراقبو سلامة للتشغيل المستمر والتوقفات الصناعية.',
    },
    tags: { en: ['Shutdowns', '6G Welders', 'HSE'], ar: ['توقفات', 'لحامون', 'سلامة'] },
  },
  {
    icon: 'fas fa-building',
    title: { en: 'Corporate Towers & Campuses', ar: 'الأبراج والمقرات التجارية' },
    desc: {
      en: 'On-site HVAC, electrical, plumbing, and soft-services teams delivering smooth daily operations.',
      ar: 'فرق تكييف وكهرباء وسباكة وخدمات مساندة لضمان سلاسة العمليات اليومية.',
    },
    tags: { en: ['Hard FM', 'Soft FM', '24/7'], ar: ['صيانة', 'نظافة', '24/7'] },
  },
  {
    icon: 'fas fa-hospital',
    title: { en: 'Healthcare & Hospitality', ar: 'المستشفيات والضيافة والفنادق' },
    desc: {
      en: 'Trained maintenance technicians and hygiene specialists operating under strict compliance standards.',
      ar: 'فنيو صيانة ومتخصصو نظافة مدربون للعمل وفق أعلى معايير السلامة والتعقيم.',
    },
    tags: { en: ['Hygiene', 'BMS Ops', 'Safety'], ar: ['تعقيم', 'تحكم مباني', 'أمان'] },
  },
  {
    icon: 'fas fa-warehouse',
    title: { en: 'Warehouses & Logistics Hubs', ar: 'المستودعات والمراكز اللوجستية' },
    desc: {
      en: 'Equipment operators, electricians, civil helpers, and shift supervisors keeping hubs moving.',
      ar: 'مشغلو معدات وكهربائيون وعمال مساندة ومشرفو مناوبات لضمان استمرارية العمل.',
    },
    tags: { en: ['Operators', 'Helpers', 'Shifts'], ar: ['مشغلون', 'مساندة', 'مناوبات'] },
  },
  {
    icon: 'fas fa-shopping-bag',
    title: { en: 'Retail Malls & Residential Compounds', ar: 'المجمعات التجارية والسكنية' },
    desc: {
      en: 'Preventive maintenance, firefighting checks, landscaping, and concierge/cleaning crews.',
      ar: 'صيانة وقائية وفحص أنظمة الحريق وتنسيق الحدائق وفرق النظافة والخدمات المساندة.',
    },
    tags: { en: ['PPM', 'Fire Checks', 'Cleaning'], ar: ['وقائية', 'حريق', 'نظافة'] },
  },
  {
    icon: 'fas fa-hard-hat',
    title: { en: 'Mega Construction Sites', ar: 'مشاريع الإنشاءات الكبرى' },
    desc: {
      en: 'Scalable pools of engineers, QA/QC inspectors, carpenters, steel fixers, and riggers.',
      ar: 'أعداد مرنة من المهندسين ومفتشي الجودة والنجارين والحدادين وفنيي الرفع.',
    },
    tags: { en: ['Engineers', 'Trades', 'QA/QC'], ar: ['مهندسون', 'حرفيون', 'جودة'] },
  },
];

const MOBILIZATION_STEPS = [
  {
    num: '01',
    icon: 'fas fa-clipboard-list',
    title: { en: 'Scope & Role Profiling', ar: 'تحديد الاحتياج والتخصصات' },
    desc: {
      en: 'Define required trade categories, certifications, experience years, shift pattern, and headcount.',
      ar: 'تحديد المسميات المهنية والشهادات وسنوات الخبرة وجدول المناوبات والأعداد المطلوبة.',
    },
    points: [
      { en: 'Clear Rate Card', ar: 'تسعير واضح وشفاف' },
      { en: 'SLA Alignment', ar: 'الاتفاق على مستوى الخدمة' },
    ],
  },
  {
    num: '02',
    icon: 'fas fa-user-check',
    title: { en: 'Screening & Trade Testing', ar: 'الفرز والاختبار المهني' },
    desc: {
      en: 'Candidates pass technical screening, background checks, medical clearance, and safety briefing.',
      ar: 'اجتياز الفحص الفني والتحقق من الخبرة والكشف الطبي والتوعية بالسلامة المهنية.',
    },
    points: [
      { en: 'Verified Certificates', ar: 'شهادات موثقة ومعتمدة' },
      { en: 'Ajeer & Gate Passes', ar: 'عقود أجير وتصاريح الدخول' },
    ],
  },
  {
    num: '03',
    icon: 'fas fa-shuttle-van',
    title: { en: 'Site Deployment & Induction', ar: 'الانتشار والتهيئة الميدانية' },
    desc: {
      en: 'Crews arrive equipped with standard PPE, site documentation, and coordinated accommodation logistics.',
      ar: 'وصول الفرق مجهزة بمعدات السلامة الشخصية والوثائق مع تنظيم السكن والمواصلات.',
    },
    points: [
      { en: 'Full PPE Provided', ar: 'توفير كامل لمعدات السلامة' },
      { en: 'Rapid KSA Coverage', ar: 'تغطية سريعة لجميع المناطق' },
    ],
  },
  {
    num: '04',
    icon: 'fas fa-tasks',
    title: { en: 'Managed Oversight & Support', ar: 'الإشراف والدعم المستمر' },
    desc: {
      en: 'Timesheet administration, payroll compliance, performance reviews, and rapid backup replacements.',
      ar: 'إدارة الحضور والرواتب وتقييم الأداء وتوفير البدائل الفورية عند الحاجة.',
    },
    points: [
      { en: 'Zero Admin Burden', ar: 'تخفيف العبء الإداري عن العميل' },
      { en: 'Replacement Guarantee', ar: 'ضمان استبدال سريع' },
    ],
  },
];

const WORKFORCE_STATS = [
  { value: '70+', label: { en: 'Active Engineers & Technical Specialists', ar: 'مهندس وفني متخصص على رأس العمل' } },
  { value: '48h', label: { en: 'Typical Shortlist Turnaround Time', ar: 'متوسط وقت ترشيح الكوادر المطلوبة' } },
  { value: '100%', label: { en: 'Saudi Labor Law & Ajeer Compliance', ar: 'التزام كامل بنظام العمل ومنصة أجير' } },
  { value: '24/7', label: { en: 'Dedicated FM & Manpower Support Desk', ar: 'دعم متواصل للمرافق والقوى العاملة' } },
];

const MANPOWER_FAQS = [
  {
    q: {
      en: 'What contract durations do you offer for manpower supply?',
      ar: 'ما هي مدد العقود المتاحة لتوفير القوى العاملة؟',
    },
    a: {
      en: 'We offer flexible short-term shutdown/peak support (weeks to months) as well as long-term annual and multi-year managed manpower and facilities maintenance contracts.',
      ar: 'نوفر عقوداً مرنة قصيرة الأمد للتوقفات وأوقات الذروة (أسابيع أو أشهر)، وعقوداً سنوية ومتعددة السنوات لتوريد الكوادر وإدارة وصيانة المرافق.',
    },
  },
  {
    q: {
      en: 'Are payroll, Iqama, medical insurance, and PPE handled by Corematrix?',
      ar: 'هل تتولى كورماتريكس الرواتب والإقامات والتأمين الطبي ومعدات السلامة؟',
    },
    a: {
      en: 'Yes. All deployed personnel remain compliant under our sponsorship/Ajeer arrangements with payroll, GOSI, medical insurance, accommodation, transportation, and standard PPE managed end-to-end.',
      ar: 'نعم، جميع الكوادر متوافقة مع نظام العمل ومنصة أجير مع إدارة كاملة للرواتب والتأمينات الاجتماعية والتأمين الطبي والسكن والمواصلات ومعدات السلامة الشخصية.',
    },
  },
  {
    q: {
      en: 'Do you provide replacements if a technician is unavailable or unsuitable?',
      ar: 'هل توفرون بديلاً في حال غياب أو عدم ملاءمة أي فني؟',
    },
    a: {
      en: 'Yes — every manpower agreement includes a prompt replacement guarantee backed by our active bench of vetted technicians and engineers.',
      ar: 'نعم، تتضمن جميع اتفاقيات القوى العاملة ضمان استبدال فوري مدعوم بقاعدة بيانات نشطة من الفنيين والمهندسين المفحوصين.',
    },
  },
  {
    q: {
      en: 'Do you deliver both Hard FM (technical) and Soft FM (cleaning/support)?',
      ar: 'هل تغطون صيانة المرافق الفنية (Hard FM) والخدمات المساندة (Soft FM)؟',
    },
    a: {
      en: 'Yes. Hard FM covers HVAC, electrical, plumbing, fire systems, and civil upkeep, while Soft FM covers janitorial, deep cleaning, facade/waste coordination, and site support attendants.',
      ar: 'نعم، نغطي الصيانة الفنية (التكييف والكهرباء والسباكة والحريق والمدني) والخدمات المساندة (النظافة العامة والعميقة وخدمات الدعم الميداني).',
    },
  },
  {
    q: {
      en: 'Which cities and regions in Saudi Arabia do you cover?',
      ar: 'ما هي المدن والمناطق التي تغطونها داخل المملكة؟',
    },
    a: {
      en: 'Headquartered in Riyadh, we actively support commercial, industrial, and infrastructure clients across Riyadh, Jeddah, Dammam, Jubail, Khobar, and surrounding project zones.',
      ar: 'انطلاقاً من الرياض، نخدم العملاء في القطاعات التجارية والصناعية والبنية التحتية في الرياض وجدة والدمام والجبيل والخبر والمناطق المحيطة.',
    },
  },
];

export function FacilitiesPremiumSections() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      <style>{`
        @keyframes cmFacMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cm-fac-marquee-track {
          display: flex;
          width: max-content;
          animation: cmFacMarquee 34s linear infinite;
        }
        .cm-fac-marquee-wrap:hover .cm-fac-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: Smooth Infinite Compliance & Workforce Marquee */}
      <section
        aria-label={t('Workforce compliance highlights', 'معايير القوى العاملة والمرافق')}
        className="ni-reveal cm-fac-marquee-wrap relative overflow-hidden bg-[#042d1f] py-4 border-y border-emerald-500/20"
        dir="ltr"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#042d1f] to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#042d1f] to-transparent" aria-hidden />
        <div className="cm-fac-marquee-track items-center gap-6">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item.en}-${idx}`}
              className="flex items-center gap-3 rounded-full border border-emerald-400/25 bg-white/[0.06] px-5 py-2 text-[13px] font-semibold text-emerald-50 whitespace-nowrap"
            >
              <i className={`${item.icon} text-[#1ad47a] text-sm`} aria-hidden />
              <span>{t(item.en, item.ar)}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#1ad47a]/60 ml-2" aria-hidden />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Workplaces & Facilities We Support (3×2 Premium Card Grid) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#e3eee8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 ni-reveal">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('FACILITIES WE SUPPORT', 'المرافق والقطاعات التي نخدمها')}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-[2.2rem] font-extrabold tracking-tight text-[#052a1e]">
                <UnderlinedHeading text={t('Reliable teams for every site environment', 'فرق موثوقة لكل بيئة عمل ومرفق')} variant="emerald" />
              </h2>
              <p className="mt-2.5 text-[14.5px] text-[#4a6658]">
                {t(
                  'Whether operating a flagship commercial tower or staffing a peak industrial shutdown, our crews integrate seamlessly with your standards.',
                  'سواء كنت تدير برجاً تجارياً رئيسياً أو تحتاج إلى كوادر لمشروع صناعي في وقت الذروة، تندمج فرقنا بسلاسة مع معاييرك.'
                )}
              </p>
            </div>
            <Link
              href="/more-works/contact"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#0fb565]/50 bg-[#f1fbf5] px-5 py-2.5 text-xs font-bold text-[#0b8a4e] hover:bg-[#0fb565] hover:text-white transition"
            >
              {t('Request Rate Card', 'اطلب قائمة الأسعار')}
              <span aria-hidden>{isRtl ? '←' : '→'}</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKPLACES.map((item, idx) => (
              <article
                key={item.title.en}
                className={`ni-reveal ni-delay-${(idx % 3) + 1} group relative overflow-hidden rounded-2xl border border-[#dce8e1] bg-[#f9fcfa] p-6 transition-all duration-300 hover:bg-white hover:border-[#0fb565]/55 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(4,40,27,0.08)]`}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0fb565] to-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c6e8d5] bg-[#eaf8f0] text-[#0fb565] group-hover:bg-[#0fb565] group-hover:text-white transition-colors">
                    <i className={`${item.icon} text-lg`} aria-hidden />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {(isRtl ? item.tags.ar : item.tags.en).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d6e8de] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#14653f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-extrabold text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                  {t(item.title.en, item.title.ar)}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4f6a5c]">
                  {t(item.desc.en, item.desc.ar)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Proven Process (5-step horizontal timeline matching screenshot) */}
      <ProvenProcessSection
        headingEn="Our Proven Process"
        headingAr="آلية التجهيز والتشغيل لدينا"
        steps={FACILITIES_PROCESS_STEPS}
      />

      {/* SECTION 4: Dark Emerald Workforce Assurance & Metrics Panel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03261a] via-[#053626] to-[#022016] text-white py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0fb565]/15 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 ni-reveal">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#22d780]">
                <span className="h-[2.5px] w-10 bg-[#22d780]" aria-hidden />
                {t('COMPLIANCE & ASSURANCE', 'الامتثال وضمان الجودة')}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-[2.25rem] font-extrabold leading-[1.18]">
                <UnderlinedHeading text={t('Fully compliant staffing, zero operational friction', 'كوادر متوافقة نظامياً دون أي عوائق تشغيلية')} variant="light" />
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-emerald-100/80">
                {t(
                  'We take full ownership of documentation, visas/Ajeer contracts, medical coverage, payroll, and safety gear so your project managers stay focused on delivery.',
                  'نتولى كامل مسؤوليات التوثيق وعقود أجير والتأمين الطبي والرواتب ومعدات السلامة ليركز مديرو مشاريعكم على الإنجاز.'
                )}
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    icon: 'fas fa-file-signature',
                    en: '100% documented contracts, GOSI & insurance',
                    ar: 'عقود موثقة بالكامل وتأمينات اجتماعية وطبية',
                  },
                  {
                    icon: 'fas fa-bus',
                    en: 'Managed accommodation, transport & shift scheduling',
                    ar: 'تنظيم السكن والمواصلات وجداول المناوبات',
                  },
                  {
                    icon: 'fas fa-sync-alt',
                    en: 'Seamless scaling up or down as project phases change',
                    ar: 'مرونة كاملة في زيادة أو تقليص الأعداد حسب مراحل المشروع',
                  },
                ].map((row) => (
                  <div
                    key={row.en}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white/95"
                  >
                    <i className={`${row.icon} text-[#22d780]`} aria-hidden />
                    {t(row.en, row.ar)}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
              {WORKFORCE_STATS.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-emerald-400/20 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-sm hover:border-[#22d780]/55 hover:bg-white/[0.09] transition`}
                >
                  <div className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#25e085]">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-emerald-50/85 leading-snug">
                    {t(stat.label.en, stat.label.ar)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Consultation Spotlight Card + Interactive Manpower FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 ni-reveal overflow-hidden rounded-3xl border border-[#d6e7dd] bg-[#f4faf6] shadow-lg">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/non-it/facilities-hero-hq.jpg"
                  alt={t('Corematrix facilities and manpower team', 'فريق المرافق والقوى العاملة في كورماتريكس')}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04281b]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#0fb565] px-3.5 py-1 text-[11px] font-bold text-white shadow">
                  {t('Rapid KSA Mobilization', 'انتشار سريع في المملكة')}
                </span>
                <p className="absolute bottom-4 left-5 right-5 font-display text-xl font-extrabold text-white leading-tight">
                  {t('Need skilled manpower or an FM contract?', 'هل تحتاج إلى كوادر فنية أو عقد تشغيل مرافق؟')}
                </p>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#3f5d4e]">
                  {t(
                    'Tell us your trade counts, certifications, site location, and start date. Our staffing coordinators will send a tailored proposal quickly.',
                    'أخبرنا بالتخصصات والأعداد المطلوبة وموقع العمل وتاريخ البدء، وسيقوم فريقنا بإعداد عرض مخصص لك بسرعة.'
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/more-works/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-[#0c9c56] transition"
                  >
                    {t('Request Manpower', 'اطلب كوادر')}
                    <span aria-hidden>{isRtl ? '‹' : '›'}</span>
                  </Link>
                  <Link
                    href="/engineering-infrastructure"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0b8a4e]/35 bg-white px-5 py-2.5 text-sm font-bold text-[#0b8a4e] hover:bg-[#ebf7f0] transition"
                  >
                    {t('Engineering Services', 'الخدمات الهندسية')}
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 ni-reveal ni-delay-2">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('COMMON QUESTIONS', 'الأسئلة الشائعة')}
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold text-[#052a1e]">
                <UnderlinedHeading text={t('Facilities & Manpower FAQs', 'أسئلة حول المرافق والقوى العاملة')} variant="emerald" />
              </h2>

              <div className="mt-6 space-y-3">
                {MANPOWER_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q.en}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? 'border-[#0fb565]/55 bg-[#f4fbf7] shadow-sm'
                          : 'border-[#dce8e1] bg-white hover:border-[#b7d9c6]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
                      >
                        <span className="font-display text-[15px] font-bold text-[#07291c]">
                          {t(faq.q.en, faq.q.ar)}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                            isOpen
                              ? 'border-[#0fb565] bg-[#0fb565] text-white rotate-180'
                              : 'border-[#c8dfd2] text-[#0b8a4e]'
                          }`}
                        >
                          <i className="fas fa-chevron-down" aria-hidden />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#435e50] border-t border-[#e1efe7] pt-3">
                          {t(faq.a.en, faq.a.ar)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
